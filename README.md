# 🎓 Student Attendance Viewer

A React (Vite) application to **track, filter, and visualize student attendance** with dynamic UI and API integration.

---

## 🚀 Features

- 📡 Fetch student data from API
- 📊 Display stats (Total, Present, Absent, Low %)
- 🔍 Filter by:
  - All
  - Present
  - Absent
- ⚠️ Toggle low attendance (<75%)
- 📈 Visual progress bar for attendance
- ⏳ Loading state handling
- ❌ Error handling

---

## 🧠 Concepts Used

- React Functional Components
- `useState` (State Management)
- `useEffect` (API calls)
- Conditional Rendering
- List Rendering (`map`)
- Derived State (filtering logic)
- Props & Component Communication
- Dynamic classNames
- Inline styling

---

## 📂 Folder Structure
```
ATTENDANCE/
│
├── node_modules/
├── public/
│
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── FilterBar.jsx
│ │ ├── StudentList.jsx
│ │ └── StudentRow.jsx
│ │
│ ├── App.css
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
│
├── index.html
└── README.md
```

---

## 📡 API Used

https://jsonplaceholder.typicode.com/users

---
## 🎨 UI Highlights

- Active filter buttons
- Toggle button for low attendance
- Color coding:
  - 🟢 Present
  - 🔴 Absent
- Animated attendance progress bar
- Avatar using first letter of name

---

## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
```
### 3. Run development server
```bash
npm run dev
```
### 4. Open in browser
```
http://localhost:5173
```
---
## 🧠 Key Concepts

- useState & useEffect  
- API fetching (async/await)  
- Conditional & list rendering  
- Derived state (filtering)  
- Props & component communication  
- Dynamic styling based on state  

---

## 🎯 Learning Goals

- Understand React state flow  
- Handle async data in UI  
- Build reusable components  
- Apply filtering logic  
- Connect logic → UI  

---

## ✨ Future Improvements

- 🔐 Add authentication (login/signup)  
- 💾 Persist data using localStorage or backend  
- 🔎 Add search functionality for students  
- 📊 Add charts/graphs for attendance insights  
- 🌐 Connect to a real backend API  
- 🎨 Improve UI/UX with animations and transitions  
- 📱 Make fully responsive for mobile devices  
- 🧾 Add student detail view (modal/page)  
- 🏷️ Add sorting (by name, attendance, status)  
- 🔔 Add notifications for low attendance  
