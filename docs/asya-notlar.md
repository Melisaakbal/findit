# Asya - Proje Notlarım

## 1. Firebase bağlantısı
**Dosya:** `src/firebase.js`

Bu dosyada Firebase bağlantısını yaptım. Authentication, Firestore ve Storage servislerini burada tanımladım. Diğer dosyalarda Firebase işlemlerini yaparken buradan dışa aktarılan bağlantıları kullanıyorum.

## 2. Kullanıcı işlemleri
**Dosya:** `src/context/AuthContext.jsx`

Kullanıcı kayıt, giriş ve çıkış işlemlerini bu dosyada topladım.

Firebase'in hazır fonksiyonlarından yararlandım:
- `createUserWithEmailAndPassword`: Kullanıcı kaydı.
- `signInWithEmailAndPassword`: Kullanıcı girişi.
- `signOut`: Oturumu kapatma.
- `onAuthStateChanged`: Kullanıcının giriş durumunu takip etme.

`useAuth()` sayesinde diğer sayfalarda kullanıcının giriş yapıp yapmadığını kontrol edebiliyoruz.

## 3. Fotoğraf yükleme
**Dosya:** `src/services/cloudinary.js`

İlanlara fotoğraf eklemek için Cloudinary kullandım. Fotoğraf yüklenmeden önce dosya türünü ve boyutunu kontrol ediyorum.

Şu an yalnızca JPG ve PNG kabul ediliyor. Dosya boyutu en fazla 2 MB olabiliyor. Yükleme başarılı olunca fotoğrafın bağlantısını alıp diğer işlemlerde kullanıyorum.

Cloudinary bilgilerini `.env.local` dosyasından alıyorum.

## 4. İlan işlemleri
**Dosya:** `src/services/items.js`

İlanların Firestore'a kaydedilmesi ve oradan alınması için bu dosyayı hazırladım.

Dosyada dört temel fonksiyon var:

- `getItems(type)`: Kayıp veya bulunan ilanları getiriyor.
- `getItemById(id)`: Seçilen ilanın bilgilerini getiriyor.
- `getCounts()`: Kayıp ve bulunan ilanların sayılarını hesaplıyor.
- `addItem(data, file)`: Yeni ilanı kaydediyor. Fotoğraf varsa önce Cloudinary'ye yüklüyor.

İlan bilgileri Firestore'daki `items` koleksiyonunda tutuluyor.

## 5. İlan bildirme sayfası
**Dosya:** `src/pages/ReportItem.jsx`

Kullanıcıların kayıp veya bulunan eşya bildirebilmesi için bu formu hazırladım.

Formda ilan türü, başlık, açıklama, kategori, konum, tarih ve iletişim e-postası alanları bulunuyor. Fotoğraf eklemek isteğe bağlı.

Boş bırakılmaması gereken alanları kontrol ediyorum. Kullanıcı giriş yapmamışsa Login sayfasına yönlendiriliyor. Form gönderildiğinde ilan bilgileri `addItem()` fonksiyonuyla kaydediliyor.

## 6. İlan formunun tasarımı
**Dosya:** `src/pages/ReportItem.css`

Report Item sayfasındaki formun görünümünü bu dosyada düzenledim. Form alanları, buton, hata mesajları ve fotoğraf önizleme alanı için stiller ekledim. Mobil ekranlarda da düzgün görünmesi için düzenleme yaptım.

## 7. Fotoğraf önizleme
**Dosya:** `src/components/ImagePreview.jsx`

Kullanıcının seçtiği fotoğrafı yüklemeden önce görebilmesi için bu bileşeni kullandım.

Seçilen dosya için geçici bir URL oluşturuluyor. Fotoğraf değiştiğinde veya bileşen kaldırıldığında eski URL temizleniyor.

**Dosya:** `src/components/ImagePreview.css`

Önizleme fotoğrafının boyutunu ve görünümünü düzenliyor.

## 8. Ortam değişkenleri
**Dosya:** `.env.local`

Firebase ve Cloudinary için gerekli bağlantı bilgilerini burada tutuyorum. Bu dosya GitHub'a gönderilmiyor. Böylece bağlantı bilgilerinin herkese açık olmasını önlüyoruz.

## 9. Firestore güvenlik kuralları

İlanların okunması herkese açık. Ancak ilan eklemek için kullanıcının giriş yapmış olması gerekiyor. Kullanıcı yalnızca kendi ilanını değiştirebiliyor veya silebiliyor.

## 10. Yaptığım testler

Şu ana kadar:
- Kullanıcı kaydı ve giriş işlemlerini denedim.
- Fotoğraf eklemeden ilan oluşturdum.
- Fotoğraf ekleyerek ilan oluşturdum.
- Fotoğraf önizlemesini kontrol ettim.
- İlanların Firestore'a kaydedildiğini kontrol ettim.

## 11. Fotoğraf depolama hakkında

Proje önerisinde Firebase Storage kullanılması planlanmıştı. Fakat uygulamada fotoğraf yükleme işlemini Cloudinary ile yaptım. Yüklenen fotoğrafın bağlantısını Firestore'da saklıyorum.