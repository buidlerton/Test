# ION — ИИ‑агентство (статичный сайт)

Минималистичный светлый лендинг с плавными анимациями и базовым SEO.

## Структура
- `index.html` — разметка и мета‑теги
- `styles.css` — стили, сетка, адаптив, анимации (reveal)
- `script.js` — навигация, FAQ, scroll‑reveal
- `assets/logo.svg` — иконка/логотип (также favicon)
- `robots.txt`, `sitemap.xml` — SEO‑служебные файлы

## Локальный просмотр
Откройте `index.html` в браузере или запустите простой сервер:

```bash
# Python 3
python3 -m http.server 8080 --bind 127.0.0.1
# затем откройте http://127.0.0.1:8080/
```

## Кастомизация
- Замените `hello@yourdomain.com` на ваш email в `index.html`
- Обновите домен в `sitemap.xml` и ссылки в футере
- При необходимости добавьте `og:image` в `index.html`

## Деплой
Подходит любой статический хостинг: GitHub Pages, Netlify, Vercel, S3+CloudFront, Nginx.