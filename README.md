<p align="center">
  <img src="public/logo.png" alt="Logo de Fruity Studio" width="120" />
</p>

<h1 align="center">Fruity Studio</h1>

<p align="center"><strong>Una web de estudio creativo. Un CMS para mantenerla viva.</strong></p>
<p align="center">Diseño, desarrollo y operación desde Resistencia, Chaco, Argentina.</p>

<p align="center">
  <a href="https://fruitystudio.netlify.app"><strong>🌐 Ver sitio en vivo ↗</strong></a> ·
  <a href="#-qué-es-esto">🧭 Qué es esto</a> ·
  <a href="#️-arquitectura">🏗️ Arquitectura</a> ·
  <a href="#-arranque-local">⚡ Correr en local</a>
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-171717?style=flat-square&logo=nextdotjs" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" />
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-0012FF?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-171717?style=flat-square&logo=tailwindcss" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-171717?style=flat-square&logo=firebase" />
  <img alt="Resend" src="https://img.shields.io/badge/Resend-Email-171717?style=flat-square&logo=resend" />
  <img alt="Netlify" src="https://img.shields.io/badge/Deploy-Netlify-171717?style=flat-square&logo=netlify" />
</p>

<p align="center">
  <img alt="Estado" src="https://img.shields.io/badge/estado-producción-22c55e?style=flat-square" />
  <img alt="Idiomas" src="https://img.shields.io/badge/idiomas-ES%20%7C%20EN-0ea5e9?style=flat-square" />
  <img alt="Licencia" src="https://img.shields.io/badge/licencia-privada-6b7280?style=flat-square" />
</p>

<p align="center">
  <a href="#-qué-es-esto">Qué es</a> ·
  <a href="#️-arquitectura">Arquitectura</a> ·
  <a href="#️-decisiones-de-ingeniería">Decisiones</a> ·
  <a href="#-ui-hooks-y-estilos">UI</a> ·
  <a href="#-límites-y-próximos-pasos">Próximos pasos</a> ·
  <a href="#-arranque-local">Arranque</a> ·
  <a href="#-faq">FAQ</a>
</p>

---

## 🧭 Qué es esto

**Fruity Studio** es un estudio creativo remoto con base en **Resistencia, Chaco, Argentina**. Trabaja con marcas y emprendimientos que necesitan identidad visual, contenido que se entienda y productos digitales que funcionen.

Este repo es **dos cosas en una**:

| | Componente | Descripción |
| :-: | --- | --- |
| 🌐 | **La web pública** | Landing bilingüe (ES/EN) con servicios, paquetes, portfolio, detrás de escena y formulario de contacto. |
| 🔐 | **El CMS interno** | Panel en `/gestion-fruity` para editar el contenido en caliente y revisar las consultas recibidas. |

> [!TIP]
> **En una frase:** una landing que se puede editar sin redeploy, y un formulario que guarda la consulta aunque falle el email de aviso.

### 🎯 El problema que resuelve

Fruity Studio necesitaba mostrar qué hace, orientar a quien todavía no sabe qué contratar y recibir consultas con contexto. La web conecta esos tres momentos:

```mermaid
flowchart LR
    A["🔎 Explorás<br/>servicios y paquetes"] --> B["🧩 Elegís<br/>una oferta"]
    B --> C["📝 El formulario<br/>recupera tu selección"]
    C --> D["💾 La consulta se guarda<br/>y el equipo la ve en el panel"]
    D --> E["✏️ El equipo edita<br/>contenido sin redeploy"]

    style A fill:#e0e7ff,stroke:#0012FF,color:#0b1220
    style B fill:#e0e7ff,stroke:#0012FF,color:#0b1220
    style C fill:#e0e7ff,stroke:#0012FF,color:#0b1220
    style D fill:#0012FF,stroke:#0012FF,color:#ffffff
    style E fill:#22c55e,stroke:#16a34a,color:#ffffff
```

### 💡 Lo más interesante técnicamente

Dos decisiones de diseño atraviesan todo el proyecto:

- 🧱 **La web no depende del CMS para renderizar.** Si Firestore falla o falta configuración, la home sigue mostrando los diccionarios locales.
- 📬 **Guardar la consulta no depende de que salga el email.** Si Resend falla, la consulta ya está en Firestore y el equipo la ve en la bandeja.

> [!IMPORTANT]
> Son dos decisiones distintas para el mismo problema: **una integración secundaria no debería bloquear el objetivo principal.**

