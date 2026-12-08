<p align="center">
  <img src="public/logo.png" alt="Logo de Fruity Studio" width="120">
</p>

<h1 align="center">Fruity Studio</h1>
<p align="center"><strong>Una web de estudio creativo. Un CMS para mantenerla viva.</strong></p>
<p align="center">Diseño, desarrollo y operación desde Resistencia, Chaco, Argentina.</p>
<p align="center">
  <a href="https://fruitystudio.netlify.app"><strong>Ver sitio en vivo ↗</strong></a> ·
  <a href="#arquitectura">Explorar la arquitectura ↓</a> ·
  <a href="#arranque-local">Correr en local ↓</a>
</p>
<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-171717?style=flat-square&amp;logo=nextdotjs">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-0012FF?style=flat-square&amp;logo=typescript&amp;logoColor=white">
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat-square&amp;logo=redux&amp;logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-171717?style=flat-square&amp;logo=tailwindcss">
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-171717?style=flat-square&amp;logo=firebase">
  <img alt="Netlify" src="https://img.shields.io/badge/Deploy-Netlify-171717?style=flat-square&amp;logo=netlify">
</p>

---

## El proyecto en un minuto

Fruity Studio necesitaba mostrar qué hace, orientar a quien todavía no sabe qué contratar y recibir consultas con contexto. La web conecta esos tres momentos: explorás servicios, paquetes y trabajos; elegís una oferta; y el formulario recupera esa selección. Del otro lado, el equipo puede actualizar contenido en español e inglés y revisar las consultas desde un panel, sin cambiar código ni volver a desplegar por cada edición.

**Lo más interesante técnicamente:** la web pública no depende de que el CMS responda para mostrar contenido, y el envío de una consulta no depende de que salga un correo. Son dos decisiones distintas para el mismo problema: una integración secundaria no debería bloquear el objetivo principal.

**Tags:** `app-router` · `bilingual-cms` · `redux-toolkit` · `ports-and-adapters` · `design-tokens` · `firebase` · `netlify`

## Arquitectura

```mermaid
flowchart LR
    subgraph Next[Next.js en Netlify]
        Layout[Layout y rutas]
        Notify[POST /api/contact/notify]
    end
    subgraph Browser[Navegador]
        UI[Home y panel interno]
        Store[Redux Toolkit]
        CMS[ContentRepository]
        Local[Diccionarios locales]
    end
    Layout --> UI
    UI -->|Selectors y acciones| Store
    CMS -->|Diccionarios por idioma| Store
    Local -->|Contenido inicial y fallback| CMS
    CMS -->|Suscripciones| DB[(Firestore)]
    UI -->|Consultas, edición y bandeja| DB
    UI -->|Inicio de sesión| Auth[Firebase Auth]
    UI -.->|Aviso tras guardar| Notify
    Notify --> Mail[Resend]
```

El [layout raíz](app/layout.tsx) define fuentes, metadata inicial y providers; la [home](app/page.tsx) compone las secciones. Los componentes cliente concentran las interacciones con estado, DOM y SDK web de Firebase. **Firestore aplica la autorización sobre los datos**; el [Route Handler](app/api/contact/notify/route.ts) mantiene la credencial de correo del lado servidor y no escribe las consultas.

| Capa | Qué resuelve |
| --- | --- |
| [`app/`](app) | Rutas, composición de páginas, estilos globales y endpoint de notificación. |
| [`components/sections/`](components/sections) y [`components/layout/`](components/layout) | Experiencia pública: secciones, navegación y pie. |
| [`components/features/`](components/features) y [`components/overlays/`](components/overlays) | Capacidades con lógica propia: editor, bandeja, selección de paquetes, tema y lightbox. |
| [`components/ui/`](components/ui) y [`components/shared/`](components/shared) | Primitivas de UI y patrones reutilizados entre secciones. |
| [`lib/content/`](lib/content), [`lib/cms/`](lib/cms), [`lib/i18n/`](lib/i18n) | Contrato de contenido, acceso a diccionarios e idioma activo. |
| [`lib/store/`](lib/store) y [`lib/http/`](lib/http) | Estado compartido y cliente HTTP tipado. |

### Rutas y navegación

