import React, { useState } from 'react';

function HastaPaneli({ onBack, randevuAl, randevuIptal, alinanRandevular }) {
  const [menuAcik, setMenuAcik] = useState(false);
  const [gorunumuDegistir, setGorunumuDegistir] = useState('randevu_al'); 
  const [seciliDoktor, setSeciliDoktor] = useState('Dr. Ahmet Yılmaz');
  const [tarih, setTarih] = useState('');
  const [saat, setSaat] = useState('09:00');
  const [onayModali, setOnayModali] = useState(false);

  const doktorlar = ['Dr. Ahmet Yılmaz', 'Dr. Ayşe Demir', 'Dr. Mehmet Öz'];
  const saatler = ['09:00', '10:00', '11:00', '14:00', '15:00'];

  const aktifRandevular = alinanRandevular.filter(r => r.durum === 'aktif');
  const gecmisRandevular = alinanRandevular.filter(r => r.durum === 'tamamlandi');

  const onaylaVeAl = () => {
    const basarili = randevuAl(seciliDoktor, tarih, saat);
    if(basarili) {
      setOnayModali(false);
      setGorunumuDegistir('aktifler');
    } else {
      setOnayModali(false);
    }
  };

  return (
    <div className="panel-container" style={{position: 'relative'}}>
      {/* 🛡️ RANDEVU ALINSIN MI? ONAY MODALI */}
      {onayModali && (
        <div className="modal-overlay" style={{zIndex: 1000}}>
          <div className="custom-alert">
            <h3>Randevu Onayı</h3>
            <p>{seciliDoktor} için {tarih} saat {saat} randevusu alınsın mı?</p>
            <div style={{display:'flex', gap:'10px', marginTop:'20px'}}>
              <button className="btn-secondary" onClick={onaylaVeAl}>Evet</button>
              <button className="btn-back" style={{marginTop:0}} onClick={() => setOnayModali(false)}>Hayır</button>
            </div>
          </div>
        </div>
      )}

      {/* 🍔 MENÜ BUTONU */}
      <div style={{textAlign: 'left', marginBottom: '10px'}}>
        <button onClick={() => setMenuAcik(!menuAcik)} style={{background:'none', fontSize:'24px', border:'none', cursor:'pointer'}}>☰</button>
      </div>

      {menuAcik && (
        <div className="card" style={{position: 'absolute', top: '50px', left: '20px', zIndex: 10, width: '220px', background:'white'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: '8px', padding: '5px'}}>
            <button onClick={() => {setGorunumuDegistir('randevu_al'); setMenuAcik(false)}} className="tab-btn">➕ Randevu Al</button>
            <button onClick={() => {setGorunumuDegistir('aktifler'); setMenuAcik(false)}} className="tab-btn">🗓️ Aktif Randevularım</button>
            <button onClick={() => {setGorunumuDegistir('gecmis'); setMenuAcik(false)}} className="tab-btn">📜 Geçmiş Randevularım</button>
            <button onClick={onBack} className="btn-back" style={{fontSize:'14px'}}>❌ Güvenli Çıkış</button>
          </div>
        </div>
      )}

      {/* ➕ RANDEVU ALMA FORMU */}
      {gorunumuDegistir === 'randevu_al' && (
        <>
          <h2>Randevu Al</h2>
          <div className="card" style={{display:'flex', flexDirection:'column', gap:'15px', textAlign:'left'}}>
            <label>Doktor:</label>
            <select value={seciliDoktor} onChange={(e) => setSeciliDoktor(e.target.value)} style={{padding:'10px'}}>{doktorlar.map(d => <option key={d}>{d}</option>)}</select>
            <label>Tarih:</label>
            <input type="date" value={tarih} onChange={(e) => setTarih(e.target.value)} style={{padding:'10px'}} />
            <label>Saat:</label>
            <select value={saat} onChange={(e) => setSaat(e.target.value)} style={{padding:'10px'}}>{saatler.map(s => <option key={s}>{s}</option>)}</select>
            <button className="btn-primary" onClick={() => { if(tarih) setOnayModali(true); else alert("Tarih seç!"); }}>Randevu Al</button>
          </div>
        </>
      )}

      {/* 🗓️ AKTİF RANDEVULAR + İPTAL BUTONU */}
      {gorunumuDegistir === 'aktifler' && (
        <>
          <h2>Aktif Randevularım</h2>
          <div className="card">
            {aktifRandevular.length === 0 ? <p>Kayıt yok.</p> : aktifRandevular.map(r => (
              <div key={r.id} style={{padding:'10px 0', borderBottom:'1px solid #eee', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div style={{textAlign:'left'}}><strong>{r.doktor}</strong><br/>{r.tarih} - {r.saat}</div>
                <button onClick={() => randevuIptal(r.id)} style={{background:'#ef4444', color:'white', border:'none', padding:'5px 10px', borderRadius:'5px', fontSize:'12px'}}>İptal Et</button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 📜 GEÇMİŞ RANDEVULAR */}
      {gorunumuDegistir === 'gecmis' && (
        <>
          <h2>Geçmiş Randevularım</h2>
          <div className="card">
            {gecmisRandevular.length === 0 ? <p>Kayıt yok.</p> : gecmisRandevular.map(r => (
              <div key={r.id} style={{padding:'10px 0', borderBottom:'1px solid #eee', textAlign:'left', opacity: 0.6}}>
                <strong>{r.doktor}</strong> <br/> {r.tarih} - {r.saat} (Tamamlandı)
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default HastaPaneli;