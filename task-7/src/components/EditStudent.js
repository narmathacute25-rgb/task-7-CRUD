   import React, { useState, useEffect } from 'react';

const EditStudent = ({ currentStudent, updateStudent, setEditing }) => {
  const [student, setStudent] = useState(currentStudent);

  useEffect(() => {
    setStudent(currentStudent);
  }, [currentStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateStudent(student.id, student);
  };

  return (
    <div className="card p-3 shadow-sm border-primary">
      <h5>Edit Student Details</h5>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          className="form-control mb-2" 
          value={student.name} 
          onChange={(e) => setStudent({...student, name: e.target.value})} 
        />
        <input 
          type="text" 
          className="form-control mb-2" 
          value={student.grade} 
          onChange={(e) => setStudent({...student, grade: e.target.value})} 
        />
        <button className="btn btn-primary w-100 mb-2 shadow">Update</button>
        <button onClick={() => setEditing(false)} className="btn btn-secondary w-100 shadow">Cancel</button>
      </form>
    </div>
  );
};

export default EditStudent;