import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(''); // 'admin' veya 'doktor' veya 'hasta'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [doktorlar, setDoktorlar] = useState([]);
  const [hastalar, setHastalar] = useState([]);

  // Backend'den doktorları çekme (Gerçek MHRS Mantığı)
  useEffect(() => {
    if (isLoggedIn) {
      axios.get('http://localhost:8000/doktorlar')
        .then(res => setDoktorlar(res.data))
        .catch(err => console.log("Doktorlar yüklenemedi:", err));
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    // Burada backend login rotasına istek atılabilir
    if (username === 'admin' && password === '123') {
      setRole('admin');
      setIsLoggedIn(true);
    } else if (username === 'doktor' && password === '123') {
      setRole('doktor');
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="App">
      {!isLoggedIn ? (
        <div className="login-container">
          <h2>MHRS Sistem Girişi</h2>
          <form onSubmit={handleLogin}>
            <input type="text" placeholder="Kullanıcı Adı" onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="Şifre" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Giriş Yap</button>
          </form>
        </div>
      ) : (
        <div className="dashboard">
          <header>
            <h1>MHRS Yönetim Paneli</h1>
            <button onClick={() => setIsLoggedIn(false)}>Çıkış Yap</button>
          </header>

          <main>
            {role === 'admin' && <AdminPaneli doktorlar={doktorlar} />}
            
            {/* AZ ÖNCEKİ HATA BURADA DÜZELTİLDİ: DoktorPaneli */}
            {role === 'doktor' && <DoktorPaneli />}
          </main>
        </div>
      )}
    </div>
  );
}

// --- ALT BİLEŞENLER ---

function AdminPaneli({ doktorlar }) {
  return (
    <div className="admin-section">
      <h3>Admin Kontrol Merkezi</h3>
      <div className="list">
        <h4>Kayıtlı Doktorlar</h4>
        <ul>
          {doktorlar.map((dr, index) => (
            <li key={index}>{dr.isim} - {dr.uzmanlik}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DoktorPaneli() {
  return (
    <div className="doctor-section">
      <h3>Doktor Çalışma Alanı</h3>
      <p>Bugünkü randevularınız ve hasta listeniz burada listelenecektir.</p>
      {/* Buraya backend'den gelen randevu listesi map edilecek */}
    </div>
  );
}

export default App;