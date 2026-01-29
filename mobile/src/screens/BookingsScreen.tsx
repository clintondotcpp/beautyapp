import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {Text, Card, FAB, Chip} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {fetchBookings} from '../store/slices/bookingsSlice';
import {format} from 'date-fns';

const BookingsScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {bookings, loading} = useSelector((state: RootState) => state.bookings);

  useEffect(() => {
    dispatch(fetchBookings());
  }, [dispatch]);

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

  const renderBooking = ({item}: {item: any}) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('BookingDetail', {id: item.id})
      }>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Text variant="titleMedium">{item.client?.name || 'Client'}</Text>
            <Chip
              style={[styles.chip, {backgroundColor: getStatusColor(item.status)}]}>
              {item.status}
            </Chip>
          </View>
          <View style={styles.infoRow}>
            <Icon name="calendar" size={16} />
            <Text style={styles.infoText}>
              {format(new Date(item.date), 'MMM dd, yyyy')} at {item.time}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Icon name="scissors-cutting" size={16} />
            <Text style={styles.infoText}>
              {item.service?.name || 'Service'}
            </Text>
          </View>
          {item.notes && (
            <Text style={styles.notes} variant="bodySmall">
              {item.notes}
            </Text>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        renderItem={renderBooking}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchBookings())}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No bookings found</Text>
          </View>
        }
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateBooking')}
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
    alignItems: 'center',
    marginBottom: 8,
  },
  chip: {
    height: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoText: {
    marginLeft: 8,
  },
  notes: {
    marginTop: 8,
    fontStyle: 'italic',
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

export default BookingsScreen;

