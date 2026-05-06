  import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar } from 'react-bootstrap';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import EditStudent from './components/EditStudent';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Arun", grade: "A" }
  ]);
  const [editing, setEditing] = useState(false);
  const [currentStudent, setCurrentStudent] = useState({ id: null, name: '', grade: '' });

  const addStudent = (student) => {
    student.id = students.length + 1;
    setStudents([...students, student]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const editRow = (student) => {
    setEditing(true);
    setCurrentStudent(student);
  };

  const updateStudent = (id, updatedStudent) => {
    setEditing(false);
    setStudents(students.map((s) => (s.id === id ? updatedStudent : s)));
  };

  return (
    <div>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#">Student Dashboard (CRUD)</Navbar.Brand>
        </Container>
      </Navbar>
      <Container>
        <div className="row">
          <div className="col-md-4">
            {editing ? (
              <EditStudent setEditing={setEditing} currentStudent={currentStudent} updateStudent={updateStudent} />
            ) : (
              <StudentForm addStudent={addStudent} />
            )}
          </div>
          <div className="col-md-8">
            <h3>Student List</h3>
            <StudentTable students={students} editRow={editRow} deleteStudent={deleteStudent} />
          </div>
        </div>
      </Container>
    </div>
  );
}

export default App;