# E-Ticaret Sitesi - Calvin Klein Minimal Tasarım

Modern ve minimal bir e-ticaret web uygulaması. Vue.js 3, Vite, Tailwind CSS ve DummyJSON API kullanılarak geliştirilmiştir.

## 📋 İçindekiler

- [Özellikler](#özellikler)
- [Teknolojiler](#teknolojiler)
- [Kurulum](#kurulum)
- [Proje Yapısı](#proje-yapısı)
- [API Entegrasyonu](#api-entegrasyonu)
- [Store Yönetimi](#store-yönetimi)
- [Admin Paneli](#admin-paneli)
- [Kullanım](#kullanım)

## ✨ Özellikler

### Kullanıcı Özellikleri
- 🏠 **Ana Sayfa**: Video hero banner, kategori koleksiyonları, hakkımızda bölümü
- 🛍️ **Ürün Listeleme**: Kategorilere göre ürün filtreleme
- 🔍 **Ürün Detay**: Detaylı ürün bilgisi, görsel galerisi
- 🛒 **Alışveriş Sepeti**: Ürün ekleme/çıkarma, miktar güncelleme, toplam fiyat hesaplama
- ❤️ **Favoriler**: Ürünleri favorilere ekleme/çıkarma
- 🔐 **Kullanıcı Girişi**: Kayıt olma ve giriş yapma
- 🎨 **Dinamik Navbar**: Scroll ile renk değişimi (siyah → beyaz)
- 📱 **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu

### Admin Özellikleri
- 👨‍💼 **Admin Paneli**: Ayrı admin girişi
- ➕ **Ürün Yönetimi**: Ürün ekleme, düzenleme, silme (CRUD)
- 📊 **Ürün Listesi**: Tüm ürünleri görüntüleme ve filtreleme
- 🏷️ **Kategori Yönetimi**: Custom kategoriler oluşturma

### Teknik Özellikler
- ⚡ **Performanslı**: Vite ile hızlı geliştirme ve build
- 💾 **LocalStorage**: Sepet, favoriler ve kullanıcı bilgileri yerel olarak saklanır
- 🔔 **Toast Bildirimleri**: Kullanıcı işlemlerinde anında geri bildirim
- 🎯 **Dinamik Routing**: Vue Router ile sayfa yönetimi
- 🔒 **Route Guards**: Korumalı admin ve kullanıcı rotaları

## 🛠 Teknolojiler

### Frontend Framework ve Kütüphaneler
- **Vue.js 3** - Progressive JavaScript framework (Composition API)
- **Vite** - Next generation frontend tooling
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management for Vue.js

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformations

### HTTP İstekleri
- **Axios** - Promise based HTTP client

### API
- **DummyJSON API** - Fake REST API for testing and prototyping

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın**
```bash
git clone <repository-url>
cd ayssoft-task
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Geliştirme sunucusunu başlatın**
```bash
npm run dev
```

4. **Tarayıcıda açın**
```
http://localhost:5173
```

### Build (Production)

```bash
npm run build
```

Build edilen dosyalar `dist/` klasöründe oluşturulur.

### Preview (Production Build)

```bash
npm run preview
```

## 📁 Proje Yapısı

```
ayssoft-task/
├── src/
│   ├── components/          # Vue bileşenleri
│   │   ├── common/          # Ortak/tekrar kullanılabilir bileşenler
│   │   │   ├── Breadcrumb.vue      # Breadcrumb navigasyonu
│   │   │   ├── CartItem.vue        # Sepet öğesi bileşeni
│   │   │   ├── LoginForm.vue       # Giriş/kayıt formu
│   │   │   └── ProductCard.vue     # Ürün kartı bileşeni
│   │   ├── home/            # Ana sayfa bileşenleri
│   │   │   ├── AboutSection.vue    # Hakkımızda bölümü
│   │   │   ├── CategoryCard.vue    # Kategori kartı
│   │   │   ├── CollectionSection.vue  # Koleksiyon/kategori grid
│   │   │   └── HeroSection.vue     # Hero banner (video)
│   │   ├── layout/          # Layout bileşenleri
│   │   │   ├── Footer.vue          # Site footer
│   │   │   └── Navbar.vue          # Navigasyon çubuğu
│   │   └── ui/              # UI primitives
│   │       ├── LoadSpinner.vue     # Yükleme animasyonu
│   │       └── Toast.vue           # Bildirim bileşeni
│   ├── composables/         # Vue composables
│   │   └── useToast.js            # Toast bildirim sistemi
│   ├── router/              # Vue Router yapılandırması
│   │   └── index.js               # Route tanımları ve guards
│   ├── stores/              # Pinia state management
│   │   ├── admin.js               # Admin yetkilendirme
│   │   ├── auth.js                # Kullanıcı kimlik doğrulama
│   │   ├── cart.js                # Alışveriş sepeti
│   │   ├── favorites.js           # Favoriler
│   │   └── products.js            # Ürün ve kategori yönetimi
│   ├── views/               # Sayfa bileşenleri
│   │   ├── admin/           # Admin sayfaları
│   │   │   ├── AdminDashboard.vue  # Admin kontrol paneli
│   │   │   └── AdminLogin.vue      # Admin giriş sayfası
│   │   ├── Cart.vue               # Sepet sayfası
│   │   ├── CategoryProducts.vue   # Kategori ürünleri sayfası
│   │   ├── Favorites.vue          # Favoriler sayfası
│   │   ├── Home.vue               # Ana sayfa
│   │   ├── Login.vue              # Kullanıcı giriş/kayıt sayfası
│   │   └── ProductDetail.vue      # Ürün detay sayfası
│   ├── App.vue              # Ana uygulama bileşeni
│   ├── main.js              # Uygulama giriş noktası
│   └── style.css            # Global CSS ve Tailwind direktifleri
├── public/                  # Statik dosyalar
├── index.html              # HTML template
├── package.json            # Proje bağımlılıkları
├── vite.config.js          # Vite yapılandırması
├── tailwind.config.js      # Tailwind CSS yapılandırması
└── postcss.config.js       # PostCSS yapılandırması
```

## 🌐 API Entegrasyonu

Proje, [DummyJSON API](https://dummyjson.com) kullanarak ürün verilerini çeker.

### Kullanılan Endpoint'ler

#### Ürünler
```javascript
// Tüm ürünleri getir (194 ürün)
GET https://dummyjson.com/products?limit=0

// Tek bir ürünü getir
GET https://dummyjson.com/products/{id}
```

#### Kategoriler
```javascript
// Tüm kategorileri getir
GET https://dummyjson.com/products/categories

// Kategoriye göre ürünleri getir
GET https://dummyjson.com/products/category/{slug}

// Kategoriye göre ürünleri getir (limit ile)
GET https://dummyjson.com/products/category/{slug}?limit=1
```

### API Kullanım Örneği

```javascript
import axios from 'axios'

// Kategorileri çek
const { data } = await axios.get('https://dummyjson.com/products/categories')

// Kategori ürünlerini çek
const { data: products } = await axios.get(`https://dummyjson.com/products/category/${slug}`)

// Tek ürün detayı
const { data: product } = await axios.get(`https://dummyjson.com/products/${id}`)
```

## 💾 Store Yönetimi

Proje, Pinia kullanarak state management yapar. Her store, LocalStorage ile senkronize çalışır.

### Auth Store (`stores/auth.js`)
- **Amaç**: Kullanıcı kimlik doğrulama ve oturum yönetimi
- **State**: `user`, `isLoggedIn`
- **Actions**: `login()`, `register()`, `logout()`, `checkAuth()`
- **LocalStorage Key**: `user`

```javascript
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
authStore.login(email, password)
```

### Cart Store (`stores/cart.js`)
- **Amaç**: Alışveriş sepeti yönetimi
- **State**: `items` (sepetteki ürünler)
- **Actions**: `addToCart()`, `removeFromCart()`, `increaseQuantity()`, `decreaseQuantity()`
- **Computed**: `cartCount`, `cartTotal`
- **LocalStorage Key**: `cart`

```javascript
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
cartStore.addToCart(product)
```

### Favorites Store (`stores/favorites.js`)
- **Amaç**: Favori ürünler yönetimi
- **State**: `items` (favori ürünler)
- **Actions**: `toggleFavorite()`, `isFavorite()`
- **LocalStorage Key**: `favorites`

```javascript
import { useFavoritesStore } from '@/stores/favorites'

const favoritesStore = useFavoritesStore()
favoritesStore.toggleFavorite(product)
```

### Products Store (`stores/products.js`)
- **Amaç**: Ürün ve kategori yönetimi
- **State**: `products`, `categories`, `loading`
- **Actions**: 
  - `fetchProducts()` - API'den tüm ürünleri çeker
  - `fetchCategories()` - API'den kategorileri çeker
  - `addProduct()` - Custom ürün ekler
  - `updateProduct()` - Ürün günceller
  - `deleteProduct()` - Ürün siler
  - `addCategory()` - Custom kategori ekler
  - `deleteCategory()` - Custom kategori siler
- **LocalStorage Keys**: `customProducts`, `customCategories`

```javascript
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()
await productsStore.fetchProducts()
```

### Admin Store (`stores/admin.js`)
- **Amaç**: Admin yetkilendirme
- **State**: `isAdminLoggedIn`
- **Actions**: `adminLogin()`, `adminLogout()`
- **Default Credentials**: 
  - Username: `admin`
  - Password: `123456`

```javascript
import { useAdminStore } from '@/stores/admin'

const adminStore = useAdminStore()
adminStore.adminLogin('admin', '123456')
```

## 👨‍💼 Admin Paneli

### Erişim
- **URL**: `/admin`
- **Giriş Bilgileri**:
  - Kullanıcı Adı: `admin`
  - Şifre: `123456`

### Özellikler
1. **Ürün Ekleme**
   - Başlık, kategori, fiyat, stok, görsel URL girişi
   - Rating ve indirim yüzdesi belirleme
   - LocalStorage'a custom ürün olarak kaydedilir

2. **Ürün Düzenleme**
   - Mevcut ürün bilgilerini güncelleme
   - Form otomatik doldurulur

3. **Ürün Silme**
   - Onay modalı ile güvenli silme
   - Sadece custom ürünler silinebilir

4. **Ürün Filtreleme**
   - Kategoriye göre ürün listeleme
   - Tüm ürünleri görüntüleme

### Kısıtlamalar
- API'den gelen ürünler düzenlenemez veya silinemez
- Sadece custom (localStorage'da kayıtlı) ürünler üzerinde tam yetki

## 📖 Kullanım

### Kullanıcı Akışı

1. **Ana Sayfa**
   - Hero video banner
   - "Koleksiyonumuzu Keşfedin" butonu ile kategorilere gitme
   - Scroll ile navbar renk değişimi (siyah → beyaz)

2. **Kategoriler**
   - Ana sayfada kategorilere tıklayarak o kategorinin ürünlerine gitme
   - Kategori sayfasında filtreleme:
     - Fiyat aralığı (Min-Max)
     - Sıralama (Fiyat, İsim, Puan)

3. **Ürün Detayı**
   - Ürün kartına tıklayarak detay sayfasına gitme
   - Görsel galerisi (thumbnail seçimi)
   - Sepete ekleme
   - Favorilere ekleme

4. **Sepet**
   - Miktar artırma/azaltma
   - Ürün çıkarma
   - Toplam fiyat görüntüleme
   - Ürün resmine tıklayarak detaya gitme

5. **Favoriler**
   - Tüm favori ürünleri görüntüleme
   - Favoriden çıkarma
   - Ürün detayına gitme

6. **Giriş/Kayıt**
   - Email ve şifre ile kayıt olma
   - Giriş yapma
   - Kullanıcı bilgileri localStorage'da saklanır

### Admin Akışı

1. **Admin Girişi**
   - `/admin` adresine gitme
   - `admin` / `123456` ile giriş

2. **Dashboard**
   - Tüm ürünleri listeleme
   - Kategori filtreleme
   - Yeni ürün ekleme
   - Ürün düzenleme (sadece custom ürünler)
   - Ürün silme (sadece custom ürünler)

### Toast Bildirimleri

Sistem, kullanıcı işlemlerinde toast bildirimleri gösterir:

- ✅ **Success**: Ürün sepete eklendi, favorilere eklendi, giriş başarılı
- ❌ **Error**: Hata mesajları
- ⚠️ **Warning**: Uyarı mesajları
- ℹ️ **Info**: Bilgilendirme mesajları

```javascript
import { useToast } from '@/composables/useToast'

const { success, error, warning, info } = useToast()

success('Sepete eklendi')
error('Bir hata oluştu')
warning('Dikkat!')
info('Bilgi')
```

## 🎨 Tasarım Özellikleri

### Renk Paleti
- **Ana Renk**: Siyah (#000000)
- **İkincil Renk**: Beyaz (#FFFFFF)
- **Gri Tonları**: Tailwind'in gray paleti
- **Vurgu**: Kırmızı (favoriler, indirimler)

### Tipografi
- **Font**: System font stack (sans-serif)
- **Font Weights**: 
  - `font-thin` - 100
  - `font-extralight` - 200
  - `font-light` - 300

### Animasyonlar
- **Navbar**: Smooth scroll ile renk geçişi
- **Ürün Kartları**: Hover efektleri, scale transform
- **Modal**: Fade in/out
- **Toast**: Slide in from right

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Route Guards

### Kullanıcı Korumalı Rotalar
```javascript
{
  path: '/cart',
  meta: { requiresAuth: true }
}
```

Kullanıcı giriş yapmadıysa `/login` sayfasına yönlendirilir.

### Admin Korumalı Rotalar
```javascript
{
  path: '/admin/dashboard',
  meta: { requiresAdminAuth: true }
}
```

Admin giriş yapmadıysa `/admin` sayfasına yönlendirilir.

## 📝 LocalStorage Yapısı

### `cart` - Alışveriş Sepeti
```json
[
  {
    "id": 1,
    "title": "iPhone 9",
    "price": 549,
    "quantity": 2,
    "thumbnail": "...",
    ...
  }
]
```

### `favorites` - Favoriler
```json
[
  {
    "id": 1,
    "title": "iPhone 9",
    "price": 549,
    ...
  }
]
```

### `user` - Kullanıcı Bilgileri
```json
{
  "id": "unique-id",
  "email": "user@example.com",
  "name": "User Name",
  "password": "hashed-password"
}
```

### `customProducts` - Custom Ürünler
```json
[
  {
    "id": 1001,
    "title": "Custom Product",
    "category": "electronics",
    "price": 299,
    "isCustom": true,
    ...
  }
]
```

### `customCategories` - Custom Kategoriler
```json
[
  {
    "name": "My Category",
    "slug": "my-category",
    "isCustom": true
  }
]
```

## 🐛 Hata Ayıklama

### Yaygın Sorunlar

1. **API İstekleri Başarısız**
   - İnternet bağlantısını kontrol edin
   - DummyJSON API'nin erişilebilir olduğundan emin olun
   - Console'da hata mesajlarını kontrol edin

2. **LocalStorage Verileri Kayboldu**
   - Tarayıcı önbelleğini temizlemeyin
   - Gizli mod kullanmayın (veriler kalıcı olmaz)

3. **Ürünler Görünmüyor**
   - `fetchProducts()` fonksiyonunun çağrıldığından emin olun
   - Network sekmesinde API isteklerini kontrol edin

4. **Admin Paneline Erişilemiyor**
   - Doğru credentials kullandığınızdan emin olun
   - `admin` / `123456`

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'feat: Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👤 İletişim

Proje Sahibi: Berkay Sarı

---

**Not**: Bu proje, eğitim ve portfolio amaçlı geliştirilmiştir. Production ortamında kullanmadan önce güvenlik ve performans testleri yapılmalıdır.
