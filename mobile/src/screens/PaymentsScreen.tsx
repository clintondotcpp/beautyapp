import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {Text, Card, Chip} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {fetchPayments} from '../store/slices/paymentsSlice';
import {format} from 'date-fns';

const PaymentsScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {payments, loading} = useSelector((state: RootState) => state.payments);

  useEffect(() => {
    dispatch(fetchPayments());
  }, [dispatch]);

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

  const renderPayment = ({item}: {item: any}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('PaymentDetail', {id: item.id})}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.methodRow}>
              <Icon name={getMethodIcon(item.method)} size={24} />
              <View style={styles.info}>
                <Text variant="titleMedium">
                  Invoice #{item.invoice?.invoiceNumber || 'N/A'}
                </Text>
                <Text variant="bodySmall">
                  {format(new Date(item.createdAt), 'MMM dd, yyyy')}
                </Text>
              </View>
            </View>
            <View style={styles.amountContainer}>
              <Text variant="headlineSmall" style={styles.amount}>
                ${item.amount.toFixed(2)}
              </Text>
              <Chip
                style={[
                  styles.chip,
                  {backgroundColor: getStatusColor(item.status)},
                ]}>
                {item.status}
              </Chip>
            </View>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <View style={styles.container}>
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Text variant="titleLarge">Total Revenue</Text>
          <Text variant="headlineMedium" style={styles.totalRevenue}>
            ${totalRevenue.toFixed(2)}
          </Text>
        </Card.Content>
      </Card>
      <FlatList
        data={payments}
        renderItem={renderPayment}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchPayments())}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No payments found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  summaryCard: {
    margin: 16,
    backgroundColor: '#6200ee',
  },
  totalRevenue: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 8,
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
    alignItems: 'center',
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
  chip: {
    marginTop: 4,
    height: 24,
  },
  empty: {
    padding: 32,
    alignItems: 'center',
  },
});

export default PaymentsScreen;

