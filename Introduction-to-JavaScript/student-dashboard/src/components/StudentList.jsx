import StudentCard from "./StudentCard";

function StudentList({ students, onDelete }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DIRECTORY</p>
          <h2>Student Records</h2>
        </div>
        <span className="record-count">{students.length} shown</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⌕</div>
          <h3>No students found</h3>
          <p>Try another search or add a new student.</p>
        </div>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;
