# ShopEase - Full-Stack E-Commerce Application

## Project Overview
ShopEase is a complete full-stack e-commerce web application built with Spring Boot (Java) backend and React frontend. The application features product browsing, shopping cart management, checkout flow, and mock payment processing.

## Project Structure
```
/
├── backend/              # Spring Boot backend
│   ├── src/
│   │   ├── main/java/com/shopease/
│   │   │   ├── model/          # JPA entities (Product, User, CartItem, Order)
│   │   │   ├── repository/     # Spring Data JPA repositories
│   │   │   ├── service/        # Business logic layer
│   │   │   ├── controller/     # REST API controllers
│   │   │   ├── config/         # DataSeeder for sample products
│   │   │   └── ShopEaseApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── pom.xml          # Maven dependencies
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # ProductCard component
│   │   ├── pages/       # Home, Cart, Checkout, OrderConfirmation
│   │   ├── services/    # API integration layer
│   │   ├── App.js       # Main app with routing
│   │   └── App.css      # Responsive styling
│   ├── package.json
│   └── .env            # PORT=5000, HOST=0.0.0.0
└── README.md           # Setup instructions

## Technology Stack

### Backend
- Java 17 (runs on Java 21 in production)
- Spring Boot 3.2.0
- Spring Data JPA
- H2 In-Memory Database
- Maven 3.9.9

### Frontend
- React 18
- React Router 6
- Fetch API
- CSS3 (responsive design)
- Node.js 20

## Key Features Implemented
1. **Product Catalog**: 5 seeded products with images from Unsplash
2. **Shopping Cart**: Add/remove items, update quantities, real-time total calculation
3. **Checkout Flow**: Order summary, payment processing, order creation
4. **Mock Payment**: 80% success rate simulation
5. **Order Confirmation**: Display order details with transaction ID
6. **Responsive Design**: Mobile and desktop optimized

## Architecture Decisions

### Date/Time Handling
- **Issue**: Frontend sends ISO-8601 timestamps with 'Z' (`new Date().toISOString()`)
- **Solution**: Changed Order entity from `LocalDateTime` to `Instant` for proper deserialization
- **Reason**: `Instant` natively handles ISO-8601 format with timezone indicator

### CORS Configuration
- All controllers use `@CrossOrigin("*")` for development
- Allows frontend (port 5000) to call backend (port 8080)

### Database
- H2 in-memory database for development
- `spring.jpa.hibernate.ddl-auto=create-drop` recreates schema on restart
- DataSeeder runs on startup to populate sample data

### API Endpoints
- **Products**: `GET /api/products`, `GET /api/products/{id}`
- **Cart**: `GET /api/cart/{userId}`, `POST /api/cart`, `PUT /api/cart/{id}`, `DELETE /api/cart/{id}`, `DELETE /api/cart/clear/{userId}`
- **Orders**: `POST /api/orders`, `GET /api/orders/user/{userId}`, `GET /api/orders`
- **Payment**: `POST /api/payment/process` (mock implementation)

## Workflows
Two workflows are configured:
1. **Backend** (port 8080): `cd backend && mvn spring-boot:run`
2. **Frontend** (port 5000): `cd frontend && BROWSER=none npm start`

Both workflows are running successfully without errors.

## Sample Data
5 products are seeded on startup:
1. Wireless Headphones - $79.99 (50 in stock)
2. Smart Watch - $199.99 (30 in stock)
3. Laptop Stand - $49.99 (100 in stock)
4. USB-C Hub - $34.99 (75 in stock)
5. Mechanical Keyboard - $129.99 (40 in stock)

Default user: Guest User (ID: 1)

## Recent Changes
- **2025-10-26**: Fixed Order entity to use `Instant` instead of `LocalDateTime` for proper ISO-8601 date handling
- **2025-10-26**: Initial project setup with complete backend and frontend implementation

## Testing
- Backend verified: All REST endpoints working, H2 console accessible at `/h2-console`
- Frontend verified: Products display correctly, cart functionality works
- Checkout flow: Fixed and verified to work end-to-end

## Future Enhancements
- User authentication with JWT
- Real payment gateway integration (Stripe/PayPal)
- Product search and filtering
- Order history page
- Product reviews and ratings
- Admin dashboard
- Persistent database (PostgreSQL)
- Integration tests for checkout flow

## Deployment Notes
- Frontend serves on port 5000 (configured in .env)
- Backend serves on port 8080 (configured in application.properties)
- Both workflows must be running for full functionality
- H2 console available at `http://localhost:8080/h2-console`

## Development Setup
See README.md for detailed setup instructions.
