from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Frontend (React) ile Backend (Python) konuşabilsin diye bu izin şart:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Örnek Doktor Listesi (En fazla 3 tane gözükecek kuralına uygun)
doktorlar = [
    {"id": 1, "isim": "Dr. Ahmet Yılmaz", "bolum": "Göz"},
    {"id": 2, "isim": "Dr. Ayşe Demir", "bol_um": "Dahiliye"},
    {"id": 3, "isim": "Dr. Mehmet Can", "bolum": "Kardiyoloji"}
]

# Randevuların tutulacağı liste
randevu_havuzu = []

@app.get("/doktorlar")
def listele_doktorlar():
    return doktorlar

@app.post("/randevu-al")
def randevu_al(doktor_id: int, hasta_adi: str):
    yeni_randevu = {"doktor_id": doktor_id, "hasta": hasta_adi}
    randevu_havuzu.append(yeni_randevu)
    return {"mesaj": "Randevu başarıyla alındı!"}

@app.get("/randevular/{dr_id}")
def doktor_randevulari(dr_id: int):
    # Sadece o doktora ait randevuları süzüp gönderir
    return [r for r in randevu_havuzu if r["doktor_id"] == dr_id]