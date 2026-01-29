import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView, Image} from 'react-native';
import {Text, Card, Button, Chip} from 'react-native-paper';
import {useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {catalogService} from '../services/catalogService';

const ServiceDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {id} = route.params as {id: string};
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadService();
  }, [id]);

  const loadService = async () => {
    try {
      const data = await catalogService.getById(id);
      setService(data);
    } catch (error) {
      console.error('Failed to load service:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !service) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {service.images && service.images.length > 0 && (
        <Image source={{uri: service.images[0]}} style={styles.image} />
      )}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Text variant="headlineSmall">{service.name}</Text>
            <Chip>{service.category}</Chip>
          </View>
          <View style={styles.priceRow}>
            <Text variant="headlineMedium" style={styles.price}>
              ${service.price.toFixed(2)}
            </Text>
            <View style={styles.duration}>
              <Icon name="clock-outline" size={20} />
              <Text style={styles.durationText}>{service.duration} min</Text>
            </View>
          </View>
          {service.description && (
            <Text variant="bodyMedium" style={styles.description}>
              {service.description}
            </Text>
          )}
          {!service.isActive && (
            <Chip style={styles.inactiveChip}>Inactive</Chip>
          )}
        </Card.Content>
      </Card>
      <View style={styles.actions}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('CreateService', {id: service.id})}
          style={styles.button}>
          Edit Service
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
  image: {
    width: '100%',
    height: 250,
  },
  card: {
    margin: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    marginLeft: 4,
  },
  description: {
    marginTop: 8,
  },
  inactiveChip: {
    marginTop: 16,
    backgroundColor: '#ffebee',
  },
  actions: {
    padding: 16,
  },
  button: {
    marginBottom: 8,
  },
});

export default ServiceDetailScreen;

