import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity, Image} from 'react-native';
import {Text, Card, FAB, Chip} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RootState, AppDispatch} from '../store';
import {fetchServices} from '../store/slices/catalogSlice';

const CatalogScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation();
  const {services, loading} = useSelector((state: RootState) => state.catalog);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const renderService = ({item}: {item: any}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ServiceDetail', {id: item.id})}>
      <Card style={styles.card}>
        {item.images && item.images.length > 0 && (
          <Image source={{uri: item.images[0]}} style={styles.image} />
        )}
        <Card.Content>
          <View style={styles.header}>
            <Text variant="titleMedium">{item.name}</Text>
            <Chip>{item.category}</Chip>
          </View>
          <Text variant="bodyMedium" style={styles.price}>
            ${item.price.toFixed(2)}
          </Text>
          <Text variant="bodySmall" style={styles.duration}>
            {item.duration} minutes
          </Text>
          {item.description && (
            <Text variant="bodySmall" numberOfLines={2}>
              {item.description}
            </Text>
          )}
          {!item.isActive && (
            <Chip style={styles.inactiveChip}>Inactive</Chip>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={services}
        renderItem={renderService}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchServices())}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No services found</Text>
          </View>
        }
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateService')}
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
    padding: 8,
  },
  card: {
    flex: 1,
    margin: 8,
    maxWidth: '48%',
  },
  image: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  price: {
    fontWeight: 'bold',
    color: '#6200ee',
    marginTop: 4,
  },
  duration: {
    color: '#757575',
    marginTop: 4,
  },
  inactiveChip: {
    marginTop: 8,
    backgroundColor: '#ffebee',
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

export default CatalogScreen;

