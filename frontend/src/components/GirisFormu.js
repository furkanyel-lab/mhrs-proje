import React from 'react';

function GirisFormu({ rol, onLoginSuccess, onBack }) {
  return (
    <div className="panel-container">
      <h2>{rol === 'hasta' ? 'Hasta Girişi' : 'Doktor Girişi'}</h2>
      
      <div className="login-form">
        <input type="text" placeholder="Kullanıcı Adı" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
        <input type="password" placeholder="Şifre" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
        
        <button className="btn-secondary" onClick={onLoginSuccess} style={{ backgroundColor: '#22c55e', color: 'white' }}>
          Giriş Yap
        </button>
        
        {/* 🔴 KIRMIZI GERİ DÖN BUTONU */}
        <button className="btn-back" onClick={onBack}>
          Geri Dön
        </button>
      </div>
    </div>
  );
}

export default GirisFormu;