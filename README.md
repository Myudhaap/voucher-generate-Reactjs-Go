# ✈️ Voucher Generate App (ReactJS + Go)

A simple web application to **check flight voucher availability** and **generate vouchers** based on flight and crew data.

---

## 🚀 Features

### 🔹 Step 1 — Check Flight
- Input **Flight Number** (free text)
- Input **Flight Date** (`yyyy-MM-dd`)
- Validation for required fields
- Call API to check whether voucher already exists
- Show notification if voucher already exists
- Continue to next step if not

### 🔹 Step 2 — Generate Voucher
- Input **Crew Name**
- Input **Crew ID**
- Auto-filled **Flight Number & Date** (readonly)
- Select **Aircraft Type** (searchable dropdown)
- Generate voucher seats
- Display seats as modern UI (chips/cards)

### 🔹 Additional UX
- 🔙 Back button (keep data)
- 🔄 Reset button (clear all data)
- ✅ Form validation & disabled button state
- 🔔 Snackbar notifications

---

## 🧱 Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Material UI (MUI)
- MUI Date Picker (Dayjs)
- Axios

### Backend
- Golang
- REST API

---

## ⚙️ Installation & Running

### 🔹 1. Clone Repository
```
git clone https://github.com/Myudhaap/voucher-generate-Reactjs-Go.git
cd voucher-generate-Reactjs-Go
```

### 🔹 2. Setup & Running Frontend
```
cd frontend
npm install
npm run dev
```

Frontend will run on:
http://localhost:5173

---

### 🔹 3. Setup & Running Backend (Go)
```
cd backend
go mod tidy
go run main.go
```

Backend will run on:
http://localhost:8080

---

## 🔗 API Endpoint
https://documenter.getpostman.com/view/38733465/2sBY4QreKq

## 👨‍💻 Author

Developed by **Myudhaap**
