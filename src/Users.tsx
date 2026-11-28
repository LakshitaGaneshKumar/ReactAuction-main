import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface User {
  userId: string;
  name: string;
  acctBalance: number;
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({
    userId: '',
    name: '',
    acctBalance: '',
  });

  const fetchUsers = async () => {
    const res = await axios.get(`${import.meta.env.VITE_REACT_APP_API_BASE}/user`);
    console.log("res", res);
    console.log("res.data", res.data);
    console.log("res.data.status", typeof(res.data));
    if (res.status == 200) {
      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else {
        setUsers([]);
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = async () => {
    const newUser = {
      userId: form.userId,
      name: form.name,
      acctBalance: parseFloat(form.acctBalance),
    };

    console.log("newUser", newUser);
    await axios.post(`${import.meta.env.VITE_REACT_APP_API_BASE}/user`, newUser, {
      headers: { 'Content-Type': 'application/json' },
    });

    // Reset form and refresh users
    setForm({ userId: '', name: '', acctBalance: '' });
    fetchUsers();
  };

  return (
    <div className="card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Account directory</p>
          <h1>Users</h1>
        </div>
        <span className="count-badge">{users.length} {users.length === 1 ? 'user' : 'users'}</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Account Balance</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={3} className="empty-state">No users found</td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.userId}>
                  <td><span className="id-chip">{user.userId}</span></td>
                  <td>{user.name}</td>
                  <td className="currency">${Number(user.acctBalance).toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <section className="form-section">
        <div className="section-heading">
          <h2>Create User</h2>
          <p>Add a bidder to the account directory.</p>
        </div>
        <div className="form-grid">
          <label>
            <span>User ID</span>
            <input name="userId" placeholder="e.g. 111" value={form.userId} onChange={handleChange} />
          </label>
          <label>
            <span>Name</span>
            <input name="name" placeholder="e.g. Bob Barker" value={form.name} onChange={handleChange} />
          </label>
          <label>
            <span>Starting balance</span>
            <input name="acctBalance" placeholder="0.00" type="number" value={form.acctBalance} onChange={handleChange} />
          </label>
          <button className="primary-button" onClick={handleCreate}>Create user</button>
        </div>
      </section>
    </div>
  );
};

export default Users;
