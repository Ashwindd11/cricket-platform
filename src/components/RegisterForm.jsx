import { useState } from 'react';

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    battingStyle: 'Right-handed',
    bowlingStyle: 'None',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Thanks ${form.name}, your profile is ready. (Sample only, not saved yet.)`);
  };

  return (
    <div className="card p-4" style={{ maxWidth: 480 }}>
      <h4>Player registration</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full name</label>
          <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Batting style</label>
          <select className="form-select" name="battingStyle" value={form.battingStyle} onChange={handleChange}>
            <option>Right-handed</option>
            <option>Left-handed</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Bowling style</label>
          <select className="form-select" name="bowlingStyle" value={form.bowlingStyle} onChange={handleChange}>
            <option>None</option>
            <option>Off-spin</option>
            <option>Leg-spin</option>
            <option>Left-arm spin</option>
            <option>Fast</option>
            <option>Medium pace</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
      {message && <p className="mt-3 text-success">{message}</p>}
    </div>
  );
}