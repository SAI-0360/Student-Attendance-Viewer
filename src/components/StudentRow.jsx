export default function StudentRow({ student }) {
    const isPresent = student.status == "Present";
    const isPresentpct = student.attendance >= 75;

    return (
        <div className="student-row">

            <div className="student-info">
                <div className="student-name">{student.name}</div>
                <div className="student-email">{student.email}</div>
                <div className="attendance-bar-wrap">
                    <div
                        className={`attendance-bar ${isPresentpct ? "bar-present" : "bar-absent"}`}
                        style={{ width: `${student.attendance}%` }}
                    />
                </div>
            </div>

            <div className="student-right">
                <div className={`attendance-pct ${isPresentpct ? "pct-present" : "pct-absent"}`}>
                    {student.attendance}%
                </div>
                <span className={`badge ${isPresent ? "badge-present" : "badge-absent"}`}>
                    <span className="badge-dot" />
                    {student.status}
                </span>
            </div>
        </div>
    );
}
