# backend-ledger - Bank Transaction System

## 📌 Project Overview

This is a backend system for managing bank transactions.
It provides APIs for handling user accounts, transactions, and secure data management.

---

## 🚀 Features

- User authentication (login/register)
- Account management
- Deposit & withdrawal system
- Transaction history
- Secure API using middleware

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

## 📂 Project Structure

```
src/
 ├── config/
 ├── controllers/
 ├── middleware/
 ├── models/
 ├── routes/
 ├── services/
 └── app.js
server.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```
git clone https://github.com/HarshKevadiya18/backend-ledger.git
```

2. Install dependencies:

```
npm install
```

3. Create a `.env` file in the root directory and add the following:

```
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret

CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
REFRESH_TOKEN=your_refresh_token

EMAIL_USER=your_email_address
```

4. Run the server:

```
node server.js
```

---

## 📡 API Endpoints (Example)

| Method | Endpoint                               | Description                                          |
| ------ | -------------------------------------- | ---------------------------------------------------- |
| POST   | /api/auth/register                     | Register a new user                                  |
| POST   | /api/auth/login                        | Login a user                                         |
| POST   | /api/auth/logout                       | Logout a logged-in user                              |
| POST   | /api/accounts                          | Create Account                                       |
| GET    | /api/accounts                          | Get All Accounts of Logged-In User                   |
| GET    | /api/accounts/balance/:accountId       | Get Account Balance of Logged-In User                |
| POST   | /api/transactions/system/initial-funds | Add initial funds to an account (system transaction) |
| POST   | /api/transactions                      | Transfer funds between accounts                      |

---

## 🔐 Security

- Password hashing using bcrypt
- JWT-based authentication
- Environment variables for sensitive data

---

## 📌 Future Improvements

- Add frontend dashboard
- Add transaction analytics
- Implement role-based access

---

## 👨‍💻 Author

Harsh Kevadiya

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
