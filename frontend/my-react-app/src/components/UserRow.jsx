import React from "react";

const UserRow = ({ user, index, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{user.newItem.name}</td>
      <td>{user.newItem.email}</td>
      <td>{user.newItem.contact}</td>
      <td>{user.newItem.address}</td>
      <td>
        <button onClick={() => onEdit(user)}>Edit</button>
        <button onClick={() => onDelete(user.id)} style={{ marginLeft: 5 }}>
          Delete
        </button>
      </td>
    </tr>
  );
};

export default UserRow;
