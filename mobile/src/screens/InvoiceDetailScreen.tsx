import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {Text, Card, Button, Chip} from 'react-native-paper';
import {useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {invoiceService} from '../services/invoiceService';
import {format} from 'date-fns';

const InvoiceDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {id} = route.params as {id: string};
  const [invoice, setInvoice] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoice();
  }, [id]);

  const loadInvoice = async () => {
    try {
      const data = await invoiceService.getById(id);
      setInvoice(data);
    } catch (error) {
      console.error('Failed to load invoice:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    try {
      const updated = await invoiceService.send(id);
      setInvoice(updated);
    } catch (error) {
      console.error('Failed to send invoice:', error);
    }
  };

  if (loading || !invoice) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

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

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View>
              <Text variant="headlineSmall">Invoice #{invoice.invoiceNumber}</Text>
              <Text variant="bodyMedium">{invoice.client?.name || 'Client'}</Text>
            </View>
            <Chip
              style={[styles.chip, {backgroundColor: getStatusColor(invoice.status)}]}>
              {invoice.status}
            </Chip>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Items" />
        <Card.Content>
          {invoice.items?.map((item: any, index: number) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text variant="bodyLarge">{item.description}</Text>
                <Text variant="bodySmall">
                  {item.quantity} x ${item.price.toFixed(2)}
                </Text>
              </View>
              <Text variant="bodyLarge">${item.total.toFixed(2)}</Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.totalRow}>
            <Text variant="bodyLarge">Subtotal</Text>
            <Text variant="bodyLarge">${invoice.subtotal.toFixed(2)}</Text>
          </View>
          {invoice.tax > 0 && (
            <View style={styles.totalRow}>
              <Text variant="bodyLarge">Tax</Text>
              <Text variant="bodyLarge">${invoice.tax.toFixed(2)}</Text>
            </View>
          )}
          {invoice.discount > 0 && (
            <View style={styles.totalRow}>
              <Text variant="bodyLarge">Discount</Text>
              <Text variant="bodyLarge">-${invoice.discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={[styles.totalRow, styles.finalTotal]}>
            <Text variant="headlineSmall">Total</Text>
            <Text variant="headlineSmall">${invoice.total.toFixed(2)}</Text>
          </View>
          <View style={styles.dueDateRow}>
            <Icon name="calendar-clock" size={20} />
            <Text style={styles.dueDateText}>
              Due: {format(new Date(invoice.dueDate), 'MMM dd, yyyy')}
            </Text>
          </View>
        </Card.Content>
      </Card>

      {invoice.notes && (
        <Card style={styles.card}>
          <Card.Title title="Notes" />
          <Card.Content>
            <Text>{invoice.notes}</Text>
          </Card.Content>
        </Card>
      )}

      <View style={styles.actions}>
        {invoice.status === 'draft' && (
          <Button mode="contained" onPress={handleSend} style={styles.button}>
            Send Invoice
          </Button>
        )}
        <Button
          mode="outlined"
          onPress={() => {
            // Generate PDF
          }}
          style={styles.button}>
          Download PDF
        </Button>
      </View>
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
    marginBottom: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    height: 28,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  itemInfo: {
    flex: 1,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  finalTotal: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  dueDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  dueDateText: {
    marginLeft: 8,
  },
  actions: {
    padding: 16,
    gap: 12,
  },
  button: {
    marginBottom: 8,
  },
});

export default InvoiceDetailScreen;

