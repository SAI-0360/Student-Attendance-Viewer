# Student Attendance Viewer

A React app built with Vite that fetches user data and displays student attendance records with filtering and status indicators.

## Features

- Fetches 10 users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) on mount
- Assigns each student a random attendance percentage (0–99%)
- Color-coded status — **green** for ≥75%, **red** for <75%
- Filter students by **All / Present / Absent**
- Toggle to show only students with **<75% attendance**
- Hover effect on student rows
- Handles **loading** and **empty** states

## Tech Stack

- [React](https://react.dev/) with Vite
- Vanilla CSS

## Project Structure

```
src/
├── App.jsx              
├── App.css              
├── index.css           
├── main.jsx            
└── components/
    ├── FilterBar.jsx   
    ├── StudentList.jsx  
    └── StudentRow.jsx   
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API

Data is fetched from:
```
https://jsonplaceholder.typicode.com/users
```

Each user is mapped to a student object:
```js
{
  id, name, email,
  attendance: Math.floor(Math.random() * 100), // 0–99
  status: Math.random() < 0.5 ? "Present" : "Absent" // random
}
```
Colors (bar, percentage, badge) are determined by `attendance >= 75`, independent of `status`.
