# Sistema de Gestión Universitaria

Aplicación web para la gestión de alumnos, profesores, materias, inscripciones y notas. Esta versión integra el frontend con una API REST desarrollada en Node.js y una base de datos MySQL, permitiendo realizar operaciones CRUD sobre datos persistidos.

## Tecnologías utilizadas

- **Frontend:** HTML, CSS y JavaScript.
- **Backend:** Node.js, Express y MySQL2.
- **Base de datos:** MySQL.
- **Herramientas:** Visual Studio Code, XAMPP, phpMyAdmin y Thunder Client.

## Estructura del proyecto

El sistema está dividido en tres proyectos independientes que deben ejecutarse en conjunto:

| Proyecto | Función |
|---|---|
| Base de datos | Almacena la información del sistema. |
| API REST | Procesa las solicitudes y se comunica con MySQL. |
| Frontend | Interfaz desde la que el usuario gestiona la información. |

## Instalación y configuración

### 1. Descargar los tres proyectos

Se deben clonar los repositorios en una misma carpeta de trabajo. Por ejemplo:

```text
Sistema-Universidad/
├── base-de-datos/
├── api/
└── frontend/
```

Abrir una terminal y ejecutar:

**Base de datos:**

```bash
git clone https://github.com/macaguirreok/proyecto-base-de-datos.git base-de-datos
```

**API REST:**

```bash
git clone https://github.com/macaguirreok/api-universidad_mejoras-completo.git api
```

**Frontend:**

```bash
git clone https://github.com/macaguirreok/universidad-completo.git front
```

También se puede abrir la carpeta principal desde Visual Studio Code para trabajar con los tres proyectos en el mismo espacio de trabajo.

### 2. Configurar la base de datos

1. Iniciar Apache y MySQL desde XAMPP.
2. Abrir phpMyAdmin desde `http://localhost/phpmyadmin`.
3. Importar el archivo SQL incluido en el repositorio de la base de datos.
4. Verificar que se haya creado correctamente la base de datos `universidad_mejoras`.

La base de datos debe estar activa antes de iniciar la API.

### 3. Configurar y ejecutar la API

Abrir una terminal dentro de la carpeta `api`:

```bash
cd api
npm install
```

Configurar las credenciales de conexión a MySQL en el archivo `.env`, siguiendo las variables que utiliza el proyecto.

Verificar especialmente los datos de conexión:

- Host de MySQL.
- Puerto de MySQL.
- Usuario.
- Contraseña.
- Nombre de la base de datos.

Una vez configurada la conexión, iniciar el servidor utilizando el archivo de entrada de la API. Por ejemplo, si el archivo principal es `src/index.js`:

```bash
node src/index.js
```

La API debe quedar ejecutándose en:

```text
http://localhost:3000
```

### 4. Ejecutar el frontend

Abrir la carpeta `frontend` desde Visual Studio Code.

Ejecutar el archivo principal `index.html` utilizando la extensión **Live Server**.

El frontend realiza las solicitudes HTTP a la API, que procesa las operaciones y consulta o modifica los datos almacenados en MySQL.

Es importante mantener activos XAMPP y el servidor de Node.js mientras se utiliza la aplicación.

## Funcionalidades

El sistema permite gestionar:

- **Alumnos:** alta, consulta, edición y eliminación.
- **Profesores:** alta, consulta, edición y eliminación.
- **Materias:** alta, consulta, edición y eliminación.
- **Inscripciones:** gestión de inscripciones de alumnos a materias.
- **Notas:** registro, consulta, edición y eliminación de calificaciones.

Las operaciones se realizan mediante solicitudes HTTP a la API REST y se reflejan en la base de datos.

## Diferencia con el prototipo anterior

Este proyecto corresponde a la versión integrada y funcional del sistema.

La versión anterior, disponible en [Prototipo Universidad](https://github.com/macaguirreok/prototipoUniversidad), fue desarrollada como una primera aproximación visual. Utilizaba datos hardcodeados directamente en JavaScript y se encuentra publicada en Vercel.

En cambio, esta versión incorpora una API REST y una base de datos MySQL, permitiendo trabajar con información persistente y conectar las tres capas de la aplicación.
