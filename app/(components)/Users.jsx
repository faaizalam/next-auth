"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

const allPermissions = ["home", "createUsers", "ClientMembers", "Members"];

const UserForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    permissions: [],
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePermissionChange = (perm) => {
    setFormData((prev) => {
      const alreadySelected = prev.permissions.includes(perm);
      return {
        ...prev,
        permissions: alreadySelected
          ? prev.permissions.filter((p) => p !== perm)
          : [...prev.permissions, perm],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/Users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData }),
      });

      const response = await res.json();

      if (!res.ok) {
        setErrorMessage(response.message || "Something went wrong");
      } else {
        alert("✅ User created successfully!");
        router.push("/");
      }
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-1/2 mx-auto bg-gray-100 p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Create New User</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
        <label>Full Name</label>
        <input
          name="name"
          type="text"
          onChange={handleChange}
          required
          value={formData.name}
          className="p-2 border rounded-md bg-white"
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          onChange={handleChange}
          required
          value={formData.email}
          className="p-2 border rounded-md bg-white"
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          onChange={handleChange}
          required
          value={formData.password}
          className="p-2 border rounded-md bg-white"
        />

        <label>Role</label>
        <select
          name="role"
          onChange={handleChange}
          value={formData.role}
          className="p-2 border rounded-md bg-white"
        >
          <option value="user">User</option>
          <option value="lead">Lead</option>
          <option value="admin">Admin</option>
          <option value="superAdmin">Super Admin</option>
        </select>

        <label>Permissions</label>
        <div className="flex flex-wrap gap-3">
          {allPermissions.map((perm) => (
            <label key={perm} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.permissions.includes(perm)}
                onChange={() => handlePermissionChange(perm)}
              />
              {perm}
            </label>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {loading ? "Creating..." : "Create User"}
        </button>
      </form>

      {errorMessage && <p className="text-red-500 mt-4">{errorMessage}</p>}
    </div>
  );
};

export default UserForm;
