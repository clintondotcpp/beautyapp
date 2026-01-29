import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {Text, Card, Button, Chip} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {updateBooking} from '../store/slices/bookingsSlice';
import {bookingService} from '../services/bookingService';
import {format} from 'date-fns';

const BookingDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();
  const {id} = route.params as {id: string};
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooking();
  }, [id]);

  const loadBooking = async () => {
    try {
      const data = await bookingService.getById(id);
      setBooking(data);
    } catch (error) {
      console.error('Failed to load booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    try {
      const updated = await dispatch(
        updateBooking({id, status: status as any}),
      ).unwrap();
      setBooking(updated);
    } catch (error) {
      console.error('Failed to update booking:', error);
    }
  };

  if (loading || !booking) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#4caf50';
      case 'pending':
        return '#ff9800';
      case 'completed':
        return '#2196f3';
      case 'cancelled':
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
            <Text variant="headlineSmall">{booking.client?.name || 'Client'}</Text>
            <Chip
              style={[styles.chip, {backgroundColor: getStatusColor(booking.status)}]}>
              {booking.status}
            </Chip>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Service Details" />
        <Card.Content>
          <View style={styles.infoRow}>
            <Icon name="scissors-cutting" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Service</Text>
              <Text variant="bodyLarge">{booking.service?.name || 'N/A'}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon name="currency-usd" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Price</Text>
              <Text variant="bodyLarge">
                ${booking.service?.price?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon name="clock-outline" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Duration</Text>
              <Text variant="bodyLarge">
                {booking.service?.duration || 0} minutes
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Schedule" />
        <Card.Content>
          <View style={styles.infoRow}>
            <Icon name="calendar" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Date</Text>
              <Text variant="bodyLarge">
                {format(new Date(booking.date), 'MMMM dd, yyyy')}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon name="clock" size={20} />
            <View style={styles.infoContent}>
              <Text variant="bodySmall">Time</Text>
              <Text variant="bodyLarge">{booking.time}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {booking.notes && (
        <Card style={styles.card}>
          <Card.Title title="Notes" />
          <Card.Content>
            <Text>{booking.notes}</Text>
          </Card.Content>
        </Card>
      )}

      <View style={styles.actions}>
        {booking.status === 'pending' && (
          <Button
            mode="contained"
            onPress={() => handleStatusChange('confirmed')}
            style={styles.button}>
            Confirm Booking
          </Button>
        )}
        {booking.status !== 'completed' && booking.status !== 'cancelled' && (
          <Button
            mode="contained"
            onPress={() => handleStatusChange('completed')}
            style={styles.button}>
            Mark as Completed
          </Button>
        )}
        {booking.status !== 'cancelled' && (
          <Button
            mode="outlined"
            onPress={() => handleStatusChange('cancelled')}
            style={styles.button}>
            Cancel Booking
          </Button>
        )}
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
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  actions: {
    padding: 16,
    gap: 12,
  },
  button: {
    marginBottom: 8,
  },
});

export default BookingDetailScreen;

