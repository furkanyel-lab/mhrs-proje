# 🚀 MHRS Projesi - Ubuntu Sunucusu Kurulum Rehberi

Projenizi Ubuntu sunucusuna taşımak ve yayına almak (deploy) için aşağıdaki adımları sırasıyla uygulamanız yeterlidir. Projeniz **Docker** ile ayağa kalkacağı için kurulum son derece basittir.

---

## Adım 1: Proje Dosyalarını Sunucuya Aktarma

Öncelikle şu an bilgisayarınızda bulunan `mhrs-proje` klasörünü (içindeki tüm dosyalarla birlikte, `node_modules` klasörleri hariç olacak şekilde) Ubuntu sunucunuza aktarmanız gerekiyor:

### Seçenek A (Git ile - ÖNERİLEN)
Projenizi GitHub/GitLab'a yükleyin. Sunucuda şu komutla projeyi çekin:
`git clone https://github.com/kullaniciadim/mhrs-proje.git`

### Seçenek B (Dosya Aktarımı)
FileZilla veya WinSCP gibi programlarla SFTP (SSH Port: 22) üzerinden sunucunuza bağlanıp dosyalarınızı doğrudan bir klasöre taşıyabilirsiniz.

> **💡 İpucu:** `node_modules` klasörlerini sunucuya taşımanıza gerek yoktur, çünkü Docker kurulum sırasında bu paketleri sıfırdan sizin için zaten indirecektir.

---

## Adım 2: Sunucuya Bağlanma

Ubuntu sunucunuzun terminaline/konsoluna SSH ile bağlanın:

```bash
ssh kullanici_adi@sunucu_ip_adresi
```
*(Eğer kiraladığınız sunucu şirketinin -örneğin DigitalOcean, AWS vb.- kendi web terminal ekranını kullanıyorsanız adım 3'e geçebilirsiniz.)*

---

## Adım 3: Gerekli Programların (Docker) Kurulumu

Sunucuda projenizin çalışması için `Docker` ve `Docker Compose`'un kurulu olması gerekir. Sunucu terminaline aşağıdaki komutları kopyalayıp enter'a basarak çalıştırın:

1. İşletim sistemini güncelleyin:
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```
2. Docker'ı kurun:
   ```bash
   sudo apt install docker.io docker-compose -y
   ```

---

## Adım 4: Projeyi Çalıştırma

Proje dosyalarınızın bulunduğu klasöre girerek projeyi ayağa kaldıracağız.

1. Proje dizinine gidin (Dosyalarınızı nereye attıysanız/klonladıysanız):
   ```bash
   cd mhrs-proje
   ```

2. **Her şeyi başlatın:** Aşağıdaki komut ile sistemi çalıştırın. `-d` komutu arka planda (terminali kapatsanız bile) çalışmasını sağlar, `--build` ise sistemin güncel haliyle yeniden derlenmesini sağlar.
   ```bash
   sudo docker-compose up --build -d
   ```

> **⏳ Not:** Bu komut ilk defa çalıştırıldığında gerekli paketlerin indirilmesi ve projenizin derlenmesi (build) işlemi 3 ila 5 dakika kadar sürebilir. İkinci çalıştırdığınızda anında açılır.

---

## Adım 5: Test ve Kontrol İşlemleri

İşlem tamamlandığında terminalde tüm servislerin yanında `done` (tamamlandı) mesajlarını göreceksiniz. Artık her şey hazır!

- Web tarayıcınıza sunucunuzun IP adresini (`http://sunucu_ip_adresi`) yazarak çalışan web sitenize ulaşabilirsiniz.
- Konteynerlerin çalışıp çalışmadığını şu komutla kontrol edebilirsiniz:
  ```bash
  sudo docker ps
  ```

### Faydalı Docker Komutları
- Sistemi tamamen durdurmak ve kapatmak isterseniz:
  ```bash
  sudo docker-compose down
  ```
- Terminal üzerinde sistemi canlı izlemek ve yapılan hataları (logları) okumak isterseniz:
  ```bash
  sudo docker-compose logs -f
  ```
