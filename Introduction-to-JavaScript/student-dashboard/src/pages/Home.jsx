import { useMemo, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

const initialStudents = [
  { id: 1, name: "Rahul Sharma", rollNo: "101", branch: "Computer Science" },
  { id: 2, name: "Priya Verma", rollNo: "102", branch: "Information Technology" },
  { id: 3, name: "Aman Singh", rollNo: "103", branch: "Mechanical" }
];

function Home() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");

  function addStudent(newStudent) {
    const duplicateRollNo = students.some(
      (student) => student.rollNo.toLowerCase() === newStudent.rollNo.toLowerCase()
    );

    if (duplicateRollNo) {
      window.alert("This roll number already exists. Please enter a unique roll number.");
      return;
    }

    setStudents((previousStudents) => [...previousStudents, newStudent]);
  }

  function deleteStudent(id) {
    const shouldDelete = window.confirm("Are you sure you want to delete this student?");
    if (!shouldDelete) return;

    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  }

  const filteredStudents = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return students.filter((student) =>
      student.name.toLowerCase().includes(searchText) ||
      student.rollNo.toLowerCase().includes(searchText) ||
      student.branch.toLowerCase().includes(searchText)
    );
  }, [students, search]);

  const totalBranches = new Set(students.map((student) => student.branch)).size;

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow hero-eyebrow">ADMINISTRATION / OVERVIEW</p>
          <h1>Student Dashboard</h1>
          <p className="hero-subtitle">Manage student records from one simple place.</p>
        </div>
        <div className="hero-mark">🎓</div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total students</span>
          <strong>{students.length}</strong>
          <span className="stat-note">Registered records</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total branches</span>
          <strong>{totalBranches}</strong>
          <span className="stat-note">Unique departments</span>
        </div>
      </section>

      <StudentForm onAddStudent={addStudent} />

      <section className="search-section">
        <label className="search-label" htmlFor="student-search">Find a student</label>
        <input
          id="student-search"
          type="search"
          placeholder="Search by name, roll number or branch..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      <StudentList students={filteredStudents} onDelete={deleteStudent} />
    </main>
  );
}

export default Home;
