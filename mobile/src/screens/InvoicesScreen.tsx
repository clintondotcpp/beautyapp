import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {Text, Card, FAB, Chip} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {fetchInvoices} from '../store/slices/invoicesSlice';
import {format} from 'date-fns';

const InvoicesScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {invoices, loading} = useSelector((state: RootState) => state.invoices);

  useEffect(() => {
    dispatch(fetchInvoices());
  }, [dispatch]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#4caf50';
      case 'sent':
        return '#2196f3';
      case 'draft':
        return '#ff9800';
      case 'overdue':
        return '#f44336';
      default:
        return '#757575';
    }
  };

  const renderInvoice = ({item}: {item: any}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('InvoiceDetail', {id: item.id})}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View>
              <Text variant="titleMedium">{item.invoiceNumber}</Text>
              <Text variant="bodySmall">{item.client?.name || 'Client'}</Text>
            </View>
            <Chip
              style={[styles.chip, {backgroundColor: getStatusColor(item.status)}]}>
              {item.status}
            </Chip>
          </View>
          <View style={styles.amountRow}>
            <Text variant="headlineSmall" style={styles.amount}>
              ${item.total.toFixed(2)}
            </Text>
            <Text variant="bodySmall" style={styles.dueDate}>
              Due: {format(new Date(item.dueDate), 'MMM dd, yyyy')}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={invoices}
        renderItem={renderInvoice}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchInvoices())}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No invoices found</Text>
          </View>
        }
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateInvoice')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  chip: {
    height: 24,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
  dueDate: {
    color: '#757575',
  },
  empty: {
    padding: 32,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
});

export default InvoicesScreen;

