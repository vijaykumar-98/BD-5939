import React, { useEffect, useState } from "react";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";

const API_URL = "http://localhost:3001/api/users/";

const Crud1 = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  // GET ALL
  const fetchUsers = async () => {
    const res = await fetch(API_URL);
const result = await res.json();
console.log(result)
// adjust according to backend response
setUsers(Array.isArray(result) ? result : result.users || []);

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // POST
  const addUser = async (user) => {
    const res = await fetch("http://localhost:3001/api/users/addUser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const newUser = await res.json();
    setUsers([newUser, ...users]);
  };

  // PATCH
  const updateUser = async (user) => {
    const res = await fetch(`http://localhost:3001/api/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const updated = await res.json();
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
    setEditUser(null);
    fetchUsers();

  };

  // DELETE
  const deleteUser = async (id) => {
    await fetch(`http://localhost:3001/api/users/delete/${id}`, { method: "DELETE" });
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: "center" }}>
        CRUD (Create, Read, Update, Delete) Without Refresh/Reload
      </h2>

      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        editUser={editUser}
      />

      <UserTable
        users={users}
        onEdit={setEditUser}
        onDelete={deleteUser}
      />
    </div>
  );
};

export default Crud1;