### 🧰 Stack en un vistazo

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| ▲ Framework | Next.js 16 (App Router) | Rutas, SSR, Route Handlers |
| ⚛️ UI | React 19 + TypeScript strict | Componentes tipados sin `any` |
| 🟣 Estado | Redux Toolkit | Diccionarios, formulario, UI |
| 🎨 Estilos | Tailwind CSS 4 + design tokens | `paper`, `ink`, `surface`, `primary` |
| 🎞️ Animaciones | Framer Motion | FadeUp, lightbox, chat, marquee |
| 🔣 Iconos | Lucide | Iconografía consistente |
| 🔐 Auth | Firebase Auth | Login del panel interno |
| 🗄️ DB | Firestore | Contenido bilingüe + consultas |
| ✉️ Email | Resend | Aviso de nuevas consultas |
| 🚀 Deploy | Netlify | Hosting + Route Handlers |

**Tags:** `app-router` · `bilingual-cms` · `redux-toolkit` · `ports-and-adapters` · `design-tokens` · `firebase` · `netlify`

---

## 🏗️ Arquitectura

### 🗺️ Vista general

El layout raíz define fuentes, metadata inicial y providers; la home compone las secciones. Los componentes cliente concentran las interacciones con estado, DOM y SDK web de Firebase. Firestore aplica la autorización sobre los datos; el Route Handler mantiene la credencial de correo del lado servidor y no escribe las consultas.

```mermaid
flowchart LR
    subgraph Next["🟦 Next.js en Netlify"]
        Layout["Layout y rutas"]
        Notify["POST /api/contact/notify"]
    end
    subgraph Browser["🌐 Navegador"]
        UI["Home y panel interno"]
        Store["Redux Toolkit"]
        CMS["ContentRepository"]
        Local["Diccionarios locales"]
    end
    Layout --> UI
    UI -->|Selectors y acciones| Store
    CMS -->|Diccionarios por idioma| Store
    Local -->|Contenido inicial y fallback| CMS
    CMS -->|Suscripciones| DB[("🔥 Firestore")]
    UI -->|Consultas, edición y bandeja| DB
    UI -->|Inicio de sesión| Auth["🔐 Firebase Auth"]
    UI -.->|Aviso tras guardar| Notify
    Notify --> Mail["✉️ Resend"]

    classDef server fill:#0012FF,stroke:#0012FF,color:#ffffff
    classDef client fill:#e0e7ff,stroke:#0012FF,color:#0b1220
    classDef store fill:#764ABC,stroke:#764ABC,color:#ffffff
    classDef data fill:#fef3c7,stroke:#f59e0b,color:#0b1220
    classDef ext fill:#f3f4f6,stroke:#6b7280,color:#0b1220
    class Layout,Notify server
    class UI,CMS,Local client
    class Store store
    class DB data
    class Auth,Mail ext
```

### 🧱 Mapa de capas

| Capa | Qué resuelve | Ruta |
| --- | --- | --- |
| 🛣️ Rutas | Composición de páginas, estilos globales, endpoint de notificación | `app/` |
| 🖼️ Experiencia pública | Secciones, navegación y pie | `components/sections/`, `components/layout/` |
| ⚙️ Capacidades con lógica | Editor, bandeja, selección de paquetes, tema, lightbox, chat | `components/features/`, `components/overlays/` |
| 🧩 Primitivas UI | Botones, campos, headings, toasts | `components/ui/`, `components/shared/` |
| 🌍 Contenido e idioma | Contrato de contenido, diccionarios, locale activo | `lib/content/`, `lib/cms/`, `lib/i18n/` |
| 🗃️ Estado y HTTP | Store compartido y cliente HTTP tipado | `lib/store/`, `lib/http/` |

### 🛣️ Rutas y navegación

| Ruta | Responsabilidad | Límite |
| --- | --- | --- |
| 🏠 `/` | Landing con servicios, paquetes, portfolio y contacto. | `#servicios`, `#paquetes`, `#portfolio` y `#contacto` son anclas, no rutas independientes. ES/EN comparte la misma URL. |
| 🔒 `/gestion-fruity` | Login, editor bilingüe y bandeja de consultas. | Se puede abrir sin sesión y se marca `noindex`. Firebase Auth controla la sesión y las reglas de Firestore controlan el acceso a datos. `noindex` no protege la ruta. |
| 📮 `POST /api/contact/notify` | Pide a Resend que envíe un aviso al estudio. | No recibe el envío principal ni confirma que una consulta exista en Firestore. |
| 🚫 `404` | Página para rutas inexistentes, con enlace de vuelta a la home. | No reemplaza una pantalla de error de ejecución. |

