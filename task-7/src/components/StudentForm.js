import React, { useState } from 'react';

const StudentForm = ({ addStudent }) => {
  const [student, setStudent] = useState({ name: '', grade: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.grade) return;
    addStudent(student);
    setStudent({ name: '', grade: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light">
      <h5>Add New Student</h5>
      <input type="text" placeholder="Name" className="form-control mb-2" 
             value={student.name} onChange={(e) => setStudent({...student, name: e.target.value})} />
      <input type="text" placeholder="Grade" className="form-control mb-2" 
             value={student.grade} onChange={(e) => setStudent({...student, grade: e.target.value})} />
      <button className="btn btn-success w-100">Add Student</button>
    </form>
  );
};

export default StudentForm;