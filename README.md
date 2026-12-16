# 🎓 Sistema de Gestión Universitaria

**Laboratorio práctico 3 · React + TypeScript**

![React](https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white) ![Oxlint](https://img.shields.io/badge/Oxlint-000000?style=for-the-badge&logo=oxc&logoColor=white)

## 📝 Descripción

Aplicación de ejemplo de gestión universitaria desarrollada para el **laboratorio 3 de la práctica de TypeScript**. Se ha creado con React, TypeScript y Vite, reutilizando los modelos de dominio del laboratorio 2.

El objetivo principal es aplicar **tipado estricto, genéricos, uniones discriminadas, análisis exhaustivo con `never` y tipos de utilidad** en una interfaz de usuario. La aplicación muestra estudiantes de prueba, permite editar algunos de sus datos y calcula la diferencia entre fechas con `date-fns`.

## ✨ Características

- Visualización de estudiantes mediante una tabla genérica `DataTable<T>`.
- Configuración tipada de columnas con `keyof T`.
- Edición de nombre, apellidos y correo electrónico.
- Botones **Editar**, **Guardar** y **Cancelar**.
- Gestión temporal de los campos modificados mediante `Partial<T>` y `useState`.
- Modelos reutilizados de `Estudiante`, `Asignatura` y `EstadoMatricula`.
- Generación de reportes de matrícula con un `switch` y comprobación exhaustiva mediante `never`.
- Cálculo de días naturales entre dos fechas utilizando `date-fns`.
- Comentarios JSDoc en interfaces, funciones y componentes principales.

> **Alcance:** los estudiantes son datos de prueba. Los cambios se mantienen únicamente en el estado de React y se pierden al recargar la página. No se ha implementado una base de datos ni una API REST. La edición mostrada está preparada para campos de texto, no para editar genéricamente fechas, números o arrays.

## 🛠️ Tecnologías

| Tecnología | Uso |
| --- | --- |
| **React** | Componentes e interfaz de usuario. |
| **TypeScript** | Contratos, genéricos y comprobación estática de tipos. |
| **Vite** | Creación del proyecto y servidor de desarrollo. |
| **HTML y CSS** | Estructura y presentación de la interfaz. |
| **date-fns** | Cálculo y validación de fechas. |
| **Node.js y npm** | Entorno de desarrollo y gestión de dependencias. |
| **Git y GitHub** | Control de versiones y repositorio del laboratorio. |
| **Visual Studio Code** | Editor utilizado durante el desarrollo. |
| **Oxlint** | Análisis estático del código para detectar posibles problemas y aplicar reglas de calidad. |

## 🧩 Arquitectura de la aplicación

El código separa los **tipos de dominio**, los **componentes visuales** y las **funciones utilitarias**:

1. **Dominio:** las interfaces `Estudiante` y `Asignatura` definen los datos; `EstadoMatricula` representa los estados válidos de una matrícula.
2. **Lógica de dominio:** `generarReporte()` devuelve una descripción según el estado de matrícula y usa `never` para comprobar que el `switch` cubre todos los casos.
3. **Presentación:** `DataTable<T>` muestra las columnas de cualquier entidad compatible y gestiona la edición temporal con `Partial<T>`.
4. **Estado de la aplicación:** `App.tsx` contiene los estudiantes de prueba, recibe los cambios de la tabla y actualiza el array de forma inmutable.
5. **Utilidades:** `calcularDiferenciaDias()` utiliza `date-fns` sin mezclar el cálculo con la interfaz.

### Tipado y edición

El componente recibe `datos: T[]` y columnas cuyas claves pertenecen a `keyof T`. Cuando se edita una fila, los cambios se almacenan como `Partial<T>`, por lo que no es necesario modificar todos los campos.

```tsx
<DataTable<Estudiante>
  datos={listaEstudiantes}
  columnas={columnas}
  onGuardar={guardarEstudiante}
/>
```

La prop `onGuardar` comunica los cambios al componente principal. El estado se actualiza en React sin modificar directamente el array original.

## 📁 Estructura del proyecto

```text
react/
├── public/
├── src/
│   ├── components/
│   │   └── DataTable.tsx
│   ├── domain/
│   │   ├── types/
│   │   │   ├── asignatura.ts
│   │   │   ├── estudiante.ts
│   │   │   ├── matricula.ts
│   │   │   └── respuesta-api.ts
│   │   └── generar-reporte.ts
│   ├── utils/
│   │   └── fechas.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── docs/
│   └── arquitectura-final.md
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

Los nombres de los archivos de tipos deben coincidir exactamente con sus importaciones, incluidas las mayúsculas y minúsculas.

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js y npm instalados.
- Git, si se va a clonar el repositorio.
- Visual Studio Code u otro editor de código (recomendado).

### 1. Clonar el repositorio

Clona desde GitHub el repositorio **`react`** de esta práctica y entra en la carpeta que contiene `package.json`.

### 2. Instalar las dependencias

```bash
npm install
```

La instalación incluye las dependencias declaradas en `package.json`, entre ellas `date-fns`.

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre en el navegador la dirección local que muestre Vite en la terminal (habitualmente `http://localhost:5173/`).

### 4. Comprobar los tipos

```bash
npx tsc --noEmit -p tsconfig.app.json
```

Para comprobar también las configuraciones incluidas en el proyecto Vite:

```bash
npx tsc --build --noEmit
```

### 5. Generar una compilación de producción

```bash
npm run build
```

La salida de compilación se genera normalmente en `dist/`, carpeta excluida del repositorio mediante `.gitignore`.

## 🧪 Pruebas realizadas

| Comprobación | Resultado |
| --- | --- |
| Visualización de estudiantes de prueba | Correcto |
| Edición de un campo y guardado | Correcto |
| Cancelación de una edición | Correcto |
| Diferencia entre 01/12/2026 y 10/12/2026 | 9 días naturales |
| `npx tsc --noEmit -p tsconfig.app.json` | Sin errores |
| `npx tsc --build --noEmit` | Sin errores |

Estas comprobaciones se realizaron manualmente durante el laboratorio. No se ha incorporado una suite de pruebas automatizadas.

## 📚 Documentación

- [Arquitectura final](docs/arquitectura-final.md): justificación de los genéricos, uniones discriminadas, `never`, `Partial<T>` y ventajas del tipado estático frente a JavaScript.
- Los principales componentes, interfaces y funciones incluyen comentarios **JSDoc** para facilitar su comprensión en el editor.

### Referencias técnicas

- [Documentación de TypeScript](https://www.typescriptlang.org/docs/)
- [Documentación de React](https://react.dev/)
- [Documentación de Vite](https://vite.dev/guide/)
- [Documentación de date-fns](https://date-fns.org/)

---

*Proyecto académico del laboratorio práctico 3 de TypeScript. Rosalía Caneiro Mera · 2026.*
