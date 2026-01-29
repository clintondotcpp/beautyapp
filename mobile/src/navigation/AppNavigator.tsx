import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import DashboardScreen from '../screens/DashboardScreen';
import BookingsScreen from '../screens/BookingsScreen';
import CatalogScreen from '../screens/CatalogScreen';
import InvoicesScreen from '../screens/InvoicesScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import ClientsScreen from '../screens/ClientsScreen';

import BookingDetailScreen from '../screens/BookingDetailScreen';
import CreateBookingScreen from '../screens/CreateBookingScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import CreateServiceScreen from '../screens/CreateServiceScreen';
import InvoiceDetailScreen from '../screens/InvoiceDetailScreen';
import CreateInvoiceScreen from '../screens/CreateInvoiceScreen';
import PaymentDetailScreen from '../screens/PaymentDetailScreen';
import ClientDetailScreen from '../screens/ClientDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const BookingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="BookingsList"
      component={BookingsScreen}
      options={{title: 'Bookings'}}
    />
    <Stack.Screen
      name="BookingDetail"
      component={BookingDetailScreen}
      options={{title: 'Booking Details'}}
    />
    <Stack.Screen
      name="CreateBooking"
      component={CreateBookingScreen}
      options={{title: 'New Booking'}}
    />
  </Stack.Navigator>
);

const CatalogStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="CatalogList"
      component={CatalogScreen}
      options={{title: 'Catalog'}}
    />
    <Stack.Screen
      name="ServiceDetail"
      component={ServiceDetailScreen}
      options={{title: 'Service Details'}}
    />
    <Stack.Screen
      name="CreateService"
      component={CreateServiceScreen}
      options={{title: 'New Service'}}
    />
  </Stack.Navigator>
);

const InvoicesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="InvoicesList"
      component={InvoicesScreen}
      options={{title: 'Invoices'}}
    />
    <Stack.Screen
      name="InvoiceDetail"
      component={InvoiceDetailScreen}
      options={{title: 'Invoice Details'}}
    />
    <Stack.Screen
      name="CreateInvoice"
      component={CreateInvoiceScreen}
      options={{title: 'New Invoice'}}
    />
  </Stack.Navigator>
);

const PaymentsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="PaymentsList"
      component={PaymentsScreen}
      options={{title: 'Payments'}}
    />
    <Stack.Screen
      name="PaymentDetail"
      component={PaymentDetailScreen}
      options={{title: 'Payment Details'}}
    />
  </Stack.Navigator>
);

const ClientsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ClientsList"
      component={ClientsScreen}
      options={{title: 'Clients'}}
    />
    <Stack.Screen
      name="ClientDetail"
      component={ClientDetailScreen}
      options={{title: 'Client Details'}}
    />
  </Stack.Navigator>
);

const AppNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'view-dashboard' : 'view-dashboard-outline';
          } else if (route.name === 'Bookings') {
            iconName = focused ? 'calendar-check' : 'calendar-check-outline';
          } else if (route.name === 'Catalog') {
            iconName = focused ? 'store' : 'store-outline';
          } else if (route.name === 'Invoices') {
            iconName = focused ? 'file-document' : 'file-document-outline';
          } else if (route.name === 'Payments') {
            iconName = focused ? 'credit-card' : 'credit-card-outline';
          } else if (route.name === 'Clients') {
            iconName = focused ? 'account-group' : 'account-group-outline';
          } else {
            iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Bookings" component={BookingsStack} />
      <Tab.Screen name="Catalog" component={CatalogStack} />
      <Tab.Screen name="Invoices" component={InvoicesStack} />
      <Tab.Screen name="Payments" component={PaymentsStack} />
      <Tab.Screen name="Clients" component={ClientsStack} />
    </Tab.Navigator>
  );
};

export default AppNavigator;

