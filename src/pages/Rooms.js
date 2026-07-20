import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllRooms } from '../services/roomService';
import { logout, getRole } from '../services/authService';

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const role = getRole();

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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleBook = (roomId) => {
    navigate(`/booking/${roomId}`);
  };

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h2 style={styles.navTitle}>🏨 HotelApp</h2>
        <div>
          {role === 'ADMIN' && (
            <button style={styles.adminBtn} onClick={() => navigate('/admin')}>
              Admin Panel
            </button>
          )}
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Αποσύνδεση
          </button>
        </div>
      </nav>

      <div style={styles.content}>
        <h2 style={styles.title}>Διαθέσιμα Δωμάτια</h2>
        {error && <p style={styles.error}>{error}</p>}
        <div style={styles.grid}>
          {rooms.map((room) => (
            <div key={room.id} style={styles.card}>
              <h3 style={styles.roomNumber}>Δωμάτιο {room.roomNumber}</h3>
              <p style={styles.roomType}>Τύπος: {room.type}</p>
              <p style={styles.roomPrice}>💰 {room.pricePerNight}€ / βράδυ</p>
              <p style={room.available ? styles.available : styles.unavailable}>
                {room.available ? '✅ Διαθέσιμο' : '❌ Μη Διαθέσιμο'}
              </p>
              {room.available && (
                <button style={styles.bookBtn} onClick={() => handleBook(room.id)}>
                  Κράτηση
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f0f2f5' },
  nav: { backgroundColor: '#1a1a2e', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  navTitle: { color: 'white', margin: 0 },
  logoutBtn: { padding: '0.5rem 1rem', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  adminBtn: { padding: '0.5rem 1rem', backgroundColor: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '0.5rem' },
  content: { padding: '2rem' },
  title: { color: '#1a1a2e', marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' },
  card: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  roomNumber: { color: '#1a1a2e', marginBottom: '0.5rem' },
  roomType: { color: '#666', marginBottom: '0.5rem' },
  roomPrice: { color: '#2ecc71', fontWeight: 'bold', marginBottom: '0.5rem' },
  available: { color: 'green', marginBottom: '1rem' },
  unavailable: { color: 'red', marginBottom: '1rem' },
  bookBtn: { width: '100%', padding: '0.5rem', backgroundColor: '#1a1a2e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red' }
};

export default Rooms;