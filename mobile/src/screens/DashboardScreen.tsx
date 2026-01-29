import React, {useEffect} from 'react';
import {View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {Text, Card, FAB} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {fetchBookings} from '../store/slices/bookingsSlice';
import {fetchInvoices} from '../store/slices/invoicesSlice';
import {fetchPayments} from '../store/slices/paymentsSlice';
import {format} from 'date-fns';

const DashboardScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {bookings} = useSelector((state: RootState) => state.bookings);
  const {invoices} = useSelector((state: RootState) => state.invoices);
  const {payments} = useSelector((state: RootState) => state.payments);

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchInvoices());
    dispatch(fetchPayments());
  }, [dispatch]);

  const todayBookings = bookings.filter(
    booking =>
      booking.status !== 'cancelled' &&
      format(new Date(booking.date), 'yyyy-MM-dd') ===
        format(new Date(), 'yyyy-MM-dd'),
  );

  const pendingInvoices = invoices.filter(
    inv => inv.status === 'sent' || inv.status === 'draft',
  );

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            Dashboard
          </Text>
        </View>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="titleLarge">{todayBookings.length}</Text>
              <Text variant="bodyMedium">Today's Bookings</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="titleLarge">{pendingInvoices.length}</Text>
              <Text variant="bodyMedium">Pending Invoices</Text>
            </Card.Content>
          </Card>
        </View>

        <Card style={styles.revenueCard}>
          <Card.Content>
            <Text variant="headlineSmall">${totalRevenue.toFixed(2)}</Text>
            <Text variant="bodyMedium">Total Revenue</Text>
          </Card.Content>
        </Card>

        <Card style={styles.sectionCard}>
          <Card.Title title="Today's Schedule" />
          <Card.Content>
            {todayBookings.length === 0 ? (
              <Text>No bookings today</Text>
            ) : (
              todayBookings.map(booking => (
                <TouchableOpacity
                  key={booking.id}
                  onPress={() =>
                    navigation.navigate('Bookings', {
                      screen: 'BookingDetail',
                      params: {id: booking.id},
                    })
                  }>
                  <View style={styles.bookingItem}>
                    <Icon name="clock-outline" size={20} />
                    <View style={styles.bookingInfo}>
                      <Text variant="bodyLarge">
                        {booking.time} - {booking.client?.name || 'Client'}
                      </Text>
                      <Text variant="bodySmall">
                        {booking.service?.name || 'Service'}
                      </Text>
                    </View>
                    <Icon name="chevron-right" size={20} />
                  </View>
                </TouchableOpacity>
              ))
            )}
          </Card.Content>
        </Card>

        <Card style={styles.sectionCard}>
          <Card.Title title="Quick Actions" />
          <Card.Content>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                navigation.navigate('Bookings', {screen: 'CreateBooking'})
              }>
              <Icon name="calendar-plus" size={24} />
              <Text style={styles.actionText}>New Booking</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                navigation.navigate('Invoices', {screen: 'CreateInvoice'})
              }>
              <Icon name="file-document-plus" size={24} />
              <Text style={styles.actionText}>Create Invoice</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                navigation.navigate('Catalog', {screen: 'CreateService'})
              }>
              <Icon name="store-plus" size={24} />
              <Text style={styles.actionText}>Add Service</Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  statCard: {
    flex: 1,
  },
  revenueCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#6200ee',
  },
  sectionCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  bookingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  bookingInfo: {
    flex: 1,
    marginLeft: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  actionText: {
    marginLeft: 16,
    fontSize: 16,
  },
});

export default DashboardScreen;

