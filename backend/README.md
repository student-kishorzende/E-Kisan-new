# E-Kisan Backend API

## Setup

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure MongoDB
Edit `.env` and replace the MONGO_URI with your MongoDB Atlas connection string:
```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.mongodb.net/ekisan?retryWrites=true&w=majority
JWT_SECRET=ekisan_super_secret_key_2024
PORT=5000
```

To get a free MongoDB Atlas URI:
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace <username>/<password>

### 3. Run the server
```bash
npm run dev    # development (auto-restart)
npm start      # production
```

Server runs on: http://localhost:5000

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Get current user |
| PUT  | /api/auth/profile | Update profile |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place order |
| GET  | /api/orders/my | Customer's orders |
| GET  | /api/orders/farmer | Farmer's received orders |
| PUT  | /api/orders/:orderId/status | Update order status |
| GET  | /api/orders/all | All orders (admin) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET  | /api/products | All published products |
| GET  | /api/products/my | Farmer's products |
| POST | /api/products | Add product (farmer) |
| DELETE | /api/products/:id | Remove product (farmer) |

## Request Examples

### Register
```json
POST /api/auth/register
{
  "name": "Ramesh Singh",
  "email": "ramesh@gmail.com",
  "password": "password123",
  "role": "farmer",
  "phone": "9876543210"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "ramesh@gmail.com",
  "password": "password123"
}
```

### Place Order (requires Bearer token)
```json
POST /api/orders
Authorization: Bearer <token>
{
  "orderId": "#ORD-123456",
  "farmerEmail": "farmer@gmail.com",
  "product": "Fresh Tomatoes",
  "qty": 2,
  "amount": "₹60"
}
```
