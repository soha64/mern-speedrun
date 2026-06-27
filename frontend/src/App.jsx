import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    // Leave this local for a brief second; we change this right after deploying backend
    axios.get('http://localhost:5000/api/message')
      .then(res => setMessage(res.data.message))
      .catch(err => setMessage('Error connecting to backend'));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>MERN Speedrun Live</h1>
      <p>Backend Status: <strong>{message}</strong></p>
    </div>
  );
}

export default App;