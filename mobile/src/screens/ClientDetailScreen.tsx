import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {Text, Card, Button} from 'react-native-paper';
import {useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {clientService} from '../services/clientService';
import {format} from 'date-fns';

const ClientDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {id} = route.params as {id: string};
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClient();
  }, [id]);

  const loadClient = async () => {
    try {
      const data = await clientService.getById(id);
      setClient(data);
    } catch (error) {
      console.error('Failed to load client:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !client) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {client.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text variant="headlineSmall" style={styles.name}>
              {client.name}
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Contact Information" />
        <Card.Content>
          {client.email && (
            <View style={styles.infoRow}>
              <Icon name="email" size={20} />
              <View style={styles.infoContent}>
                <Text variant="bodySmall">Email</Text>
                <Text variant="bodyLarge">{client.email}</Text>
              </View>
            </View>
          )}
          {client.phone && (
            <View style={styles.infoRow}>
              <Icon name="phone" size={20} />
              <View style={styles.infoContent}>
                <Text variant="bodySmall">Phone</Text>
                <Text variant="bodyLarge">{client.phone}</Text>
              </View>
            </View>
          )}
          {client.address && (
            <View style={styles.infoRow}>
              <Icon name="map-marker" size={20} />
              <View style={styles.infoContent}>
                <Text variant="bodySmall">Address</Text>
                <Text variant="bodyLarge">{client.address}</Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {client.notes && (
        <Card style={styles.card}>
          <Card.Title title="Notes" />
          <Card.Content>
            <Text>{client.notes}</Text>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="bodySmall" style={styles.metaText}>
            Client since {format(new Date(client.createdAt), 'MMMM yyyy')}
          </Text>
        </Card.Content>
      </Card>

      <View style={styles.actions}>
        <Button
          mode="contained"
          onPress={() => {
            navigation.navigate('Invoices', {
              screen: 'CreateInvoice',
              params: {clientId: client.id},
            });
          }}
          style={styles.button}>
          Create Invoice
        </Button>
        <Button
          mode="outlined"
          onPress={() => {
            navigation.navigate('Bookings', {
              screen: 'CreateBooking',
              params: {clientId: client.id},
            });
          }}
          style={styles.button}>
          New Booking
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
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#6200ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  metaText: {
    color: '#757575',
  },
  actions: {
    padding: 16,
    gap: 12,
  },
  button: {
    marginBottom: 8,
  },
});

export default ClientDetailScreen;

