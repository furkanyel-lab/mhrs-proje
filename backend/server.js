const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// 🛡️ CORS ayarı: Frontend'in (3000 veya 3001 portu) backend ile konuşmasına izin verir
app.use(cors());
app.use(express.json());

// 💾 Veriler şimdilik bu dizide tutulacak (Database ekleyene kadar)
let randevular = [];

// 👤 Giriş Kontrolü API
app.post('/api/login', (req, res) => {
    const { username, password, type } = req.body;
    
    // Hasta Girişi (Senin bilgilerini buraya sabitledik)
    if (type === 'hasta' && username === 'furkan' && password === '1234') {
        return res.json({ success: true, user: 'Furkan' });
    } 
    
    // Doktor Girişi
    if (type === 'doktor') {
        const doktorlar = [
            { user: 'ahmet', pass: '1234', tamAd: 'Dr. Ahmet Yılmaz' },
            { user: 'ayse', pass: '1234', tamAd: 'Dr. Ayşe Demir' }
        ];
        const bulundu = doktorlar.find(d => d.user === username && d.pass === password);
        if (bulundu) return res.json({ success: true, user: bulundu.tamAd });
    }

    res.status(401).json({ success: false, message: "Kullanıcı adı veya şifre hatalı!" });
});

// 🗓️ Tüm Randevuları Getir
app.get('/api/randevular', (req, res) => {
    res.json(randevular);
});

// ➕ Yeni Randevu Ekle (Çakışma Kontrolüyle)
app.post('/api/randevu-al', (req, res) => {
    const yeniRandevu = req.body;
    
    // 🛡️ Aynı tarih ve saatte randevu var mı kontrolü
    const cakisma = randevular.find(r => 
        r.tarih === yeniRandevu.tarih && 
        r.saat === yeniRandevu.saat && 
        r.durum === 'aktif'
    );

    if (cakisma) {
        return res.status(400).json({ success: false, message: "Bu tarih ve saatte zaten randevunuz var!" });
    }

    const eklenecek = { ...yeniRandevu, id: Date.now() };
    randevular.push(eklenecek);
    res.json({ success: true, randevu: eklenecek });
});

// ✅ Randevu Durumunu Güncelle (İptal veya Tamamla)
app.put('/api/randevu-guncelle/:id', (req, res) => {
    const { id } = req.params;
    const { durum } = req.body;
    
    randevular = randevular.map(r => r.id == id ? { ...r, durum } : r);
    res.json({ success: true });
});

// 🚀 Sunucuyu Başlat
app.listen(PORT, () => {
    console.log(`-----------------------------------------`);
    console.log(`✅ Backend ${PORT} portunda başarıyla hazır!`);
    console.log(`-----------------------------------------`);
});