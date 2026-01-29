import React, {useState, useEffect} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {TextInput, Button, Card} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import {RootState, AppDispatch} from '../store';
import {createBooking} from '../store/slices/bookingsSlice';
import {fetchClients} from '../store/slices/clientsSlice';
import {fetchServices} from '../store/slices/catalogSlice';

const CreateBookingScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {clients} = useSelector((state: RootState) => state.clients);
  const {services} = useSelector((state: RootState) => state.catalog);

  const [clientId, setClientId] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchClients());
    dispatch(fetchServices());
  }, [dispatch]);

  const handleSubmit = async () => {
    if (!clientId || !serviceId || !time) {
      return;
    }

    setLoading(true);
    try {
      await dispatch(
        createBooking({
          clientId,
          serviceId,
          date,
          time,
          notes,
          status: 'pending',
        }),
      ).unwrap();
      navigation.goBack();
    } catch (error) {
      console.error('Failed to create booking:', error);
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
            label="Service"
            value={serviceId}
            onChangeText={setServiceId}
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Date"
            value={date.toLocaleDateString()}
            mode="outlined"
            style={styles.input}
            onFocus={() => setShowDatePicker(true)}
            editable={false}
          />
          <DatePicker
            modal
            open={showDatePicker}
            date={date}
            onConfirm={selectedDate => {
              setDate(selectedDate);
              setShowDatePicker(false);
            }}
            onCancel={() => setShowDatePicker(false)}
          />
          <TextInput
            label="Time (HH:MM)"
            value={time}
            onChangeText={setTime}
            mode="outlined"
            style={styles.input}
            placeholder="09:00"
          />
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
            Create Booking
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
  button: {
    marginTop: 8,
  },
});

export default CreateBookingScreen;

