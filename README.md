# Ayssoft Task - Vite + Vue.js Project

Bu proje Vite, Vue.js 3, Tailwind CSS, Vue Router, Pinia ve Axios kullanılarak oluşturulmuştur.

## Teknolojiler

- **Vite** - Hızlı build aracı
- **Vue.js 3** - Progressive JavaScript Framework (Composition API)
- **Tailwind CSS** - Utility-first CSS framework
- **Vue Router 4** - Routing
- **Pinia** - State management
- **Axios** - HTTP client

## Kurulum

```bash
npm install
```

## Geliştirme

```bash
npm run dev
```

Uygulama varsayılan olarak [http://localhost:5173](http://localhost:5173) adresinde çalışacaktır.

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Proje Yapısı

```
src/
├── api/          # Axios instance ve API çağrıları
├── assets/       # Statik dosyalar (görseller, ikonlar)
├── components/   # Vue bileşenleri
├── router/       # Vue Router yapılandırması
├── stores/       # Pinia store'ları
├── views/        # Sayfa bileşenleri
├── App.vue       # Ana uygulama bileşeni
├── main.js       # Uygulama giriş noktası
└── style.css     # Global stiller (Tailwind)
```

## Geliştirme Kuralları

- Composition API ile `<script setup>` syntax kullanın
- Stil için Tailwind utility class'larını kullanın
- Bileşenleri `src/components` klasöründe saklayın
- Sayfaları `src/views` klasöründe saklayın
- Pinia store'larını `src/stores` klasöründe saklayın
- API çağrıları için `src/api` klasöründeki Axios instance'ını kullanın
