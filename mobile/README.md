# Beauty Pro - Mobile App for Beauty Professionals

A comprehensive mobile application built with React Native that allows beauty professionals to manage their entire business operations.

## Features

### 📅 Bookings & Reservations
- Create and manage client bookings
- View daily schedule and upcoming appointments
- Update booking status (pending, confirmed, completed, cancelled)
- Client and service assignment

### 💰 Invoices & Payments
- Create professional invoices with multiple line items
- Send invoices to clients
- Track payment status (draft, sent, paid, overdue)
- Record payments with multiple payment methods
- Generate PDF invoices

### 🛍️ Service Catalog
- Showcase services with images, descriptions, and pricing
- Organize services by categories
- Set service duration and pricing
- Activate/deactivate services

### 👥 Client Management
- Maintain client database with contact information
- Add notes and special instructions
- Quick access to client history (bookings, invoices)

### 📊 Dashboard
- Overview of today's bookings
- Revenue tracking
- Pending invoices
- Quick actions for common tasks

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **React Navigation** - Navigation system
- **React Native Paper** - Material Design components
- **Axios** - HTTP client for API calls

## Project Structure

```
beautyapp/
├── src/
│   ├── components/      # Reusable UI components
│   ├── navigation/      # Navigation configuration
│   ├── screens/         # Screen components
│   ├── services/        # API service layer
│   ├── store/           # Redux store and slices
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── App.tsx              # Main app component
└── index.js             # Entry point
```

## Installation

1. Install dependencies:
```bash
yarn install
```

2. For iOS:
```bash
cd ios && pod install && cd ..
yarn ios
```

3. For Android:
```bash
yarn android
```

## Backend API Requirements

The app expects a REST API with the following endpoints:

- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

- `GET /api/services` - Get all services
- `POST /api/services` - Create service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create invoice
- `PUT /api/invoices/:id` - Update invoice
- `POST /api/invoices/:id/send` - Send invoice
- `GET /api/invoices/:id/pdf` - Get invoice PDF

- `GET /api/payments` - Get all payments
- `POST /api/payments` - Create payment

- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create client
- `PUT /api/clients/:id` - Update client

- `GET /api/user` - Get current user
- `PUT /api/user` - Update user

## Configuration

Update the API base URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://your-api-domain.com/api';
```

## Next Steps

1. **Backend Development**: Build the REST API backend to handle all the endpoints
2. **Authentication**: Implement user authentication and secure token storage
3. **Image Upload**: Add image upload functionality for services
4. **Push Notifications**: Implement notifications for new bookings
5. **Offline Support**: Add offline data synchronization
6. **Payment Integration**: Integrate with payment gateways (Stripe, PayPal, etc.)
7. **PDF Generation**: Implement server-side PDF generation for invoices
8. **Calendar Integration**: Sync with device calendar
9. **Analytics**: Add business analytics and reporting

## License

MIT

