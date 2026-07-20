import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function Booking() {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRoom();
  }, []);

  const fetchRoom = async () => {
    try {
      const response = await api.get(`/rooms/${roomId}`);
      setRoom(response.data);
    } catch (err) {
      setError('Σφάλμα φόρτωσης δωματίου');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const email = localStorage.getItem('email');
      const userResponse = await api.get(`/users/email/${email}`);
      const userId = userResponse.data.id;

      await api.post('/bookings', {
        user: { id: userId },
        room: { id: roomId },
        checkInDate,
        checkOutDate
      });
      setSuccess('Η κράτηση ολοκληρώθηκε επιτυχώς!');
      setTimeout(() => navigate('/rooms'), 2000);
    } catch (err) {
      setError('Σφάλμα κράτησης. Δοκίμασε ξανά.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏨 Κράτηση Δωματίου</h2>
        {room && (
          <div style={styles.roomInfo}>
            <p>Δωμάτιο: <strong>{room.roomNumber}</strong></p>
            <p>Τύπος: <strong>{room.type}</strong></p>
            <p>Τιμή: <strong>{room.pricePerNight}€/βράδυ</strong></p>
          </div>
        )}
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label>Check-in</label>
            <input
              style={styles.input}
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              required
            />
          </div>
          <div style={styles.field}>
            <label>Check-out</label>
            <input
              style={styles.input}
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              required
            />
          </div>
          <button style={styles.button} type="submit">
            Επιβεβαίωση Κράτησης
          </button>
          <button style={styles.cancelBtn} type="button" onClick={() => navigate('/rooms')}>
            Ακύρωση
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' },
  card: { backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', width: '400px' },
  title: { textAlign: 'center', color: '#1a1a2e', marginBottom: '1.5rem' },
  roomInfo: { backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem' },
  field: { marginBottom: '1rem' },
  input: { width: '100%', padding: '0.5rem', marginTop: '0.3rem', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' },
  button: { width: '100%', padding: '0.75rem', backgroundColor: '#1a1a2e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', marginBottom: '0.5rem' },
  cancelBtn: { width: '100%', padding: '0.75rem', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' },
  error: { color: 'red', textAlign: 'center' },
  success: { color: 'green', textAlign: 'center' }
};

export default Booking;