---

## ⚙️ Decisiones de ingeniería

Esta sección explica el *por qué* de las decisiones no obvias. Si solo querés correr el proyecto, saltá a [Arranque local](#-arranque-local).

### 01 · 🧱 Un CMS con fallback, no una dependencia para renderizar

El contrato `ContentRepository` permite que la lectura de contenido no quede acoplada al SDK de Firebase. Redux arranca con los diccionarios locales. Al montar el provider, `useCmsDictionaries` se suscribe a `site-content/es` y `site-content/en` y actualiza el slice `cms`; al desmontarse cancela ambas suscripciones.

```mermaid
sequenceDiagram
    autonumber
    participant Home
    participant Redux
    participant CMS as ContentRepository
    participant Local as Diccionarios locales
    participant DB as Firestore

    Home->>Redux: init con diccionarios locales
    Home->>CMS: useCmsDictionaries()
    CMS->>DB: onSnapshot(site-content/es)
    CMS->>DB: onSnapshot(site-content/en)
    DB-->>CMS: documento remoto
    CMS->>CMS: mergeFallback(remoto, local)
    CMS->>Redux: setDictionary(merged)
    Redux-->>Home: re-render con contenido actualizado
    Note over CMS,DB: Al desmontar, cancela ambas suscripciones
```

Los documentos remotos se combinan con el fallback: los objetos anidados se mezclan, los arrays remotos reemplazan listas completas y los helpers del diccionario local se preservan.

| Situación | Qué pasa |
| --- | --- |
| ⚠️ Falta configuración | Se conserva contenido local |
| 📭 No existe el documento | Se conserva contenido local |
| ❌ Falla la lectura | Se conserva contenido local |
| ✅ Llega documento remoto | Se mezcla con el local campo por campo |

> [!NOTE]
> **Beneficio:** editar sin desplegar y recorrer la web sin Firebase.
> **Costo:** dos suscripciones activas y un contrato de contenido que debe mantenerse sincronizado. El editor escribe directamente en Firestore: el puerto desacopla la lectura, no todos los accesos a datos.

### 02 · 🟣 Redux para coordinar; Context y hooks para el resto

`makeStore` crea el store y `StoreProvider` lo conserva durante la vida de su árbol cliente, sin un singleton a nivel de módulo. Los hooks tipados exponen `RootState` y `AppDispatch` a los consumidores.

| Estado | Dónde vive | Por qué |
| --- | --- | --- |
| 🌍 Diccionarios ES/EN | Slice `cms` | Home y editor consumen la misma copia actualizada por las suscripciones |
| 📝 Formulario, errores y envío | Slice `contact` | `createAsyncThunk` concentra pending, fulfilled y rejected; el formulario y sus componentes leen el mismo estado |
| 🎚️ Idioma y tema | Slice `ui` + preferencias del navegador | Los cambios se despachan a Redux, pero los consumidores leen snapshots del navegador con `useSyncExternalStore`. No hay persistencia generalizada del store |
| 📦 Paquete elegido | `PackageSelectionProvider` | Vincula dos secciones de la home sin subir una interacción específica al store global |
| 🗂️ Borradores, pestaña del editor y mensajes de la bandeja | Hooks del panel | No hace falta exponer ese estado a la web pública |

> [!WARNING]
> **Trade-off explícito:** los diccionarios contienen funciones de formato. La comprobación de serialización se exceptúa para `cms.dictionaries` y `cms/setDictionary`, no para todo Redux. Separar helpers y datos permitiría recuperar esa comprobación también para el CMS.

### 03 · 📬 La consulta guardada vale más que el correo enviado

`useForm` combina los campos de Redux con el paquete seleccionado y valida con mensajes del idioma activo. Una selección desde paquetes también puede precargar el servicio correspondiente.

`submitContactThunk` delega en `submitContact`. La utilidad aplica una espera de 48 horas desde el cliente y guarda la consulta en `contact-submissions`. El modelo actual conserva la última consulta por identificador derivado del correo, no un historial de envíos.

```mermaid
sequenceDiagram
    autonumber
    actor V as 🙋 Visitante
    participant F as Formulario
    participant S as submitContact
    participant DB as 🔥 Firestore
    participant N as POST /api/contact/notify
    participant R as ✉️ Resend

    V->>F: Completa y envía
    F->>F: validateContact (errores por campo)
    F->>S: submitContactThunk
    S->>S: Control de 48 h desde el cliente
    S->>DB: Guarda en contact-submissions
    DB-->>F: Guardado OK
    F-->>V: 🍊 Toast de confirmación
    F-)N: Notifica sin esperar el resultado
    N->>R: Envía aviso al estudio
```

Una vez guardada, se intenta notificar sin esperar el resultado. **El toast confirma el guardado, no la entrega de correo.** La bandeja interna lee Firestore, ordena por la última recepción y marca las consultas como leídas al abrirlas.

> [!WARNING]
> **Trade-off:** separar ambos pasos evita que un problema con Resend cause un falso fallo del formulario, pero el aviso es de mejor esfuerzo: no hay reintentos durables ni garantía si se abandona la página.

### 04 · 🚦 Errores según el impacto, no un mensaje genérico para todo

| Caso | Severidad | Comportamiento actual |
| --- | :-: | --- |
| ✏️ Campo inválido | 🟢 | `validateContact` devuelve errores por campo; el control recibe `aria-invalid` y se vincula al texto con `aria-describedby`. |
| 💾 No se guarda la consulta | 🔴 | El thunk normaliza el fallo como `AppError` (`code`, `message`, `status` y `details` opcionales), termina el estado de envío y deja el mensaje visible en un `role="alert"`. |
| 🌍 El CMS no responde | 🟡 | El adaptador registra un aviso y entrega el diccionario local; la home sigue mostrando contenido. |
| 🔐 Fallan login o guardado editorial | 🟠 | Los hooks del panel exponen mensajes al usuario. La bandeja aún no tiene una UI específica para fallos de suscripción o de marcado como leído. |
| 📭 No sale el aviso por email | 🟡 | El handler responde `502` si Resend rechaza la solicitud, `400` si cae en el catch, o `{ ok: true, skipped: true }` si falta la clave. El fallo no revierte Firestore. |

> [!NOTE]
> `lib/http` separa el contrato del transporte `fetch`: aplica timeout con `AbortController`, traduce estados HTTP a errores de aplicación y compone middlewares de encabezados y logging de desarrollo. Este cliente se usa para la notificación desde el navegador; no envuelve las operaciones del SDK de Firestore.

---

## 🎨 UI, hooks y estilos

### 🎨 Lenguaje visual

El azul eléctrico (`#0012FF`) funciona como acento sobre una base neutra. `globals.css` concentra tokens semánticos como `paper`, `ink`, `surface` y `primary`; Tailwind 4 los expone con `@theme inline`. El layout carga Inter e Inter Tight con `next/font` y aplica el tema antes de hidratar, tomando la preferencia guardada o la del sistema para evitar el salto de color inicial (FOUC).

| Token | Uso | Muestra |
| --- | --- | :-: |
| `paper` | Fondo principal claro | ⬜ |
| `ink` | Texto principal y fondos oscuros | ⬛ |
| `surface` | Superficies elevadas (cards, header del admin) | 🔳 |
| `primary` | Acento azul eléctrico (`#0012FF`) | 🟦 |

### 🧩 Composición

- 🔘 `Button` declara variantes con CVA; `cn` combina clases y resuelve conflictos de utilidades Tailwind.
- 🏷️ `FormField` reúne etiqueta y error, mientras `TextField`, `SelectField` y `TextareaField` lo componen con sus controles.
- 🎞️ `SectionHeading` y `FadeUp` hacen reutilizables la jerarquía editorial y las entradas animadas sin llevarlas a cada sección.

### 🪝 Hooks: qué lógica sacan del render

| Hook | Lógica que saca del render |
| --- | --- |
| 🌐 `useLocale` / `useThemeToggle` | Consumir preferencias del navegador y aplicar idioma o tema sin rutas nuevas |
| 📝 `useForm` / `useContactSubmit` | Coordinar validación, envío, reset y feedback de éxito |
| 🔒 `useAdminAuth` / `useAdminEditor` / `useAdminInbox` | Separar sesión, borrador y publicación de contenido de la suscripción y lectura de consultas |
| 🖼️ `useLightboxEffects` | Registrar Escape y bloquear el scroll mientras la galería está abierta, con limpieza al cerrar |

### ♿ Accesibilidad

**✅ Implementado**

- Errores de campo asociados al control (`aria-invalid` + `aria-describedby`)
- Toast en región `aria-live`
- Lightbox como diálogo con Escape
- `prefers-reduced-motion` desactiva el scroll suave en CSS global
- `aria-expanded` / `aria-controls` en toggles
- `aria-pressed` en tabs y selector de idioma

**⚠️ Por verificar**

- Foco al abrir y cerrar el lightbox
- Contraste por tema (claro/oscuro)
- Navegación completa por teclado
- Que todas las animaciones respeten `prefers-reduced-motion` (hoy solo el scroll suave)

> [!CAUTION]
> No se presenta como una auditoría WCAG. Es una lista de lo hecho y lo pendiente.

---

## 🚧 Límites y próximos pasos

| Prioridad | Qué falta | Siguiente decisión |
| :-: | --- | --- |
| 🔴 **Privacidad de consultas** | `firestore.rules` restringe `list` a administradores, pero permite lecturas directas de documentos de contacto y determinadas escrituras públicas. La espera de 48 horas es una comprobación cliente, no un control de seguridad. | Mover la recepción a un endpoint con validación y límites del lado servidor; cerrar lectura y actualización públicas de consultas y usar identificadores opacos. |
| 🟠 **Integridad del aviso** | El handler de correo es público y el cast de TypeScript no valida el JSON en runtime; tampoco vincula el aviso a una consulta persistida. | Emitir avisos desde el flujo de recepción validado. Si la entrega pasa a ser un requisito, agregar reintentos durables e idempotencia. |
| 🟡 **Calidad de datos del CMS** | El fallback repone campos ausentes, pero no valida el esquema remoto ni sustituye un flujo de revisión de contenido. | Validar por sección al leer y guardar; incorporar versionado si se necesita revertir ediciones. |
| 🟢 **Verificación** | El repo tiene ESLint y no incluye una suite de pruebas. La variante EN no tiene URL ni metadata propia en servidor. | Cubrir primero reglas, validación y merge de diccionarios; agregar rutas por idioma si el SEO bilingüe se vuelve prioritario. |

---

## ⚡ Arranque local

**Requisitos:** Node.js 24 y npm. El stack declarado está en `package.json`: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Redux Toolkit y Firebase. Las interacciones animadas usan Framer Motion y los íconos, Lucide.

```bash
npm ci
npm run dev
```

Abrí **`localhost:3000`**.

| Sin Firebase podés… | Con Firebase de prueba podés… |
| --- | --- |
| ✅ Recorrer la home con contenido local | ✅ Guardar consultas en Firestore |
| ✅ Cambiar idioma ES/EN | ✅ Operar el panel `/gestion-fruity` |
| ✅ Cambiar tema claro/oscuro | ✅ Editar contenido en caliente |
| ✅ Seleccionar paquetes (precarga en contacto) | ✅ Ver la bandeja en tiempo real |
| ❌ Guardar consultas | ❌ Nada del panel sin Auth |

**🛠️ Comandos útiles:**

```bash
npm run lint      # ESLint
npm run build     # Build de producción
npm start         # Servir el build
```

### 🔧 Configurar el panel y el formulario

<details>
<summary><strong>🔧 Pasos detallados (Firebase + Resend)</strong></summary>

1. 🆕 Creá un proyecto de Firebase de prueba con Firestore y acceso por correo y contraseña en Firebase Auth.
2. 🛡️ Configurá las reglas de Firestore para autorizar tu cuenta.
3. 🔑 Cargá las variables en `.env.local`:

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
RESEND_API_KEY=
```

> [!TIP]
> Las `NEXT_PUBLIC_FIREBASE_*` configuran el SDK web; **las reglas, no esas variables, protegen los datos**. `RESEND_API_KEY` es privada, se lee solo en el servidor y no se versiona — **sin prefijo `NEXT_PUBLIC_`**: si falta o está mal nombrada, `POST /api/contact/notify` responde `503`/`502` y deja el detalle en los logs del hosting (la consulta igual queda guardada en Firestore y visible en la bandeja).
>
> El remitente por defecto es `onboarding@resend.dev`, que en Resend **solo puede entregar al email dueño de la cuenta** de Resend. Eso alcanza para el aviso interno a `fruitystudio.team@gmail.com` si esa es la cuenta; para enviar desde un dominio propio, verificalo en Resend (registros SPF/DKIM) y definí `RESEND_FROM_EMAIL=Fruity Studio <avisos@tu-dominio>`.

4. 📜 Reglas: `npm run firebase:login` y `npm run firebase:rules`. Confirmá el proyecto de destino antes de publicar.
5. 🌱 Carga inicial: `npm run firebase:migrate-content` escribe los diccionarios locales en Firestore. Revisá el destino fijado en el script antes de correrlo: no lo infiere del `.env.local`.
6. 🚀 Deploy: Netlify publica la app Next.js y ejecuta el handler de notificación. Configurá las variables públicas para el build y la clave privada para el runtime del 
```