| Ruta | Responsabilidad | Límite |
| --- | --- | --- |
| [`/`](https://fruitystudio.netlify.app) | Landing con servicios, paquetes, portfolio y contacto. | `#servicios`, `#paquetes`, `#portfolio` y `#contacto` son anclas, no rutas independientes. ES/EN comparte la misma URL. |
| [`/gestion-fruity`](app/gestion-fruity/page.tsx) | Login, editor bilingüe y bandeja de consultas. | La página se puede abrir sin sesión y se marca `noindex`; Firebase Auth controla la sesión y las reglas de Firestore controlan el acceso a datos. `noindex` no protege la ruta. |
| [`POST /api/contact/notify`](app/api/contact/notify/route.ts) | Pide a Resend que envíe un aviso al estudio. | No recibe el envío principal ni confirma que una consulta exista en Firestore. |
| [404](app/not-found.tsx) | Página para rutas inexistentes, con enlace de vuelta a la home. | No reemplaza una pantalla de error de ejecución. |

## Decisiones de ingeniería

### 01 · Un CMS con fallback, no una dependencia para renderizar

El contrato [`ContentRepository`](lib/cms/ports/content.repository.ts) permite que la lectura de contenido no quede acoplada al SDK de Firebase. Redux arranca con los [diccionarios locales](lib/content/index.ts). Al montar el provider, [`useCmsDictionaries`](lib/cms/hooks/use-cms-dictionaries.hook.ts) se suscribe a `site-content/es` y `site-content/en` y actualiza el slice `cms`; al desmontarse cancela ambas suscripciones.

Los documentos remotos se [combinan con el fallback](lib/cms/utils/merge-fallback.util.ts): los objetos anidados se mezclan, los arrays remotos reemplazan listas completas y los helpers del diccionario local se preservan. Si falta configuración, no existe el documento o falla la lectura, se conserva contenido local. El beneficio es poder editar sin desplegar y recorrer la web sin Firebase; el costo son dos suscripciones activas y un contrato de contenido que debe mantenerse sincronizado. El editor escribe directamente en Firestore: el puerto desacopla la **lectura**, no todos los accesos a datos.

### 02 · Redux para coordinar; Context y hooks para el resto

[`makeStore`](lib/store/store.ts) crea el store y [`StoreProvider`](lib/store/provider/store.provider.tsx) lo conserva durante la vida de su árbol cliente, sin un singleton a nivel de módulo. Los [hooks tipados](lib/store/hooks/use-redux.hook.ts) exponen `RootState` y `AppDispatch` a los consumidores.

| Estado | Dónde vive | Por qué |
| --- | --- | --- |
| Diccionarios ES/EN | Slice `cms` | Home y editor consumen la misma copia actualizada por las suscripciones. |
| Formulario, errores y envío | Slice `contact` | `createAsyncThunk` concentra `pending`, `fulfilled` y `rejected`; el formulario y sus componentes leen el mismo estado. |
| Idioma y tema | Slice `ui` y preferencias del navegador | Los cambios se despachan a Redux, pero los consumidores de idioma y tema leen snapshots del navegador con `useSyncExternalStore`. No hay persistencia generalizada del store. |
| Paquete elegido | [`PackageSelectionProvider`](components/features/package-selection) | Vincula dos secciones de la home sin subir una interacción específica al store global. |
| Borradores, pestaña del editor y mensajes de la bandeja | Hooks del panel | No hace falta exponer ese estado a la web pública. |

**Trade-off explícito:** los diccionarios contienen funciones de formato. La comprobación de serialización se exceptúa para `cms.dictionaries` y `cms/setDictionary`, no para todo Redux. Separar helpers y datos permitiría recuperar esa comprobación también para el CMS.

### 03 · La consulta guardada vale más que el correo enviado

1. [`useForm`](components/sections/contact/hooks/use-form.hook.ts) combina los campos de Redux con el paquete seleccionado y valida con mensajes del idioma activo. Una selección desde paquetes también puede precargar el servicio correspondiente.
2. [`submitContactThunk`](lib/store/thunks/submit-contact.thunk.ts) delega en [`submitContact`](components/sections/contact/util/submit.util.ts). La utilidad aplica una espera de 48 horas desde el cliente y guarda la consulta en `contact-submissions`. El modelo actual conserva la última consulta por identificador derivado del correo, no un historial de envíos.
3. Una vez guardada, se intenta notificar a través de `POST /api/contact/notify` sin esperar el resultado. El toast confirma el guardado, **no** la entrega de correo. La bandeja interna lee Firestore, ordena por la última recepción y marca las consultas como leídas al abrirlas.

Separar ambos pasos evita que un problema con Resend cause un falso fallo del formulario, pero el aviso es de **mejor esfuerzo**: no hay reintentos durables ni garantía si se abandona la página.

### 04 · Errores según el impacto, no un mensaje genérico para todo

| Caso | Comportamiento actual |
| --- | --- |
| Campo inválido | [`validateContact`](components/sections/contact/util/validate-contact.util.ts) devuelve errores por campo; el control recibe `aria-invalid` y se vincula al texto con `aria-describedby`. |
| No se guarda la consulta | El thunk normaliza el fallo como [`AppError`](lib/http/types/error.type.ts) (`code`, `message`, `status` y `details` opcionales), termina el estado de envío y deja el mensaje visible en un `role="alert"`. |
| El CMS no responde | El adaptador registra un aviso y entrega el diccionario local; la home sigue mostrando contenido. |
| Fallan el login o el guardado editorial | Los hooks del panel exponen mensajes al usuario. La bandeja aún no tiene una UI específica para fallos de suscripción o de marcado como leído. |
| No sale el aviso por email | El handler responde `502` si Resend rechaza la solicitud, `400` si cae en el `catch`, o `{ ok: true, skipped: true }` si falta la clave. El fallo de notificación no revierte Firestore. |

[`lib/http`](lib/http) separa el contrato del transporte `fetch`: aplica timeout con `AbortController`, traduce estados HTTP a errores de aplicación y compone middlewares de encabezados y logging de desarrollo. Este cliente se usa para la notificación desde el navegador; no envuelve las operaciones del SDK de Firestore.

## UI, hooks y estilos

**Lenguaje visual.** El azul eléctrico (`#0012FF`) funciona como acento sobre una base neutra. [`globals.css`](app/globals.css) concentra tokens semánticos como `paper`, `ink`, `surface` y `primary`; Tailwind 4 los expone con `@theme inline`. El layout carga Inter e Inter Tight con `next/font` y aplica el tema antes de hidratar, tomando la preferencia guardada o la del sistema para evitar el salto de color inicial.

**Composición.** [`Button`](components/ui/button.tsx) declara variantes con CVA; [`cn`](lib/utils/cn.util.ts) combina clases y resuelve conflictos de utilidades Tailwind. [`FormField`](components/ui/form-field/index.tsx) reúne etiqueta y error, mientras `TextField`, `SelectField` y `TextareaField` lo componen con sus controles. [`SectionHeading`](components/shared/section-heading.tsx) y [`FadeUp`](components/shared/fade-up/index.tsx) hacen reutilizables la jerarquía editorial y las entradas animadas sin llevarlas a cada sección.

| Hook | Lógica que saca del render |
| --- | --- |
| [`useLocale`](lib/i18n/index.tsx) / [`useThemeToggle`](components/features/theme-toggle/hooks/use-theme-toggle.hook.ts) | Consumir preferencias del navegador y aplicar idioma o tema sin rutas nuevas. |
| [`useForm`](components/sections/contact/hooks/use-form.hook.ts) / [`useContactSubmit`](components/sections/contact/hooks/use-contact-submit.hook.ts) | Coordinar validación, envío, reset y feedback de éxito. |
| [`useAdminAuth`](components/features/admin/hooks/use-admin-auth.hook.ts) / [`useAdminEditor`](components/features/admin/hooks/use-admin-editor.hook.ts) / [`useAdminInbox`](components/features/admin/hooks/use-admin-inbox.hook.ts) | Separar sesión, borrador y publicación de contenido de la suscripción y lectura de consultas. |
| [`useLightboxEffects`](components/overlays/lightbox/hooks/use-lightbox-effects.ts) | Registrar Escape y bloquear el scroll mientras la galería está abierta, con limpieza al cerrar. |

**Accesibilidad implementada y por verificar.** Los errores de campo están asociados al control, el toast usa una región `aria-live` y el lightbox declara un diálogo y admite Escape. El CSS global desactiva el scroll suave con `prefers-reduced-motion`; eso no demuestra que todas las animaciones respeten esa preferencia. Queda pendiente verificar el foco al abrir y cerrar el lightbox, el contraste por tema y la navegación completa por teclado. No se presenta como una auditoría WCAG.

## Límites y próximos pasos

| Prioridad | Qué falta | Siguiente decisión |
| --- | --- | --- |
| Privacidad de consultas | [`firestore.rules`](firestore.rules) restringe `list` a administradores, pero permite lecturas directas de documentos de contacto y determinadas escrituras públicas. La espera de 48 horas es una comprobación cliente, no un control de seguridad. | Mover la recepción a un endpoint con validación y límites del lado servidor; cerrar lectura y actualización públicas de consultas y usar identificadores opacos. |
| Integridad del aviso | El handler de correo es público y el cast de TypeScript no valida el JSON en runtime; tampoco vincula el aviso a una consulta persistida. | Emitir avisos desde el flujo de recepción validado. Si la entrega pasa a ser un requisito, agregar reintentos durables e idempotencia. |
| Calidad de datos del CMS | El fallback repone campos ausentes, pero no valida el esquema remoto ni sustituye un flujo de revisión de contenido. | Validar por sección al leer y guardar; incorporar versionado si se necesita revertir ediciones. |
| Verificación | El repo tiene ESLint y no incluye una suite de pruebas. La variante EN no tiene URL ni metadata propia en servidor. | Cubrir primero reglas, validación y merge de diccionarios; agregar rutas por idioma si el SEO bilingüe se vuelve prioritario. |

## Arranque local

**Requisitos:** Node.js 24 y npm. El stack declarado está en [`package.json`](package.json): Next.js 16, React 19, TypeScript, Tailwind CSS 4, Redux Toolkit y Firebase. Las interacciones animadas usan Framer Motion y los íconos, Lucide.

```bash
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000). Sin Firebase se puede recorrer la home con contenido local, cambiar idioma y tema, y probar la selección de paquetes. Eso no habilita guardar consultas ni operar el panel. Para análisis estático, `npm run lint`; para ejecutar el artefacto de producción local, `npm run build` seguido de `npm start`.

<details>
<summary><strong>Configurar el panel y el formulario en un entorno de prueba</strong></summary>

Usá un proyecto de Firebase de prueba con Firestore y acceso por correo y contraseña en Firebase Auth. El login por sí solo no otorga permisos de administración: la cuenta debe estar autorizada en las reglas de ese entorno.

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
RESEND_API_KEY=
```

En `.env.local`, las variables `NEXT_PUBLIC_FIREBASE_*` configuran el SDK web; las reglas, no esas variables, protegen los datos. `RESEND_API_KEY` es privada y opcional para probar el guardado: se lee sólo en el servidor y no se versiona.

- **Reglas:** `npm run firebase:login` y `npm run firebase:rules`. Confirmá el proyecto de destino antes de publicar cambios.
- **Carga inicial:** [`npm run firebase:migrate-content`](scripts/migrate-content-to-firestore.mjs) escribe los diccionarios locales en Firestore. Revisá el destino fijado en el script antes de correrlo: no lo infiere del `.env.local`.
- **Deploy:** Netlify publica la app Next.js y ejecuta el handler de notificación. Configurá las variables públicas para el build del entorno correspondiente y, si se usan avisos, la clave privada para el runtime del servidor.

</details>

### Recorrido manual sugerido

- **Sin integraciones:** cambiar ES/EN y claro/oscuro, recargar, seleccionar un paquete y comprobar la precarga en contacto. Abrir una ruta inexistente y volver desde la 404.
- **Con Firebase de prueba:** verificar los errores de campo; enviar datos ficticios; comprobar el guardado, el toast y la recepción en la bandeja. Editar una sección y confirmar que el cambio llega a la home.
- **Con teclado:** recorrer el formulario, abrir el lightbox, cerrarlo con Escape y observar dónde queda el foco.

## Bibliografía técnica

| Referencia primaria | Para profundizar en |
| --- | --- |
| Next.js: [Server y Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) y [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) | Frontera navegador/servidor, composición y endpoints en App Router. |
| Redux Toolkit: [Guía para Next.js](https://redux.js.org/usage/nextjs) y [createAsyncThunk](https://redux-toolkit.js.org/api/createAsyncThunk) | Ciclo de vida del store, hooks tipados y estados de operaciones asíncronas. |
| React: [useSyncExternalStore](https://react.dev/reference/react/useSyncExternalStore) | Suscripción a preferencias externas al árbol de React e hidratación. |
| Firebase: [Listeners de Firestore](https://firebase.google.com/docs/firestore/query-data/listen), [reglas](https://firebase.google.com/docs/firestore/security/get-started) y [reglas para consultas](https://firebase.google.com/docs/firestore/security/rules-query) | Actualización del CMS, limpieza de listeners y límites de acceso. |
| Tailwind CSS: [Theme variables](https://tailwindcss.com/docs/theme) · W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) y [patrón de diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Sistema visual y criterios para revisar teclado, foco y contraste. |
| Netlify: [Next.js](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) · Resend: [Send Email](https://resend.com/docs/api-reference/emails/send-email) | Publicación de la app y contrato del proveedor de notificaciones. |

---

**Fruity Studio** · Hecho en el Chaco. 🍊
