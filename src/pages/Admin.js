import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllRooms, createRoom, deleteRoom } from '../services/roomService';
import { logout } from '../services/authService';

function Admin() {
  const [rooms, setRooms] = useState([]);
  const [roomNumber, setRoomNumber] = useState('');
  const [type, setType] = useState('SINGLE');
  const [pricePerNight, setPricePerNight] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await getAllRooms();
      setRooms(data);
    } catch (err) {
      setError('Σφάλμα φόρτωσης δωματίων');
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      await createRoom({ roomNumber, type, pricePerNight: parseFloat(pricePerNight), available: true });
      setSuccess('Το δωμάτιο δημιουργήθηκε!');
      setRoomNumber('');
      setPricePerNight('');
      fetchRooms();
      setTimeout(() => setSuccess(''), 2000);
    } catch (err) {
      setError('Σφάλμα δημιουργίας δωματίου');
    }
  };

  const handleDeleteRoom = async (id) => {
    try {
      await deleteRoom(id);
      fetchRooms();
    } catch (err) {
      setError('Σφάλμα διαγραφής δωματίου');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h2 style={styles.navTitle}>🏨 HotelApp - Admin Panel</h2>
        <div>
          <button style={styles.roomsBtn} onClick={() => navigate('/rooms')}>
            Δωμάτια
          </button>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Αποσύνδεση
          </button>
        </div>
      </nav>

      <div style={styles.content}>
        {/* Φόρμα δημιουργίας δωματίου */}
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>Προσθήκη Δωματίου</h3>
          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}
          <form onSubmit={handleCreateRoom}>
            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label>Αριθμός Δωματίου</label>
                <input
                  style={styles.input}
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="π.χ. 101"
                  required
                />
              </div>
              <div style={styles.field}>
                <label>Τύπος</label>
                <select
                  style={styles.input}
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="SINGLE">Single</option>
                  <option value="DOUBLE">Double</option>
                  <option value="SUITE">Suite</option>
                </select>
              </div>
              <div style={styles.field}>
                <label>Τιμή/βράδυ (€)</label>
                <input
                  style={styles.input}
                  type="number"
                  value={pricePerNight}
                  onChange={(e) => setPricePerNight(e.target.value)}
                  placeholder="π.χ. 80"
                  required
                />
              </div>
              <button style={styles.addBtn} type="submit">
                + Προσθήκη
              </button>
            </div>
          </form>
        </div>

        {/* Λίστα δωματίων */}
        <h3 style={styles.listTitle}>Όλα τα Δωμάτια ({rooms.length})</h3>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Αριθμός</th>
              <th style={styles.th}>Τύπος</th>
              <th style={styles.th}>Τιμή</th>
              <th style={styles.th}>Διαθεσιμότητα</th>
              <th style={styles.th}>Ενέργειες</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} style={styles.tableRow}>
                <td style={styles.td}>{room.roomNumber}</td>
                <td style={styles.td}>{room.type}</td>
                <td style={styles.td}>{room.pricePerNight}€</td>
                <td style={styles.td}>
                  {room.available ? '✅ Διαθέσιμο' : '❌ Μη Διαθέσιμο'}
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDeleteRoom(room.id)}
                  >
                    Διαγραφή
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f0f2f5' },
  nav: { backgroundColor: '#1a1a2e', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  navTitle: { color: 'white', margin: 0 },
  logoutBtn: { padding: '0.5rem 1rem', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  roomsBtn: { padding: '0.5rem 1rem', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '0.5rem' },
  content: { padding: '2rem' },
  formCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '2rem' },
  formTitle: { color: '#1a1a2e', marginBottom: '1rem' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', alignItems: 'end' },
  field: { display: 'flex', flexDirection: 'column' },
  input: { padding: '0.5rem', marginTop: '0.3rem', borderRadius: '4px', border: '1px solid #ddd' },
  addBtn: { padding: '0.5rem 1rem', backgroundColor: '#1a1a2e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  listTitle: { color: '#1a1a2e', marginBottom: '1rem' },
  table: { width: '100%', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', borderCollapse: 'collapse' },
  tableHeader: { backgroundColor: '#1a1a2e' },
  th: { padding: '1rem', color: 'white', textAlign: 'left' },
  tableRow: { borderBottom: '1px solid #eee' },
  td: { padding: '1rem', color: '#333' },
  deleteBtn: { padding: '0.3rem 0.7rem', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red' },
  success: { color: 'green' }
};

export default Admin;