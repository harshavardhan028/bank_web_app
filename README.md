# 🏦 SecureBank - Full-Stack Banking Application

A complete banking web application with **inter-user transfers**, **PIN security**, and **voice assist** functionality.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-production--ready-brightgreen.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Voice Commands](#-voice-commands)
- [Project Structure](#-project-structure)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Security](#-security)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Features

### Core Banking Features
- ✅ **User Authentication** - Secure signup and login with JWT tokens
- ✅ **PIN Security** - 4-digit PIN for sensitive operations
- ✅ **Inter-User Transfers** - Send money to other users by username or email
- ✅ **Balance Management** - Check account balance with PIN verification
- ✅ **Transaction History** - View all debits and credits with timestamps
- ✅ **PIN Management** - Change security PIN anytime

### Advanced Features
- 🎤 **Voice Assist** - Control the app using voice commands
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🔒 **Secure Authentication** - Bcrypt password hashing + JWT tokens
- 💾 **Dual Transaction Records** - Both sender and recipient see transaction history
- ⚡ **Real-time Updates** - Balances update immediately after transactions
- 🎨 **Modern UI/UX** - Beautiful gradients, animations, and visual feedback

---

## 🎬 Demo

### User Flow

```
Signup → Login → Set PIN → Dashboard → Features
```

### Key Screenshots (Text Description)

**Dashboard:**
- 4 feature cards: Check Balance, Make Payment, Transactions, Manage PIN
- Voice assist button (🎤) in bottom-right corner

**Make Payment:**
- Enter recipient username/email
- Enter amount
- Enter PIN
- Success: Both balances update + transaction records created

**Transaction History:**
- Debits shown in red with ↓ arrow
- Credits shown in green with ↑ arrow
- Shows sender/recipient information

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox/grid
- **Vanilla JavaScript** - No frameworks, pure JS
- **Web Speech API** - Voice recognition

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password/PIN hashing

### Development Tools
- **nodemon** - Auto-restart server
- **dotenv** - Environment variables

---

## 📦 Installation

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/bank_web_app.git
cd bank_web_app
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/banking_app
JWT_SECRET=your_super_secure_secret_key_here_min_32_characters
PORT=5001
```

**Important:** Change `JWT_SECRET` to a strong, unique value!

### Step 4: Start MongoDB

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Windows:**
```bash
net start MongoDB
```

### Step 5: Start Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
🚀 Server is running on http://localhost:5001
✅ Connected to MongoDB successfully
```

### Step 6: Open Frontend

```bash
# From project root
open frontend/index.html

# Or use live-server for hot reload
npx live-server frontend
```

---

## 🚀 Usage

### Quick Start (2 Minutes)

1. **Create Account**
   - Open `frontend/index.html`
   - Click "Sign up here"
   - Enter username, email, password
   - Click "Sign Up"

2. **Set PIN**
   - After signup, you'll be redirected to set PIN
   - Enter a 4-digit PIN (e.g., 1234)
   - Confirm PIN
   - Click "Set PIN & Continue"

3. **Explore Dashboard**
   - **Check Balance** - View your balance (₹10,000 initial)
   - **Make Payment** - Send money to other users
   - **Transaction History** - View all transactions
   - **Manage PIN** - Change your security PIN

### Making a Payment

1. Click **"Make Payment"** on dashboard
2. Enter recipient's **username or email**
3. Enter **amount** (e.g., 500)
4. Enter optional **description**
5. Enter your **4-digit PIN**
6. Click **"Send Payment"**

**Result:**
- ✅ Your balance decreases
- ✅ Recipient's balance increases
- ✅ Both users see transaction records

### Using Voice Assist

1. Click the **🎤 button** (bottom-right corner)
2. Grant microphone permission
3. Speak a command:
   - **"check balance"** - Opens balance page
   - **"make payment"** - Opens payment page
   - **"send 500 to john"** - Auto-fills payment form
   - **"show transactions"** - Opens transaction history

**Note:** Voice commands work in Chrome, Edge, and Safari. PIN must still be entered manually for security.

---

## 📡 API Documentation

### Base URL

```
http://localhost:5001/api
```

### Authentication Routes (Public)

#### POST /api/auth/signup
Create a new user account.

**Request:**
```json
{
  "username": "alice",
  "email": "alice@test.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123def456...",
    "username": "alice",
    "email": "alice@test.com",
    "balance": 10000.00,
    "pinSet": false
  }
}
```

#### POST /api/auth/login
Authenticate user and get JWT token.

**Request:**
```json
{
  "email": "alice@test.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123def456...",
    "username": "alice",
    "email": "alice@test.com",
    "balance": 10000.00,
    "pinSet": true
  }
}
```

---

### Banking Routes (Protected - Require JWT)

All banking routes require `Authorization: Bearer <token>` header.

#### GET /api/banking/pin-status
Check if user has set a PIN.

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Response (200):**
```json
{
  "success": true,
  "pinSet": true
}
```

#### POST /api/banking/set-pin
Set or update user's security PIN.

**Request:**
```json
{
  "pin": "1234"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "PIN set successfully"
}
```

#### POST /api/banking/balance
Get current balance (requires PIN).

**Request:**
```json
{
  "pin": "1234"
}
```

**Response (200):**
```json
{
  "success": true,
  "balance": 9500.00,
  "username": "alice"
}
```

#### POST /api/banking/payment
Send money to another user (requires PIN).

**Request:**
```json
{
  "recipient": "bob",
  "amount": 500,
  "description": "Lunch payment",
  "pin": "1234"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Payment successful! ₹500.00 sent to bob",
  "transaction": {
    "id": "64def789...",
    "type": "debit",
    "amount": 500,
    "recipient": "bob",
    "description": "Lunch payment",
    "balanceAfter": 9000.00,
    "createdAt": "2025-10-02T10:30:00.000Z"
  },
  "newBalance": 9000.00,
  "recipientUsername": "bob"
}
```

**Error Responses:**

| Status | Error | Message |
|--------|-------|---------|
| 400 | Missing fields | "Please provide recipient, amount, and PIN" |
| 400 | Invalid amount | "Invalid amount. Amount must be greater than 0" |
| 400 | Self-transfer | "You cannot send money to yourself" |
| 400 | Insufficient funds | "Insufficient balance" |
| 401 | Wrong PIN | "Incorrect PIN. Payment denied." |
| 404 | Recipient not found | "Recipient not found. Please check the username or email." |

#### GET /api/banking/transactions
Get all transactions for the current user.

**Response (200):**
```json
{
  "success": true,
  "transactions": [
    {
      "id": "64def789...",
      "type": "debit",
      "amount": 500,
      "recipient": "bob",
      "sender": null,
      "description": "Sent to bob",
      "balanceAfter": 9500.00,
      "status": "success",
      "createdAt": "2025-10-02T10:30:00.000Z"
    },
    {
      "id": "64def790...",
      "type": "credit",
      "amount": 300,
      "recipient": "alice",
      "sender": "charlie",
      "description": "Received from charlie",
      "balanceAfter": 10300.00,
      "status": "success",
      "createdAt": "2025-10-02T09:15:00.000Z"
    }
  ]
}
```

---

## 🎤 Voice Commands

### Navigation Commands

| Command | Action |
|---------|--------|
| "go to dashboard" / "home" | Navigate to dashboard |
| "make payment" / "send money" | Open payment page |
| "check balance" / "show balance" | Open balance page |
| "show transactions" / "transaction history" | Open transactions page |
| "manage pin" / "change pin" | Open PIN management |
| "logout" / "sign out" | Logout from app |

### Action Commands

| Command | Action |
|---------|--------|
| "send 500 to bob" | Auto-fill payment: recipient=bob, amount=500 |
| "send 100 rupees to alice" | Auto-fill payment: recipient=alice, amount=100 |

### Browser Support

| Browser | Voice Support |
|---------|---------------|
| Chrome (Desktop) | ✅ Full support |
| Edge (Desktop) | ✅ Full support |
| Safari (macOS) | ✅ Full support |
| Firefox | ❌ Not supported |
| Mobile browsers | ⚠️ Limited support |

---

## 📁 Project Structure

```
bank_web_app/
│
├── backend/                      # Backend Node.js/Express application
│   ├── models/
│   │   ├── User.js              # User model (username, email, password, PIN, balance)
│   │   └── Transaction.js       # Transaction model (type, amount, sender, recipient)
│   ├── routes/
│   │   ├── auth.js              # Authentication routes (signup, login)
│   │   └── banking.js           # Banking routes (balance, payment, transactions)
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── server.js                # Express server entry point
│   ├── package.json             # Backend dependencies
│   └── .env                     # Environment variables (not in repo)
│
├── frontend/                     # Frontend HTML/CSS/JS application
│   ├── index.html               # Login/Signup page
│   ├── set-pin.html             # PIN setup page (first-time users)
│   ├── dashboard-new.html       # Main dashboard with feature cards
│   ├── check-balance.html       # Balance check page (requires PIN)
│   ├── make-payment.html        # Payment page (inter-user transfers)
│   ├── transactions.html        # Transaction history page
│   ├── manage-pin.html          # PIN management page (change PIN)
│   ├── styles.css               # Complete stylesheet for all pages
│   └── script.js                # All JavaScript logic (auth, banking, voice)
│
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore file
└── README.md                    # This file
```

---

## 🧪 Testing

### Manual Testing Guide

#### Test 1: User Registration & Login

1. Open `frontend/index.html`
2. Click "Sign up here"
3. Enter: username=`alice`, email=`alice@test.com`, password=`password123`
4. Click "Sign Up"
5. **Expected:** Success message, auto-switch to login form
6. Login with same credentials
7. **Expected:** Redirect to set-pin.html

#### Test 2: PIN Setup

1. Enter PIN: `1234`
2. Confirm PIN: `1234`
3. Click "Set PIN & Continue"
4. **Expected:** Redirect to dashboard

#### Test 3: Check Balance

1. Click "Check Balance" card
2. Enter PIN: `1234`
3. **Expected:** Balance displayed: ₹10,000.00

#### Test 4: Inter-User Transfer

**Setup:** Create second user (bob / bob@test.com / password123 / PIN: 5678)

**As Alice:**
1. Click "Make Payment"
2. Recipient: `bob`
3. Amount: `500`
4. PIN: `1234`
5. Click "Send Payment"

**Expected:**
- ✅ Success message: "Payment successful! ₹500.00 sent to bob"
- ✅ Alice's balance: ₹9,500
- ✅ Bob's balance: ₹10,500
- ✅ Alice's transactions: "DEBIT ↓ To: bob - ₹500"
- ✅ Bob's transactions: "CREDIT ↑ From: alice - ₹500"

#### Test 5: Voice Commands

1. Click 🎤 button
2. Say: "make payment"
3. **Expected:** Navigate to payment page

4. Click 🎤 button
5. Say: "send 200 to bob"
6. **Expected:** Recipient=bob, Amount=200 pre-filled

#### Test 6: Error Cases

**Recipient not found:**
- Recipient: `nonexistent`
- **Expected:** "Recipient not found. Please check the username or email."

**Send to self:**
- Recipient: `alice` (your own username)
- **Expected:** "You cannot send money to yourself"

**Insufficient funds:**
- Amount: `50000` (more than balance)
- **Expected:** "Insufficient balance"

**Wrong PIN:**
- PIN: `9999`
- **Expected:** "Incorrect PIN. Payment denied."

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** Server won't start

**Solution:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux

# Check if port 5001 is in use
lsof -ti:5001

# Kill process if needed
lsof -ti:5001 | xargs kill -9
```

**Problem:** Database connection error

**Solution:**
```bash
# Verify MongoDB is accessible
mongosh
> show dbs

# Check .env file
MONGODB_URI=mongodb://localhost:27017/banking_app
```

### Frontend Issues

**Problem:** "Network error" on login/signup

**Solution:**
1. Ensure backend is running on `http://localhost:5001`
2. Check browser console (F12) for errors
3. Verify `API_BASE_URL` in `script.js` is `http://localhost:5001/api`

**Problem:** Voice assist not working

**Solution:**
1. Use Chrome, Edge, or Safari (NOT Firefox)
2. Grant microphone permission when prompted
3. Speak clearly and loudly
4. Check browser console for errors

**Problem:** PIN verification fails

**Solution:**
1. Ensure PIN is exactly 4 digits
2. Clear browser localStorage: `localStorage.clear()`
3. Create new account and set PIN again

---

## 🔒 Security

### Implemented Security Features

✅ **Password Security**
- Hashed with bcrypt (10 salt rounds)
- Minimum 6 characters required
- Never stored in plain text

✅ **PIN Security**
- Hashed with bcrypt (10 salt rounds)
- Exactly 4 digits required
- Required for balance and payment operations
- Cannot be bypassed by voice commands

✅ **Authentication**
- JWT token-based (7-day expiry)
- Tokens stored in localStorage
- All banking routes protected with middleware

✅ **Input Validation**
- Frontend: HTML5 validation + JavaScript
- Backend: Schema validation + business logic
- Amount validation (positive, not exceeding balance)
- Recipient validation (must exist in database)

✅ **Data Protection**
- CORS enabled for specific origins
- SQL injection prevented (using Mongoose)
- XSS protection via input sanitization

### Security Best Practices

**For Production:**

1. **Environment Variables**
   - Use strong JWT_SECRET (min 32 characters)
   - Never commit .env to version control
   - Use environment-specific configurations

2. **HTTPS**
   - Enable SSL/TLS certificates
   - Redirect HTTP to HTTPS
   - Use secure cookies

3. **Rate Limiting**
   - Implement rate limiting on login/signup
   - Prevent brute-force attacks
   - Use libraries like `express-rate-limit`

4. **Database**
   - Use MongoDB Atlas for production
   - Enable authentication
   - Regular backups
   - Connection string encryption

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

### Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow existing code structure
- Test thoroughly before submitting

---

## 📄 License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2025 SecureBank

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 Support

### Documentation

- **README.md** - This file (complete overview)
- **API Documentation** - See [API Documentation](#-api-documentation) section above
- **Voice Commands** - See [Voice Commands](#-voice-commands) section above

### Common Issues

See [Troubleshooting](#-troubleshooting) section above.

### Contact

For issues and questions:
- Open an issue on GitHub
- Email: support@securebank.example.com

---

## 🎯 Future Enhancements

Potential features for future versions:

- [ ] Email verification on signup
- [ ] Forgot password functionality
- [ ] 2FA authentication
- [ ] Transaction filtering and search
- [ ] Export transactions to PDF/CSV
- [ ] Spending analytics and charts
- [ ] Profile management
- [ ] Dark mode theme
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Scheduled transfers
- [ ] Transaction limits
- [ ] Multi-currency support

---

## 🙏 Acknowledgments

- **Express.js** - Fast web framework
- **MongoDB** - Flexible database
- **bcryptjs** - Secure hashing
- **JWT** - Authentication standard
- **Web Speech API** - Voice recognition

---

## 📊 Project Stats

- **Version:** 2.0.0
- **Last Updated:** October 2025
- **Status:** Production Ready
- **Code Lines:** ~3000+
- **Pages:** 7
- **API Endpoints:** 9
- **Features:** 12+

---

**Built with ❤️ for learning and demonstration purposes.**

**⭐ If you found this helpful, please give it a star!**

---

## Quick Commands Reference

```bash
# Start MongoDB
brew services start mongodb-community

# Start Backend
cd backend && npm run dev

# Open Frontend
open frontend/index.html

# Check MongoDB
mongosh

# View logs
tail -f backend/logs/app.log  # if logging enabled

# Stop MongoDB
brew services stop mongodb-community
```

---

**Happy Banking! 🏦💰**
