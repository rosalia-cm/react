# Arquitectura final: React y TypeScript

## 1. Introducción

Este documento describe las decisiones de diseño del laboratorio práctico 3 de TypeScript. El proyecto es una interfaz de gestión universitaria creada con **React, TypeScript y Vite**, que reutiliza los modelos de dominio del laboratorio 2. Su objetivo es demostrar cómo el tipado estático contribuye a detectar inconsistencias durante el desarrollo y a facilitar el mantenimiento del código.

La aplicación muestra una tabla de estudiantes, permite editar parcialmente sus datos en memoria y calcula diferencias entre fechas mediante **date-fns**. También incluye la función `generarReporte`, que evalúa los estados de una matrícula.

## 2. Organización del código

Los elementos principales se distribuyen de la siguiente manera:

- `src/domain/types/estudiante.ts`: contrato de datos de `Estudiante`.
- `src/domain/types/asignatura.ts`: contrato de datos de `Asignatura`.
- `src/domain/types/matricula.ts`: interfaces de los estados de matrícula y unión `EstadoMatricula`.
- `src/domain/types/respuesta-api.ts`: interfaz genérica `RespuestaAPI<T>`, reutilizada del módulo anterior.
- `src/domain/generar-reporte.ts`: generación de descripciones de matrícula mediante un `switch` exhaustivo.
- `src/components/DataTable.tsx`: tabla reutilizable con edición temporal de filas.
- `src/utils/fechas.ts`: cálculo de días naturales con `date-fns`.
- `src/App.tsx`: composición de la interfaz, datos de ejemplo y actualización del estado de estudiantes.

Se mantienen separados los **modelos de dominio**, la **presentación** y las **funciones utilitarias**. Esta separación facilita modificar una parte sin tener que reescribir las demás.

## 3. Genéricos y reutilización de componentes

El componente `DataTable<T>` recibe un array `T[]` y una configuración de columnas. Cada columna utiliza `keyof T`, de modo que solo se pueden seleccionar propiedades existentes en la entidad representada.

En la aplicación se utiliza `DataTable<Estudiante>` para mostrar estudiantes. El componente no depende de una interfaz concreta y podría reutilizarse con otras entidades si se proporcionan los datos y columnas correspondientes.

**Ventaja frente a JavaScript:** TypeScript puede detectar durante el desarrollo una columna que haga referencia a una propiedad inexistente o datos que no cumplan el contrato esperado. En JavaScript, esos errores podrían manifestarse al ejecutar o representar la tabla.

## 4. Interfaces y uniones discriminadas

Los modelos `Estudiante` y `Asignatura` se definen con interfaces porque representan entidades con propiedades conocidas. Sus identificadores se declaran `readonly`, y las propiedades opcionales se expresan con `?`.

El tipo `EstadoMatricula` es una **unión discriminada** formada por tres variantes:

- `MatriculaActiva`: `tipo: "ACTIVA"` y un array de asignaturas.
- `MatriculaSuspendida`: `tipo: "SUSPENDIDA"` y un motivo.
- `MatriculaFinalizada`: `tipo: "FINALIZADA"` y una nota media.

La propiedad común `tipo` permite a TypeScript identificar qué estructura corresponde a cada rama de la lógica.

**Ventaja frente a JavaScript:** se evita tratar todos los estados como un objeto ambiguo con propiedades que quizá no existan. El compilador comprueba el acceso a las propiedades según el estado discriminado.

## 5. Análisis exhaustivo mediante `never`

La función `generarReporte(estado: EstadoMatricula): string` utiliza un `switch` con los tres estados definidos. En el bloque `default`, asigna el estado restante a una variable de tipo `never`:

```ts
const estadoInesperado: never = estado;
```

Cuando se contemplan todas las variantes, TypeScript considera que no queda ningún estado posible. Si en el futuro se añade una nueva variante a `EstadoMatricula` sin actualizar el `switch`, la asignación dejará de ser válida y el compilador señalará el caso pendiente.

**Ventaja frente a JavaScript:** el análisis exhaustivo ayuda a detectar omisiones al ampliar el modelo, antes de que un nuevo estado llegue a ejecutarse sin tratamiento específico.

## 6. Tipos de utilidad: `Partial<T>`

La edición de filas de `DataTable<T>` utiliza el estado temporal:

