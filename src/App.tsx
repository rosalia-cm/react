import './App.css';

import { DataTable } from './components/DataTable';
import type { Estudiante } from './domain/types/estudiante';

import { useState } from 'react';
import { calcularDiferenciaDias } from './utils/fechas';

/**
 * Datos de prueba para mostrar estudiantes en la tabla.
 *
 * Cada objeto debe cumplir con la interfaz Estudiante.
 */
const estudiantes: Estudiante[] = [
  {
    id: "EST001",
    nombre: "Ana",
    apellidos: "García López",
    email: "ana@universidad.es",
    fechaNacimiento: new Date("2002-05-15"),
    asignaturasMatriculadas: ["MAT101", "INF102"],
    telefono: "600123456"
  },
  {
    id: "EST002",
    nombre: "Carlos",
    apellidos: "Pérez Martínez",
    email: "carlos@universidad.es",
    fechaNacimiento: new Date("2001-09-20"),
    asignaturasMatriculadas: ["INF102"]
  },
  {
    id: "EST003",
    nombre: "Lucía",
    apellidos: "Fernández Rodríguez",
    email: "lucia@universidad.es",
    fechaNacimiento: new Date("2003-02-10"),
    asignaturasMatriculadas: ["MAT101", "FIS103"]
  }
];

/**
 * Configuración de las columnas de la tabla.
 *
 * Cada clave debe corresponder a una propiedad
 * existente en la interfaz Estudiante.
 */
const columnas: {
  clave: keyof Estudiante;
  titulo: string;
}[] = [
  { clave: "id", titulo: "ID" },
  { clave: "nombre", titulo: "Nombre" },
  { clave: "apellidos", titulo: "Apellidos" },
  { clave: "email", titulo: "Correo electrónico" }
];

/**
 * Componente principal de la aplicación.
 *
 * Gestiona el listado de estudiantes y permite
 * actualizar sus datos mediante una tabla genérica.
 *
 * @returns Elemento JSX de la aplicación.
 */
function App() {

  // Estado que almacena los estudiantes.
  const [listaEstudiantes, setListaEstudiantes] =
    useState<Estudiante[]>(estudiantes);

  /**
   * Actualiza los datos de un estudiante.
   *
   * @param indice - Posición del estudiante en el array.
   * @param cambios - Propiedades modificadas.
   */
  function guardarEstudiante(
    indice: number,
    cambios: Partial<Estudiante>
  ): void {

    setListaEstudiantes((anteriores) =>
      anteriores.map((estudiante, posicion) =>
        posicion === indice
          ? { ...estudiante, ...cambios } // Combina el estudiante original con las propiedades modificadas.
          : estudiante
      )
    );
  }

  // Fechas de prueba para verificar la función utilitaria.
  const fechaInicio = new Date(2026, 11, 1);
  const fechaFin = new Date(2026, 11, 10);

  const diferenciaDias = calcularDiferenciaDias(
  fechaInicio,
  fechaFin
  );

  return (
    <div>
      <h1>Sistema de Gestión Universitaria</h1>

      <section className="bloque-listado">
        <h2>Listado de estudiantes</h2>

        <DataTable<Estudiante>
          datos={listaEstudiantes}
          columnas={columnas}
          onGuardar={guardarEstudiante}
        />
      </section>

      <section className="bloque-calculo">
        <h2>Cálculo de diferencia entre fechas</h2>
        <p>Fecha de inicio: {fechaInicio.toLocaleDateString('es-ES')}</p>
        <p>Fecha de fin: {fechaFin.toLocaleDateString('es-ES')}</p>
        <p>Diferencia: {diferenciaDias} días</p>
      </section>
    </div>
  );
}

export default App;
