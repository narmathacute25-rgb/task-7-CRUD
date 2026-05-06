import React from 'react';

const StudentTable = ({ students, editRow, deleteStudent }) => (
  <table className="table table-striped table-bordered shadow-sm">
    <thead className="table-dark">
      <tr>
        <th>Name</th>
        <th>Grade</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {students && students.length > 0 ? (
        students.map((s) => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.grade}</td>
            <td>
              <button onClick={() => editRow(s)} className="btn btn-sm btn-info me-2">Edit</button>
              <button onClick={() => deleteStudent(s.id)} className="btn btn-sm btn-danger">Delete</button>
            </td>
          </tr>
        ))
      ) : (
        <tr><td colSpan={3} className="text-center">No Records Found</td></tr>
      )}
    </tbody>
  </table>
);

export default StudentTable;