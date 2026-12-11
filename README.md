<div align="center">

<img src="public/images/logo-cleth.webp" alt="Mycleth" width="220" />

# Mycleth

**Software, web e instalación para tu negocio. Directo con quien lo hace.**

Landing page de Mycleth: desarrollo de software, páginas web, puntos de venta y tiendas en línea,
más instalación de cámaras, servidores y redes en la Ciudad de México.

![Laravel](https://img.shields.io/badge/Laravel-13-ff2d20?logo=laravel&logoColor=white)
![Inertia](https://img.shields.io/badge/Inertia-v3-9553e9)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white)
![Pest](https://img.shields.io/badge/tests-Pest-f28d1a)

</div>

---

## Qué es

Un sitio de una sola página pensado para que un dueño de negocio entienda en segundos qué hace
Mycleth y pueda escribir por WhatsApp. Tiene tres páginas legales enlazadas desde el pie de página.

### Secciones

| Sección | Qué muestra |
| --- | --- |
| **Inicio** | Mensaje principal, ticket de punto de venta y chat de ejemplo flotando |
| **Clientes** | Tira de logos en movimiento continuo |
| **Servicios** | Cuatro servicios de software y web. Al bajar, cada card se abre y se cierra con el scroll |
| **Infraestructura** | Cámaras, servidores y redes alrededor de un núcleo central |
| **Cómo trabajamos** | Línea de tiempo de cuatro pasos y datos de confianza |
| **Contacto** | Chips por tema y chat de ejemplo que lleva a WhatsApp |
| **Legales** | Aviso de privacidad, términos y condiciones, política de cookies |

### Detalles que vale la pena notar

- **Scroll con intención:** en pantallas grandes, la sección de Servicios queda fija y las cards se
  abren de una en una al ritmo del scroll, siempre centradas. En celular y con "reducir movimiento"
  activado es un acordeón normal.
- **Botones flotantes:** WhatsApp (solo en pantallas pequeñas, con onda suave) y flecha para volver arriba.
- **Menú hamburguesa** en pantallas menores a 1024 px.
- **Favicons** claro y oscuro, según el tema del navegador.
- **Movimiento moderado** y respeto total a `prefers-reduced-motion`.

---

## Tecnología

- **Backend:** Laravel 13, PHP 8.3, Inertia v3
- **Frontend:** React 19, TypeScript, Tailwind CSS v4
- **Animación:** GSAP (ScrollTrigger, SplitText), componentes de React Bits
- **Herramientas:** Vite+, Wayfinder (rutas tipadas), Pest, Pint, Larastan

### Estructura útil

```
resources/js/
├─ pages/
│  ├─ welcome.tsx             Página principal
│  └─ legal/                  Privacidad, términos y cookies
├─ components/
│  ├─ landing/                Secciones y piezas del sitio
│  └─ *.tsx                   Efectos reutilizables (CountUp, LogoLoop, Magnet...)
resources/css/app.css         Tokens de diseño y animaciones propias
app/Http/Middleware/
└─ SecurityHeaders.php        Cabeceras de seguridad y CSP
```

El diseño y el tono están documentados en [DESIGN.md](DESIGN.md) y [PRODUCT.md](PRODUCT.md).

---

## Empezar

Requisitos: PHP 8.3+, Composer y Node.js.

```bash
composer run setup   # instala dependencias, crea .env, genera la llave y compila
composer run dev     # servidor de desarrollo con recarga en vivo
```

Sin el servidor de desarrollo, el sitio se sirve compilado:

```bash
npm run build
php artisan serve
```

### Comandos

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Vite en modo desarrollo |
| `npm run build` | Compilar para producción |
| `npm run check:fix` | Formato y lint |
| `npm run types:check` | Revisar tipos de TypeScript |
| `php artisan test --compact` | Correr las pruebas |
| `vendor/bin/pint` | Formato de PHP |

---

## Seguridad

- **Sin cookies ni sesión:** el sitio es público y no guarda nada en el navegador.
- **Cabeceras:** CSP estricta, `X-Frame-Options`, `nosniff`, `Referrer-Policy` y `Permissions-Policy`
  (y HSTS cuando se sirve por HTTPS).
- **Sin formularios:** el contacto es por enlace directo a WhatsApp.
- Las dependencias se revisan con `composer audit` y `npm audit`.

---

## Antes de publicar

- [ ] En `.env`: `APP_ENV=production`, `APP_DEBUG=false` y `APP_URL` con el dominio real
- [ ] Instalar sin dependencias de desarrollo: `composer install --no-dev --optimize-autoloader`
- [ ] Optimizar: `php artisan optimize`
- [ ] Activar compresión y caché de archivos estáticos en el servidor
- [ ] Completar el aviso de privacidad (razón social, domicilio y correo de contacto) y que lo revise
      alguien con experiencia legal
- [ ] Confirmar los textos de ejemplo: "+8 negocios", "Respondemos hoy" y las conversaciones de muestra

---

## Contacto

**Mycleth**, Ciudad de México · [WhatsApp +52 1 55 2526 1379](https://wa.me/5215525261379)

<div align="center"><sub>Más de 10 años haciendo que los negocios funcionen.</sub></div>
