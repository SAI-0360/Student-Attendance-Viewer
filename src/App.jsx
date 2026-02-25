import { useState, useEffect } from "react";
import FilterBar from "./components/FilterBar";
import StudentList from "./components/StudentList";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [filterType, setFilterType] = useState("All");
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((user) => {
          const attendance = Math.floor(Math.random() * 100);
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            attendance,
            status: Math.random() < 0.5 ? "Present" : "Absent",
          };
        });
        setStudents(mapped);
        setLoading(false);
      });
  }, []);

  const filteredStudents = students.filter((s) => {
    const matchesFilter = filterType === "All" || s.status === filterType;
    const matchesLow = !showLowAttendance || s.attendance < 75;
    return matchesFilter && matchesLow;
  });

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-icon">🎓</span>
        <div>
          <h1>Student Attendance Viewer</h1>
          <p className="subtitle">Track and manage student attendance at a glance</p>
        </div>
      </header>

      <main className="app-main">
        {/* Stats summary */}
        {!loading && (
          <div className="stats-bar">
            <div className="stat"><span className="stat-value">{students.length}</span><span className="stat-label">Total</span></div>
            <div className="stat"><span className="stat-value present">{students.filter((s) => s.status === "Present").length}</span><span className="stat-label">Present</span></div>
            <div className="stat"><span className="stat-value absent">{students.filter((s) => s.status === "Absent").length}</span><span className="stat-label">Absent</span></div>
            <div className="stat"><span className="stat-value low">{students.filter((s) => s.attendance < 75).length}</span><span className="stat-label">Low %</span></div>
          </div>
        )}

        {/* Filter buttons + toggle */}
        <FilterBar
          filterType={filterType}
          setFilterType={setFilterType}
          showLowAttendance={showLowAttendance}
          setShowLowAttendance={setShowLowAttendance}
        />

        {/* Student list */}
        <StudentList
          students={filteredStudents}
          loading={loading}
        />
      </main>
    </div>
  );
}