```ts
const [datosEdicion, setDatosEdicion] = useState<Partial<T>>({});
```

`Partial<T>` convierte en opcionales las propiedades de `T` en ese estado temporal. Así, si una persona modifica únicamente el nombre de un estudiante, no es necesario crear un objeto completo con el resto de sus campos.

Al guardar, el componente comunica los cambios a `App` mediante la prop `onGuardar`. `App` crea una nueva versión del estudiante combinando sus datos anteriores con los campos modificados. El botón **Cancelar** descarta el estado temporal.

**Ventaja frente a JavaScript:** TypeScript conserva la relación entre las propiedades editadas y el modelo de la entidad, y puede advertir de claves o tipos incompatibles en el código tipado.

**Alcance actual:** la interfaz de edición implementada utiliza entradas de texto para las columnas editables mostradas. No se ha desarrollado todavía un editor genérico específico para fechas, números o arrays. Los cambios permanecen en el estado de React y se pierden al recargar la página; no existe persistencia de datos.

## 7. Librería externa `date-fns` y tipado estricto

En `src/utils/fechas.ts` se implementa la función:

```ts
calcularDiferenciaDias(fechaInicio: Date, fechaFin: Date): number
```

La función valida las entradas mediante `isValid` y utiliza `differenceInCalendarDays` de `date-fns` para calcular la diferencia en **días naturales**. Si alguna fecha no es válida, lanza un error.

`date-fns` incluye definiciones de tipos, por lo que no es necesario instalar un paquete adicional `@types/date-fns`.

**Ventaja frente a JavaScript:** la firma tipada permite detectar llamadas con argumentos de tipo incorrecto durante el desarrollo. La validación con `isValid` sigue siendo necesaria porque TypeScript no garantiza que un objeto `Date` represente una fecha válida en tiempo de ejecución.

## 8. Verificación realizada

Durante el desarrollo se comprobó que:

- La tabla presenta los estudiantes de prueba.
- Los botones **Editar**, **Guardar** y **Cancelar** funcionan.
- El cálculo entre el 1 y el 10 de diciembre de 2026 devuelve **9 días naturales**.
- `npx tsc --noEmit -p tsconfig.app.json` terminó sin errores.
- `npx tsc --build --noEmit` terminó sin errores, según la comprobación final realizada.

Estas verificaciones respaldan el funcionamiento de los casos probados y la ausencia de errores de tipado detectados por esos comandos. No sustituyen a una batería completa de pruebas automatizadas ni garantizan la ausencia de todos los errores de ejecución.

## 9. Comparación arquitectónica con JavaScript

| Decisión | Aporte de TypeScript | Riesgo que ayuda a reducir |
| --- | --- | --- |
| `DataTable<T>` y `keyof T` | Relacionan datos y columnas con un mismo contrato. | Acceso a propiedades inexistentes. |
| Interfaces de dominio | Expresan propiedades obligatorias, opcionales y de solo lectura. | Objetos con estructura inesperada. |
| Unión discriminada `EstadoMatricula` | Distingue estados mediante un valor literal. | Acceso a datos que no corresponden al estado. |
| `never` en `generarReporte` | Comprueba que se contemplan todas las variantes conocidas. | Olvido de casos al ampliar el modelo. |
| `Partial<T>` | Tipa los cambios parciales de edición. | Actualizaciones con propiedades incompatibles. |
| Firmas tipadas de fechas | Exigen objetos `Date` y retorno `number`. | Uso accidental de argumentos de tipo incorrecto. |

TypeScript realiza comprobaciones **antes de la ejecución**, pero sus tipos no validan automáticamente los datos externos en tiempo de ejecución. Por ello, siguen siendo importantes las validaciones, el tratamiento de errores y las pruebas funcionales.

## 10. Conclusión

El laboratorio demuestra que los genéricos favorecen la reutilización de componentes, las uniones discriminadas modelan estados válidos, `never` permite detectar ramas omitidas y `Partial<T>` facilita una edición parcial tipada. La separación entre componentes, modelos y utilidades mejora la claridad del proyecto.

Frente a una implementación equivalente en JavaScript sin comprobación estática, estas decisiones permiten identificar antes determinadas inconsistencias y hacen más explícitos los contratos del código. Su principal beneficio es **reducir riesgos de errores y facilitar el mantenimiento**, no eliminar por completo los fallos en tiempo de ejecución.
