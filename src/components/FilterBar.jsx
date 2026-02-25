export default function FilterBar({ filterType, setFilterType, showLowAttendance, setShowLowAttendance }) {
    return (
        <div className="filter-bar">
            <div className="filter-buttons">
                {["All", "Present", "Absent"].map((f) => (
                    <button
                        key={f}
                        className={`filter-btn ${filterType === f ? "active" : ""}`}
                        onClick={() => setFilterType(f)}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <button
                className={`toggle-btn ${showLowAttendance ? "toggled" : ""}`}
                onClick={() => setShowLowAttendance((prev) => !prev)}
            >
                {showLowAttendance ? "✕ Show All" : "⚠️ Show <75%"}
            </button>
        </div>
    );
}
