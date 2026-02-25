import StudentRow from "./StudentRow";

export default function StudentList({ students, loading }) {
    if (loading) return <p className="info">Loading students…</p>;
    if (students.length === 0) return <p className="info">No students match this filter.</p>;

    return (
        <div className="student-list">
            <p className="count">{students.length} student{students.length !== 1 ? "s" : ""}</p>
            {students.map((student) => (
                <StudentRow key={student.id} student={student} />
            ))}
        </div>
    );
}
