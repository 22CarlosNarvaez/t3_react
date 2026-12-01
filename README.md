# 🏦 AURORA BANK
### Plataforma de Banca Digital | Full Stack Application

**Aurora Bank** es una aplicación web de banca digital desarrollada bajo una arquitectura Full Stack, que integra una interfaz gráfica moderna con un backend encargado de gestionar usuarios, autenticación y operaciones administrativas.

El sistema utiliza tecnologías del ecosistema JavaScript, combinando React para el frontend, Node.js y Express para el backend, y MongoDB como sistema de gestión de bases de datos.

El proyecto busca ofrecer una experiencia digital intuitiva, organizada y segura, mediante una arquitectura modular, componentes reutilizables y comunicación entre servicios a través de una API REST.

---

## 📑 Tabla de contenidos

1. [Descripción del proyecto](#-descripción-del-proyecto)
2. [Características principales](#-características-principales)
3. [Interfaz gráfica](#-interfaz-gráfica)
4. [Tecnologías utilizadas](#-tecnologías-utilizadas)
5. [Arquitectura del proyecto](#-arquitectura-del-proyecto)
6. [Estructura de directorios](#-estructura-de-directorios)
7. [Instalación y configuración](#-instalación-y-configuración)
8. [Variables de entorno](#-variables-de-entorno)
9. [Endpoints de la API](#-endpoints-de-la-api)
10. [Acceso de demostración](#-acceso-de-demostración)
11. [Seguridad](#-seguridad)
12. [Datos importantes del autor](#-datos-importantes-del-autor)

---

## 📌 Descripción del proyecto

Aurora Bank es una plataforma de banca digital que integra funcionalidades de gestión de usuarios y visualización de información financiera mediante una aplicación web.

El sistema se encuentra dividido en dos módulos independientes que trabajan conjuntamente:

**Frontend – Interfaz de usuario**

Desarrollado con React y Vite. Se encarga de la presentación visual, navegación, formularios, gestión del estado de autenticación y comunicación con el backend.

**Backend – Lógica del servidor**

Desarrollado con Node.js y Express. Administra las solicitudes HTTP, autentica usuarios, aplica controles de autorización y gestiona la información almacenada en MongoDB.

Ambos módulos se comunican mediante una API REST, utilizando JSON como formato de intercambio de información.

## ✨ Características principales

### 👤 Gestión de usuarios
- Registro de nuevos usuarios.
- Inicio de sesión mediante correo electrónico y contraseña.
- Validación de credenciales.
- Autenticación mediante tokens JWT.
- Consulta de información del usuario autenticado.

### 💳 Gestión de cuentas
- Generación de números de cuenta.
- Visualización del saldo disponible.
- Presentación de información del titular.
- Visualización de información financiera.

### 📊 Panel de usuario
- Dashboard con información general de la cuenta.
- Consulta del saldo disponible.
- Visualización del número de cuenta.
- Presentación de movimientos de ejemplo.
- Acciones rápidas desde la interfaz.

### 🛡️ Panel administrativo
- Visualización de estadísticas generales.
- Consulta de usuarios registrados.
- Búsqueda de usuarios por diferentes criterios.
- Modificación de roles y saldos.
- Eliminación de usuarios.
- Control de acceso según los permisos del usuario.

### 🔐 Seguridad
- Hash de contraseñas mediante bcryptjs.
- Autenticación basada en JSON Web Tokens.
- Protección de rutas mediante middleware.
- Autorización de operaciones administrativas.
- Configuración de CORS.
- Implementación de Helmet.

## 🖥️ Interfaz gráfica

La interfaz de Aurora Bank está diseñada para ofrecer una experiencia visual moderna, intuitiva y organizada.

Se utiliza Material UI para la construcción de componentes gráficos y Emotion para la personalización de estilos.

La aplicación presenta una estructura visual enfocada en facilitar la navegación y el acceso a las diferentes funcionalidades.

### Vistas principales

| Vista | Descripción |
|---|---|
| 🏠 Inicio | Presentación general de la plataforma. |
| 🔑 Login | Formulario de autenticación. |
| 📝 Registro | Creación de nuevas cuentas de usuario. |
| 📊 Dashboard | Panel de información financiera. |
| 🛡️ Administración | Gestión de usuarios y estadísticas. |

### Experiencia de usuario
- Diseño visual moderno.
- Componentes reutilizables.
- Navegación mediante React Router DOM.
- Formularios de autenticación.
- Organización de información mediante tarjetas.
- Adaptación de la interfaz a diferentes dispositivos.

## 🛠️ Tecnologías utilizadas

### Frontend

| Tecnología | Función |
|---|---|
| React 18 | Construcción de interfaces de usuario. |
| Vite 5 | Entorno de desarrollo y compilación. |
| JavaScript ES6+ | Lógica e interactividad. |
| Material UI 5 | Componentes de interfaz gráfica. |
| Emotion | Gestión de estilos CSS-in-JS. |
| React Router DOM | Navegación entre páginas. |
| Plus Jakarta Sans | Tipografía de la aplicación. |

### Backend

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución de JavaScript. |
| Express 4 | Construcción del servidor y API REST. |
| MongoDB | Base de datos NoSQL. |
| Mongoose 8 | Modelado y conexión con MongoDB. |
| JSON Web Token | Autenticación mediante tokens. |
| bcryptjs | Hash de contraseñas. |
| Helmet | Seguridad mediante encabezados HTTP. |
| CORS | Control de solicitudes entre dominios. |
| dotenv | Administración de variables de entorno. |

---

## 🏗️ Arquitectura del proyecto

Aurora Bank utiliza una arquitectura Full Stack organizada en tres capas principales, separando las responsabilidades de presentación, procesamiento y almacenamiento de información.

### Diagrama general de arquitectura

```mermaid
flowchart TB

    USER(["👤 USUARIO"])

    subgraph FRONT["🖥️ CAPA DE PRESENTACIÓN · FRONTEND"]
        direction TB
        REACT["⚛️ React + Vite"]
        PAGES["📄 Páginas y componentes"]
        CONTEXT["🔐 AuthContext"]
        ROUTER["🧭 React Router"]
        CLIENT["📡 Cliente API"]

        REACT --> PAGES
        PAGES --> CONTEXT
        PAGES --> ROUTER
        CONTEXT --> CLIENT
    end

    subgraph BACK["⚙️ CAPA DE NEGOCIO · BACKEND"]
        direction TB
        EXPRESS["🚀 Node.js + Express"]
        ROUTES["🛣️ Rutas REST"]
        AUTH["🔑 Middleware JWT"]
        PERMISSIONS["🛡️ Autorización Admin"]
        LOGIC["⚙️ Lógica de aplicación"]
        MODELS["📦 Modelos Mongoose"]

        EXPRESS --> ROUTES
        ROUTES --> AUTH
        AUTH --> PERMISSIONS
        PERMISSIONS --> LOGIC
        LOGIC --> MODELS
    end

    subgraph DATA["🗄️ CAPA DE DATOS"]
        direction TB
        MONGO[("🍃 MongoDB")]
        USERS["👤 Colección de usuarios"]
        MONGO --- USERS
    end

    USER --> REACT
    CLIENT <-->|"HTTP / JSON"| EXPRESS
    MODELS <-->|"Consultas y operaciones"| MONGO

    classDef user fill:#172554,stroke:#60A5FA,color:#FFFFFF,stroke-width:2px
    classDef frontend fill:#164E63,stroke:#22D3EE,color:#FFFFFF,stroke-width:2px
    classDef backend fill:#312E81,stroke:#818CF8,color:#FFFFFF,stroke-width:2px
    classDef database fill:#14532D,stroke:#4ADE80,color:#FFFFFF,stroke-width:2px

    class USER user
    class REACT,PAGES,CONTEXT,ROUTER,CLIENT frontend
    class EXPRESS,ROUTES,AUTH,PERMISSIONS,LOGIC,MODELS backend
    class MONGO,USERS database
```

### 🔄 Flujo de comunicación

El funcionamiento general de la aplicación sigue este proceso:

1. **Interacción:** el usuario accede a la plataforma desde el navegador.
2. **Presentación:** React muestra las interfaces correspondientes.
3. **Solicitud:** el frontend envía una petición HTTP al backend.
4. **Procesamiento:** Express recibe la solicitud y ejecuta las validaciones correspondientes.
5. **Autenticación:** los middleware verifican la identidad y los permisos cuando corresponde.
6. **Persistencia:** Mongoose interactúa con MongoDB para consultar o modificar información.
7. **Respuesta:** el servidor devuelve los resultados en formato JSON.
8. **Actualización:** React procesa la respuesta y actualiza la interfaz.

### 🔐 Arquitectura de autenticación

```mermaid
flowchart TD
    A(["👤 Usuario"]) --> B["Formulario de Login"]
    B --> C["📡 Solicitud al Backend"]
    C --> D["🔍 Validación de credenciales"]
    D --> E{"¿Credenciales válidas?"}

    E -->|No| F["❌ Error de autenticación"]
    E -->|Sí| G["🔑 Generación de JWT"]

    G --> H["📨 Respuesta al Frontend"]
    H --> I["🔐 Gestión de sesión"]
    I --> J{"¿Rol del usuario?"}

    J -->|Usuario| K["📊 Dashboard"]
    J -->|Administrador| L["🛡️ Panel Admin"]

    F --> B

    classDef start fill:#164E63,stroke:#22D3EE,color:#fff
    classDef process fill:#312E81,stroke:#818CF8,color:#fff
    classDef decision fill:#713F12,stroke:#FACC15,color:#fff
    classDef success fill:#14532D,stroke:#4ADE80,color:#fff
    classDef error fill:#7F1D1D,stroke:#F87171,color:#fff

    class A start
    class B,C,D,G,H,I process
    class E,J decision
    class K,L success
    class F error
```

## 📂 Estructura de directorios

El proyecto está organizado en dos repositorios independientes que conforman una misma solución.

### 1. Frontend — `front-end_banco`

```text
front-end_banco/
│
├── 📁 public/
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── Navbar.jsx
│   │   ├── Logo.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── 📁 context/
│   │   └── AuthContext.jsx
│   │
│   ├── 📁 pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Admin.jsx
│   │   └── AuthLayout.jsx
│   │
│   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── theme.js
│
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

**Responsabilidad:** gestionar la interfaz gráfica, navegación, autenticación del lado del cliente y comunicación con la API.

### 2. Backend — `t3_react`

```text
t3_react/
│
├── 📁 middleware/
│   ├── auth.js
│   └── admin.js
│
├── 📁 models/
│   └── User.js
│
├── 📁 routes/
│   ├── auth.js
│   └── admin.js
│
├── 📁 scripts/
│
├── .env.example
├── package.json
└── server.js
```

**Responsabilidad:** administrar las solicitudes, autenticación, autorización, lógica del servidor y operaciones con la base de datos.

## 🚀 Instalación y configuración

Para ejecutar Aurora Bank localmente, es necesario configurar ambos repositorios.

### Requisitos previos

- Node.js 18 o superior.
- NPM.
- MongoDB Atlas o una instancia local de MongoDB.
- Git.

### 1. Clonar los repositorios

**Frontend:**

```bash
git clone https://github.com/22CarlosNarvaez/front-end_banco.git
```

**Backend:**

```bash
git clone https://github.com/22CarlosNarvaez/t3_react.git
```

### 2. Configurar el Backend

Ingresar al directorio:

```bash
cd t3_react
```

Instalar las dependencias:

```bash
npm install
```

Configurar el archivo `.env` tomando como referencia `.env.example`.

Iniciar el servidor:

```bash
npm run dev
```

### 3. Configurar el Frontend

Abrir una nueva terminal:

```bash
cd front-end_banco
```

Instalar las dependencias:

```bash
npm install
```

Crear el archivo `.env` y configurar la URL del backend:

```env
VITE_API_URL=http://localhost:5000
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

## ⚙️ Variables de entorno

### Backend

| Variable | Descripción |
|---|---|
| PORT | Puerto del servidor. |
| MONGODB_URI | Cadena de conexión a MongoDB. |
| JWT_SECRET | Clave para firmar y verificar tokens. |
| CLIENT_URL | Dirección del frontend permitida por CORS. |
| ADMIN_EMAIL | Correo utilizado para configurar el administrador. |

Ejemplo de configuración:

```env
PORT=5000
MONGODB_URI=tu_conexion_mongodb
JWT_SECRET=tu_clave_secreta
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=tu_correo_administrador
```

### Frontend

```env
VITE_API_URL=http://localhost:5000
```

**Importante:** nunca publiques credenciales, claves privadas ni archivos `.env` en repositorios públicos.

## 🔌 Endpoints de la API

La API REST permite la comunicación entre los módulos frontend y backend.

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registrar un usuario. |
| POST | `/api/auth/login` | Iniciar sesión. |
| GET | `/api/auth/me` | Consultar el usuario autenticado. |

### Administración

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/admin/stats` | Consultar estadísticas generales. |
| GET | `/api/admin/users` | Obtener usuarios registrados. |
| PATCH | `/api/admin/users/:id` | Modificar información de un usuario. |
| DELETE | `/api/admin/users/:id` | Eliminar un usuario. |

Los endpoints administrativos requieren autenticación y permisos de administrador.

## 🔑 Acceso de demostración

La aplicación dispone de un acceso administrativo para visualizar las funcionalidades del panel de administración.

| Campo | Información |
|---|---|
| Tipo de acceso | Administrador |
| Correo electrónico | `carlos@admin.com` |
| Contraseña | '172211carlos' |

🌐 **Acceder a Aurora Bank:** https://front-end-banco-9muc.vercel.app/

> 🔒 Por seguridad, las credenciales completas deben compartirse únicamente por un medio privado y no deben almacenarse en un repositorio público.

## 🔐 Seguridad

Aurora Bank incorpora diferentes mecanismos de seguridad:

- Hash de contraseñas mediante bcryptjs.
- Autenticación basada en JWT.
- Protección de rutas privadas.
- Middleware de autorización administrativa.
- Configuración de CORS.
- Encabezados HTTP de seguridad mediante Helmet.
- Gestión de variables de entorno.

**Nota:** este proyecto tiene fines académicos y demostrativos. No constituye una plataforma bancaria certificada ni debe utilizarse para gestionar dinero real. Las transferencias y movimientos visualizados como ejemplos no representan transacciones financieras reales persistidas.

## 👨‍💻 Datos importantes del autor

### Carlos Narváez

Desarrollador enfocado en la construcción de aplicaciones web mediante tecnologías modernas, con interés en el desarrollo frontend, backend y diseño de soluciones digitales.

**Conocimientos aplicados en el proyecto:**

- Desarrollo de interfaces con React.
- Construcción de API REST con Node.js y Express.
- Gestión de bases de datos con MongoDB.
- Implementación de autenticación y autorización.
- Diseño de interfaces gráficas.
- Arquitectura y organización de aplicaciones Full Stack.
- Integración de servicios frontend y backend.

**Perfil de GitHub:**

[github.com/22CarlosNarvaez](https://github.com/22CarlosNarvaez)

### Repositorios del proyecto

| Módulo | Repositorio |
|---|---|
| 🖥️ Frontend | [front-end_banco](https://github.com/22CarlosNarvaez/front-end_banco) |
| ⚙️ Backend | [t3_react](https://github.com/22CarlosNarvaez/t3_react) |

### 🌐 Aplicación desplegada

<https://front-end-banco-9muc.vercel.app/>

---

<p align="center">

  **🏦 AURORA BANK**

  *Tecnología, innovación y desarrollo de experiencias digitales.*

  Desarrollado por **Carlos Narváez**.

</p>
