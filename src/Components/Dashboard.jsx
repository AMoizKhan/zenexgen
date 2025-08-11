// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import jwtDecode from 'jwt-decode';
// import { useNavigate } from 'react-router-dom';

// const Dashboard = () => {
//   const [contacts, setContacts] = useState([]);
//   const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', notes: '' });
//   const [editingId, setEditingId] = useState(null);
//   const [user, setUser] = useState({ name: '', role: '' });
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchContacts();
//     fetchUserFromToken();
//   }, []);

//   const fetchUserFromToken = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/auth/login', { withCredentials: true });  // Dummy call to ensure cookie is sent, but actually decode from cookie if needed. For simplicity, assume login response sets it.
//       // To get user, we can decode token, but since cookie is HttpOnly, we can't access it from JS. So, add a /me route or include in login.
//       // For now, assume we stored user in localStorage during login (adjust login/signup to localStorage.setItem('user', JSON.stringify(user)))
//       const storedUser = JSON.parse(localStorage.getItem('user'));
//       if (storedUser) setUser(storedUser);
//     } catch (err) {}
//   };

//   const fetchContacts = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/contacts', { withCredentials: true });
//       setContacts(res.data);
//     } catch (err) {
//       alert('Failed to fetch contacts');
//     }
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:5000/api/contacts/${editingId}`, form, { withCredentials: true });
//         setEditingId(null);
//       } else {
//         await axios.post('http://localhost:5000/api/contacts', form, { withCredentials: true });
//       }
//       setForm({ name: '', email: '', phone: '', company: '', notes: '' });
//       fetchContacts();
//     } catch (err) {
//       alert('Operation failed');
//     }
//   };

//   const handleEdit = (contact) => {
//     setForm(contact);
//     setEditingId(contact._id);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/contacts/${id}`, { withCredentials: true });
//       fetchContacts();
//     } catch (err) {
//       alert('Delete failed');
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
//       localStorage.removeItem('user');
//       navigate('/login');
//     } catch (err) {
//       alert('Logout failed');
//     }
//   };

//   return (
//     <div>
//       <h2>Dashboard</h2>
//       <p>Welcome, {user.name} ({user.role})</p>
//       <button onClick={handleLogout}>Logout</button>

//       <h3>{editingId ? 'Edit' : 'Add'} Contact</h3>
//       <form onSubmit={handleSubmit}>
//         <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
//         <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
//         <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
//         <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
//         <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
//         <button type="submit">{editingId ? 'Update' : 'Add'}</button>
//       </form>

//       <h3>Contacts</h3>
//       <ul>
//         {contacts.map(contact => (
//           <li key={contact._id}>
//             {contact.name} - {contact.email}
//             <button onClick={() => handleEdit(contact)}>Edit</button>
//             <button onClick={() => handleDelete(contact._id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [contacts, setContacts] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', notes: '' });
    const [editingId, setEditingId] = useState(null);
    const [user, setUser] = useState({ name: '', role: '' });
    const navigate = useNavigate();

    useEffect(() => {
        fetchContacts();
        fetchUserFromToken();
    }, []);

    const fetchUserFromToken = async () => {
        try {
            // Since token is HttpOnly, rely on backend to send user info
            const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
            if (storedUser.name && storedUser.role) {
                setUser(storedUser);
            } else {
                // Optionally, add a /me endpoint to fetch user info
                const res = await axios.get('http://localhost:5000/api/auth/me', { withCredentials: true });
                setUser(res.data.user);
                localStorage.setItem('user', JSON.stringify(res.data.user));
            }
        } catch (err) {
            console.error('Failed to fetch user:', err);
            navigate('/login');
        }
    };

    const fetchContacts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/contacts', { withCredentials: true });
            setContacts(res.data);
        } catch (err) {
            alert('Failed to fetch contacts');
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/contacts/${editingId}`, form, { withCredentials: true });
                setEditingId(null);
            } else {
                await axios.post('http://localhost:5000/api/contacts', form, { withCredentials: true });
            }
            setForm({ name: '', email: '', phone: '', company: '', notes: '' });
            fetchContacts();
        } catch (err) {
            alert('Operation failed');
        }
    };

    const handleEdit = (contact) => {
        setForm(contact);
        setEditingId(contact._id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/contacts/${id}`, { withCredentials: true });
            fetchContacts();
        } catch (err) {
            alert('Delete failed');
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
            localStorage.removeItem('user');
            navigate('/login');
        } catch (err) {
            alert('Logout failed');
        }
    };

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome, {user.name} ({user.role})</p>
            <button onClick={handleLogout}>Logout</button>

            <h3>{editingId ? 'Edit' : 'Add'} Contact</h3>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
                <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
                <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
                <button type="submit">{editingId ? 'Update' : 'Add'}</button>
            </form>

            {/* <h3>Contacts</h3>
      <ul>
        {contacts.map(contact => (
          <li key={contact._id}>
            {contact.name} - {contact.email}
            <button onClick={() => handleEdit(contact)}>Edit</button>
            <button onClick={() => handleDelete(contact._id)}>Delete</button>
          </li>
        ))}
      </ul> */}
            <h3>{user.role === 'admin' ? "All Users’ Contacts" : "Your Contacts"}</h3>
            <ul>
                {contacts.map(contact => (
                    <li key={contact._id} style={{ marginBottom: '10px' }}>
                        <strong>{contact.name}</strong> - {contact.email}
                        {contact.phone && <> | {contact.phone}</>}
                        {contact.company && <> | {contact.company}</>}
                        {user.role === 'admin' && contact.userId && (
                            <> | <em>Owner:</em> {contact.userId.name} ({contact.userId.email})</>
                        )}
                        {contact.notes && (
                            <div style={{ fontStyle: 'italic', color: '#555', marginTop: '3px' }}>
                                Notes: {contact.notes}
                            </div>
                        )}
                        <button onClick={() => handleEdit(contact)}>Edit</button>
                        <button onClick={() => handleDelete(contact._id)}>Delete</button>
                    </li>
                ))}
            </ul>

        </div>
    );
};

export default Dashboard;