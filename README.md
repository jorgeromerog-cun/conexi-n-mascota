# Sistema de Gestión de Veterinaria y Clínicas

Este es un proyecto completo desarrollado con **TypeScript**, **React 18**, **Tailwind CSS v4**, **Node.js** y **Express** empacado con **Vite**.

---

## 🛠️ Lenguajes y Tecnologías Utilizadas

- **Lenguaje Principal:** [TypeScript](https://www.typescriptlang.org/) (tanto en Frontend como Backend).
- **Frontend Framework:** [React 18](https://react.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) + Icons de [Lucide React](https://lucide.dev/)
- **Servidor API:** [Express.js](https://expressjs.com/) sobre Node.js
- **Compilador / Bundler:** [Vite](https://vitejs.dev/) + [esbuild](https://esbuild.github.io/) (para el servidor)
- **Ejecución en Desarrollo:** [tsx](https://github.com/privatenumber/tsx)

---

## 🚀 Guía de Instalación y Ejecución Local

Para ejecutar esta aplicación en tu propia máquina local, sigue estos sencillos pasos:

### 1. Requisitos Previos

Asegúrate de tener instalado en tu equipo:
- **Node.js** versión 18.0 o superior (recomendado Node v20 LTS).
- **npm** (viene incluido con Node.js) o `pnpm` / `yarn`.

Puedes comprobar tu versión ejecutando en tu terminal:
```bash
node -v
npm -v
```

---

### 2. Exportar o Clonar el Proyecto

1. En la interfaz de AI Studio, ve al menú **Settings** (Ajustes).
2. Haz clic en **Export to ZIP** (Descargar archivo comprimido) o **Export to GitHub**.
3. Descomprime la carpeta en tu computadora y abre una terminal en la ruta del proyecto.

---

### 3. Configurar Variables de Entorno

Copia el archivo de ejemplo `.env.example` y crea un archivo `.env`:

**En Linux / Mac / Git Bash:**
```bash
cp .env.example .env
```

**En Windows (CMD / PowerShell):**
```cmd
copy .env.example .env
```

*Nota:* Si utilizas alguna clave o token opcional, puedes configurarla dentro de `.env`.

---

### 4. Instalar Dependencias

Instala todas las librerías necesarias ejecutando:

```bash
npm install
```

---

### 5. Iniciar la Aplicación en Modo Desarrollo

Para iniciar el servidor local con recarga en tiempo real:

```bash
npm run dev
```

Una vez iniciado, abre tu navegador web en:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🗄️ Configuración y Esquema de Base de Datos

Actualmente, el proyecto utiliza una API REST en `server.ts` con almacenamiento en memoria y persisitencia local (`localStorage`) para ejecutarse rápidamente sin requisitos externos.

Si deseas conectarlo a una **Base de Datos relacional** (como **PostgreSQL**, **MySQL** o **SQLite**) de manera local o en producción, a continuación tienes el script SQL con la estructura recomendada de las tablas:

### Script de Creación de Tablas (SQL DDL)

```sql
-- Tabla de Clínicas Veterinarias
CREATE TABLE IF NOT EXISTS clinics (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  ciudad VARCHAR(30) NOT NULL,
  dirección VARCHAR(100) NOT NULL,
  barrios VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Médicos Veterinarios
CREATE TABLE IF NOT EXISTS veterinarians (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(30) NOT NULL,
  last_name VARCHAR(30) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  specialty VARCHAR(50) NOT NULL,
  license VARCHAR(30) NOT NULL,
  clinic_id VARCHAR(50) REFERENCES clinics(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Opciones de Conexión Recomendadas

1. **SQLite (La opción más fácil en local):**
   - Instala `better-sqlite3` o `sqlite3` con `npm install better-sqlite3`.
   - Crea un archivo `database.db` en la raíz del proyecto.
   - En `server.ts`, reemplaza el arreglo en memoria con consultas a `database.db`.

2. **PostgreSQL / MySQL:**
   - Define la variable `DATABASE_URL` en tu archivo `.env`:
     ```env
     DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/nombre_bd
     ```
   - Puedes usar controladores nativos como `pg` o un ORM ligero como **Drizzle ORM** o **Prisma**.

---

## 📦 Comandos Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo (Express + Vite) en el puerto `3000`. |
| `npm run build` | Compila el cliente estático en `dist/` y empaqueta el servidor en `dist/server.cjs`. |
| `npm run start` | Inicia el servidor compilado en modo producción (`node dist/server.cjs`). |
| `npm run lint` | Ejecuta la verificación estática de tipos con TypeScript (`tsc --noEmit`). |

---

## 📂 Estructura del Proyecto

```
├── src/
│   ├── components/         # Componentes de la interfaz de usuario (Veterinarians, Clinics, etc.)
│   ├── App.tsx             # Componente principal de la aplicación
│   ├── main.tsx            # Punto de entrada de React
│   ├── index.css           # Estilos globales y configuración de Tailwind CSS
│   └── types.ts            # Definición de interfaces de TypeScript
├── server.ts               # Servidor de Node.js + Express con integración de Vite
├── vite.config.ts          # Configuración de Vite
├── package.json            # Scripts y dependencias del proyecto
└── README.md               # Instrucciones de uso local
```
