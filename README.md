<p align="center">
  <img src="public/logo.png" alt="Logo de Fruity Studio" width="112">
</p>

# 🍋 Fruity Studio

> Creamos cosas que funcionan, se ven bien y se recuerdan.

Somos un estudio creativo remoto con base en **Resistencia, Chaco, Argentina**. Este repo es nuestra casa en internet: acá mostramos lo que hacemos, compartimos el detrás de escena y recibimos consultas para nuevos proyectos.

**[Visitá Fruity Studio ↗](https://fruitystudio.netlify.app)** · Español / English

## Qué hay adentro

- **Servicios y paquetes:** identidad visual, flyers, redacción, redes, edición de video y desarrollo de software.
- **Portfolio y detrás de escena:** una muestra de nuestro trabajo y de cómo lo hacemos.
- **Contacto:** podés elegir un paquete y llevarlo directo al formulario de consulta.
- **Panel interno (`/gestion-fruity`):** permite editar contenido en ambos idiomas y revisar los mensajes recibidos.

El sitio está hecho con **Next.js (App Router), React, TypeScript y Tailwind CSS**. Usa **Firebase Auth y Firestore** para la gestión interna, **Resend** para los avisos por correo y se publica en **Netlify**.

## Arrancá en local

Con **Node.js 24** y **npm**, desde la raíz del proyecto:

```bash
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000). La web pública se puede recorrer sin configurar Firebase: usa los diccionarios locales de `lib/content/index.ts`. Para revisar el código con ESLint, corré `npm run lint`.

## Conectá las integraciones

Para usar el panel y probar el envío de consultas, configurá **un proyecto de Firebase de prueba**. Habilitá Firestore y, para entrar al panel, activá el acceso por correo y contraseña en Firebase Auth y usá una cuenta autorizada en `firestore.rules`.

Agregá estas variables en `.env.local` con los datos de tu app web de Firebase:

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

- **Contenido:** Firestore lee `site-content/es` y `site-content/en`. Si falta un campo, la web usa su versión local. El script `npm run firebase:migrate-content` escribe ambos diccionarios en el proyecto que tiene fijado en el código: revisá el destino antes de correrlo.
- **Reglas:** `npm run firebase:login` inicia sesión en la CLI y `npm run firebase:rules` publica las reglas. Confirmá que la CLI apunta al proyecto correcto antes de publicarlas.
- **Avisos por correo:** `RESEND_API_KEY` es una variable privada del servidor, necesaria para los avisos de `/api/contact/notify`, no para guardar consultas en Firestore. No la subas al repo.

## Mapa rápido

| Carpeta | Qué vas a encontrar |
| --- | --- |
| `app/` | Página principal, panel interno y ruta de notificación |
| `components/sections/` | Secciones de la web pública |
| `components/features/admin/` | Editor de contenido y bandeja de consultas |
| `lib/content/` y `lib/cms/` | Diccionarios locales y acceso al contenido de Firestore |
| `public/` | Logo y recursos estáticos |

---

Hecho con cariño en el Chaco. 🍊
