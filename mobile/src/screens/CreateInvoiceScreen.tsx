import React, {useState, useEffect} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {TextInput, Button, Card, Text} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import {RootState, AppDispatch} from '../store';
import {createInvoice} from '../store/slices/invoicesSlice';
import {fetchClients} from '../store/slices/clientsSlice';
import {fetchServices} from '../store/slices/catalogSlice';

const CreateInvoiceScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {clients} = useSelector((state: RootState) => state.clients);
  const {services} = useSelector((state: RootState) => state.catalog);

  const [clientId, setClientId] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notes, setNotes] = useState('');
  const [tax, setTax] = useState('0');
  const [discount, setDiscount] = useState('0');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchClients());
    dispatch(fetchServices());
  }, [dispatch]);

  const addItem = () => {
    setItems([...items, {description: '', quantity: 1, price: 0, total: 0}]);
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...items];
    updated[index] = {...updated[index], [field]: value};
    if (field === 'quantity' || field === 'price') {
      updated[index].total =
        updated[index].quantity * updated[index].price;
    }
    setItems(updated);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = subtotal * (parseFloat(tax) / 100);
    const discountAmount = subtotal * (parseFloat(discount) / 100);
    return subtotal + taxAmount - discountAmount;
  };

  const handleSubmit = async () => {
    if (!clientId || items.length === 0) {
      return;
    }

    setLoading(true);
    try {
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const taxAmount = subtotal * (parseFloat(tax) / 100);
      const discountAmount = subtotal * (parseFloat(discount) / 100);
      const total = subtotal + taxAmount - discountAmount;

      await dispatch(
        createInvoice({
          clientId,
          items: items.map(item => ({
            ...item,
            id: Math.random().toString(),
          })),
          subtotal,
          tax: taxAmount,
          discount: discountAmount,
          total,
          status: 'draft',
          dueDate,
          notes,
        }),
      ).unwrap();
      navigation.goBack();
    } catch (error) {
      console.error('Failed to create invoice:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Client"
            value={clientId}
            onChangeText={setClientId}
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Due Date"
            value={dueDate.toLocaleDateString()}
            mode="outlined"
            style={styles.input}
            onFocus={() => setShowDatePicker(true)}
            editable={false}
          />
          <DatePicker
            modal
            open={showDatePicker}
            date={dueDate}
            onConfirm={selectedDate => {
              setDueDate(selectedDate);
              setShowDatePicker(false);
            }}
            onCancel={() => setShowDatePicker(false)}
          />
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Items
          </Text>
          {items.map((item, index) => (
            <Card key={index} style={styles.itemCard}>
              <Card.Content>
                <TextInput
                  label="Description"
                  value={item.description}
                  onChangeText={value => updateItem(index, 'description', value)}
                  mode="outlined"
                  style={styles.input}
                />
                <View style={styles.itemRow}>
                  <TextInput
                    label="Quantity"
                    value={item.quantity.toString()}
                    onChangeText={value =>
                      updateItem(index, 'quantity', parseInt(value, 10) || 0)
                    }
                    mode="outlined"
                    keyboardType="numeric"
                    style={[styles.input, styles.halfInput]}
                  />
                  <TextInput
                    label="Price"
                    value={item.price.toString()}
                    onChangeText={value =>
                      updateItem(index, 'price', parseFloat(value) || 0)
                    }
                    mode="outlined"
                    keyboardType="decimal-pad"
                    style={[styles.input, styles.halfInput]}
                  />
                </View>
                <Text variant="bodyLarge">Total: ${item.total.toFixed(2)}</Text>
                <Button onPress={() => removeItem(index)}>Remove</Button>
              </Card.Content>
            </Card>
          ))}
          <Button onPress={addItem} style={styles.button}>
            Add Item
          </Button>
          <TextInput
            label="Tax (%)"
            value={tax}
            onChangeText={setTax}
            mode="outlined"
            keyboardType="decimal-pad"
            style={styles.input}
          />
          <TextInput
            label="Discount (%)"
            value={discount}
            onChangeText={setDiscount}
            mode="outlined"
            keyboardType="decimal-pad"
            style={styles.input}
          />
          <Text variant="headlineSmall" style={styles.total}>
            Total: ${calculateTotal().toFixed(2)}
          </Text>
          <TextInput
            label="Notes"
            value={notes}
            onChangeText={setNotes}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
          />
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            style={styles.button}>
            Create Invoice
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
  },
  input: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  itemCard: {
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  itemRow: {
    flexDirection: 'row',
    gap: 8,
  },
  halfInput: {
    flex: 1,
  },
  total: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  button: {
    marginTop: 8,
  },
});

export default CreateInvoiceScreen;

