import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {Text, Card, Chip} from 'react-native-paper';
import {useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {paymentService} from '../services/paymentService';
import {format} from 'date-fns';

const PaymentDetailScreen: React.FC = () => {
  const route = useRoute();
  const {id} = route.params as {id: string};
  const [payment, setPayment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayment();
  }, [id]);

  const loadPayment = async () => {
    try {
      const data = await paymentService.getById(id);
      setPayment(data);
    } catch (error) {
      console.error('Failed to load payment:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !payment) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'cash':
        return 'cash';
      case 'card':
        return 'credit-card';
      case 'bank_transfer':
        return 'bank';
      case 'digital_wallet':
        return 'wallet';
      default:
        return 'currency-usd';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4caf50';
      case 'pending':
        return '#ff9800';
      case 'failed':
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
            <View style={styles.amountContainer}>
              <Text variant="headlineLarge" style={styles.amount}>
                ${payment.amount.toFixed(2)}
              </Text>
              <Chip
                style={[
                  styles.chip,
                  {backgroundColor: getStatusColor(payment.status)},
                ]}>
                {payment.status}
              </Chip>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Payment Details" />
        <Card.Content>
          <View style={styles.infoRow}>
            <Icon name={getMethodIcon(payment.method)} size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Payment Method</Text>
              <Text variant="bodyLarge">
                {payment.method.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon name="file-document" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Invoice</Text>
              <Text variant="bodyLarge">
                #{payment.invoice?.invoiceNumber || 'N/A'}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon name="calendar" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Date</Text>
              <Text variant="bodyLarge">
                {format(new Date(payment.createdAt), 'MMMM dd, yyyy')}
              </Text>
            </View>
          </View>
          {payment.transactionId && (
            <View style={styles.infoRow}>
              <Icon name="identifier" size={20} />
              <View style={styles.infoContent}>
                <Text variant="bodySmall">Transaction ID</Text>
                <Text variant="bodyLarge">{payment.transactionId}</Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {payment.notes && (
        <Card style={styles.card}>
          <Card.Title title="Notes" />
          <Card.Content>
            <Text>{payment.notes}</Text>
          </Card.Content>
        </Card>
      )}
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
    alignItems: 'center',
  },
  amountContainer: {
    alignItems: 'center',
  },
  amount: {
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 8,
  },
  chip: {
    height: 28,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
});

export default PaymentDetailScreen;

