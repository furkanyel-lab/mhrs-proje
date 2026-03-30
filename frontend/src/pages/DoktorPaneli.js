import React, { useState } from 'react';

function DoktorPaneli({ onBack, doktorRandevulari, randevuTamamla }) {
  const doktorAdi = "Dr. Ahmet Yılmaz";

  // 🛠️ ONAY PENCERESİ STATE'LERİ
  const [onayVisible, setOnayVisible] = useState(false);
  const [secilenRandevuId, setSecilenRandevuId] = useState(null);
  const [secilenHastaAd, setSecilenHastaAd] = useState('');

  // Tamamla butonuna basınca onay penceresini açar
  const onaylaSoruSor = (id, hastaAd) => {
    setSecilenRandevuId(id);
    setSecilenHastaAd(hastaAd);
    setOnayVisible(true);
  };

  // Onay penceresinde "Evet" denirse çalışır
  const islemiBitir = () => {
    randevuTamamla(secilenRandevuId);
    setOnayVisible(false);
  };

  return (
    <div className="panel-container" style={{ position: 'relative', animation: 'fadeIn 0.5s' }}>
      
      {/* 🏥 ONAY PENCERESİ (MODAL) - ARTIK YUKARIDA YAZI ÇIKMAYACAK */}
      {onayVisible && (
        <>
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 5000 }} />
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            backgroundColor: 'white', padding: '30px', borderRadius: '20px', textAlign: 'center',
            zIndex: 5500, width: '320px', borderTop: '10px solid #22c55e', boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
            animation: 'popIn 0.3s ease-out'
          }}>
            <div style={{ fontSize: '50px', marginBottom: '10px' }}>🩺</div>
            <h3 style={{ color: '#1e293b', margin: '0 0 10px 0' }}>Muayene Bitti mi?</h3>
            <p style={{ color: '#64748b', fontSize: '14px' }}>
              <strong>{secilenHastaAd}</strong> isimli hastanın işlemini tamamlamak istediğinize emin misiniz?
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
              <button onClick={islemiBitir} style={{ backgroundColor: '#22c55e', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Evet, Tamamla</button>
              <button onClick={() => setOnayVisible(false)} style={{ backgroundColor: '#eee', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Vazgeç</button>
            </div>
          </div>
        </>
      )}

      {/* ÜST KARŞILAMA ALANI */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'left', marginBottom: '20px', borderLeft: '8px solid #22c55e' }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>Hoş Geldiniz, {doktorAdi}</h2>
        <p style={{ color: '#64748b', margin: '5px 0 0 0' }}>Bugün toplam <strong>{doktorRandevulari.length}</strong> randevunuz var.</p>
      </div>

      <h3 style={{ textAlign: 'left', color: '#334155', marginBottom: '15px' }}>📋 Günlük Randevu Listesi</h3>

      <div style={{ display: 'grid', gap: '15px' }}>
        {doktorRandevulari.length === 0 ? (
          <div style={{ padding: '40px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#94a3b8', textAlign: 'center' }}>
            📭 Bekleyen randevu yok.
          </div>
        ) : (
          doktorRandevulari.map((r) => (
            <div key={r.id} style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #f1f5f9' }}>
              <div style={{ textAlign: 'left' }}>
                <span style={{ backgroundColor: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>👤 {r.hasta}</span>
                <div style={{ color: '#475569', fontSize: '14px', marginTop: '8px' }}>📅 {r.tarih} | ⏰ {r.saat}</div>
              </div>
              <button 
                onClick={() => onaylaSoruSor(r.id, r.hasta)}
                style={{ backgroundColor: '#22c55e', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Tamamlandı
              </button>
            </div>
          ))
        )}
      </div>

      <button className="btn-back" onClick={onBack} style={{ backgroundColor: '#64748b', color: 'white', marginTop: '30px', width: '100%', padding: '12px', borderRadius: '10px', border: 'none', fontWeight: 'bold' }}>
        Güvenli Çıkış Yap
      </button>
    </div>
  );
}

export default DoktorPaneli;