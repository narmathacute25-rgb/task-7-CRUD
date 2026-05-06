  import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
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
    <div className="container mt-4">
      <h2 className="text-center text-primary mb-4">Student CRUD App</h2>
      <div className="row">
        <div className="col-md-4">
          {editing ? (
            <EditStudent setEditing={setEditing} currentStudent={currentStudent} updateStudent={updateStudent} />
          ) : (
            <StudentForm addStudent={addStudent} />
          )}
        </div>
        <div className="col-md-8">
          <StudentTable students={students} editRow={editRow} deleteStudent={deleteStudent} />
        </div>
      </div>
    </div>
  );
}

export default App;
