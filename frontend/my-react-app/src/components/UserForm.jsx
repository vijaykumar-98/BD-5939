import React, { useEffect, useState } from "react";
import "./UserForm.css";


const UserForm = ({ addUser, updateUser, editUser }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
  });

  useEffect(() => {
    if (editUser) setForm(editUser);
  }, [editUser]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    editUser ? updateUser(form) : addUser(form);
    setForm({ name: "", email: "", contact: "", address: "" });
  };

  return (
  <div className="user-form">
    <h3>{editUser ? "Edit User" : "Add User"}</h3>

    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="contact"
        placeholder="Contact"
        value={form.contact}
        onChange={handleChange}
        required
      />

      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>
    </form>
  </div>
);

};

export default UserForm;
