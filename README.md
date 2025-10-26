# ShopEase - Online Shopping Store

A full-stack e-commerce web application built with Spring Boot (Java) backend and React frontend, featuring product catalog, shopping cart, and mock payment processing.

## Features

- **Product Catalog**: Browse through a curated selection of products with images, prices, and stock information
- **Shopping Cart**: Add/remove items, update quantities, and view cart total
- **Checkout Process**: Seamless checkout flow with order summary
- **Mock Payment**: Simulated payment processing with success/failure scenarios
- **Order Confirmation**: View order details after successful payment
- **Responsive Design**: Mobile-friendly UI that works on all devices

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0** (Spring Web, Spring Data JPA)
- **H2 Database** (In-memory database)
- **Maven** (Build tool)

### Frontend
- **React 18**
- **React Router** (Navigation)
- **Fetch API** (HTTP requests)
- **CSS3** (Responsive styling)

## Project Structure

```
ShopEase/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/shopease/
│   │   │   │   ├── model/           # Entity classes
│   │   │   │   ├── repository/      # Data access layer
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── controller/      # REST API endpoints
│   │   │   │   ├── config/          # Configuration & data seeding
│   │   │   │   └── ShopEaseApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── pom.xml
│   └── .gitignore
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
└── README.md
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID

### Cart
- `GET /api/cart/{userId}` - Get cart items for user
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/{id}` - Update cart item quantity
- `DELETE /api/cart/{id}` - Remove item from cart
- `DELETE /api/cart/clear/{userId}` - Clear user's cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/user/{userId}` - Get orders by user ID
- `GET /api/orders` - Get all orders

### Payment
- `POST /api/payment/process` - Process mock payment

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6+

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

   The backend server will start on `http://localhost:8080`

4. Access H2 Console (optional):
   - URL: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:shopease`
   - Username: `sa`
   - Password: (leave blank)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

### Running the Complete Application

1. Start the backend server (Terminal 1):
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. Start the frontend server (Terminal 2):
   ```bash
   cd frontend
   npm start
   ```

3. Open your browser and navigate to `http://localhost:3000`

## Sample Data

The application comes pre-loaded with 5 sample products:
1. Wireless Headphones - $79.99
2. Smart Watch - $199.99
3. Laptop Stand - $49.99
4. USB-C Hub - $34.99
5. Mechanical Keyboard - $129.99

## Usage

1. **Browse Products**: View all available products on the home page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click "Cart" in the navigation to see your items
4. **Update Quantities**: Use +/- buttons to adjust item quantities
5. **Checkout**: Click "Proceed to Checkout" from the cart page
6. **Payment**: Click "Pay Now" to simulate payment (80% success rate)
7. **Confirmation**: View your order confirmation with order ID and transaction details

## Mock Payment

The payment system simulates real-world scenarios:
- **80% success rate** - Most payments succeed
- **20% failure rate** - Some payments fail (to test error handling)

## Future Enhancements

- User authentication and authorization
- Real payment gateway integration (Stripe/PayPal)
- Product search and filtering
- Order history
- Product reviews and ratings
- Admin dashboard
- Persistent database (PostgreSQL/MySQL)

## License

This project is open source and available for educational purposes.

## Author

Built with ❤️ using Spring Boot and React
