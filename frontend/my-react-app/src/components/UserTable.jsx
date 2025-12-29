import React from "react";
import UserRow from "./UserRow";
// import UserRow from "./UserRow";

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Contact</th>
          <th>Address</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users?.map((user, i) => (
          <tr>
            <td>{i + 1}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.contact}</td>
            <td>{user.address}</td>
            <td>
              <button onClick={() => onEdit(user)}>Edit</button>
              <button
                onClick={() => onDelete(user.id)}
                style={{ marginLeft: 5 }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
