# 🚀 Worker Booking System

A full-stack **Worker Booking System** where users can view workers, check availability, and book time slots — with **race-condition safe booking** to prevent double booking.

---

## 📌 Features

### 👤 Customers

* View available workers
* Select date & time slots
* Book a worker

### 👷 Workers

* Define availability slots
* Cannot be double-booked

### ⚡ System

* Prevents **double booking using atomic DB updates**
* Real-time slot status update (after booking)
* Clean architecture (Controller → Service → DB)

---

## 🧱 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## 🏗️ Project Structure

```
worker-booking-system/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── config/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔧 1. Clone Repository

```bash
git clone https://github.com/your-username/worker-booking-system.git
cd worker-booking-system
```

---

### 🔌 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=mongodb://127.0.0.1:27017/booking-system
PORT=5000
```

Run backend:

```bash
npm run dev
```

---

### 🎨 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

👉 http://localhost:5173/

---

## 🔄 API Endpoints

### 📌 Get Workers

```
GET /api/workers
```

### 📌 Get Availability

```
GET /api/availability/:workerId/:date
```

### 📌 Book Slot

```
POST /api/bookings/book
```

Request Body:

```json
{
  "userId": "USER_ID",
  "workerId": "WORKER_ID",
  "date": "2026-04-25",
  "startTime": "10:00"
}
```

---

## 🔐 Core Logic (Double Booking Prevention)

The system uses **atomic database updates**:

```js
Availability.updateOne(
  {
    workerId,
    date,
    "slots.startTime": startTime,
    "slots.isBooked": false
  },
  {
    $set: { "slots.$.isBooked": true }
  }
);
```

✅ Ensures:

* Only one request succeeds
* Others fail safely

---

## ⚠️ Edge Cases Handled

* ❌ Double booking attempts
* ⚡ Worker unavailable
* 🔁 Duplicate requests
* 🐌 Slow API handling

---

## 🧪 Testing

Use Postman or frontend UI:

* Send **two parallel booking requests**
* Expected:

  * One succeeds ✅
  * One fails ❌

---

## 🚀 Future Improvements

* 🔐 Authentication (JWT)
* 📍 Location-based worker matching
* ⚡ Redis locking (distributed systems)
* 🔄 Real-time updates (Socket.io)
* ☁️ Deployment (Vercel + Render)
* 🐳 Docker support

---

## 👨‍💻 Author

**Md Faiz**
📧 [mdfaiz589@gmail.com](mailto:mdfaiz589@gmail.com)

---

## ⭐ Show Your Support

If you like this project:

* ⭐ Star the repo
* 🍴 Fork it
* 🛠️ Contribute

---
