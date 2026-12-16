import type { EstadoMatricula } from "./types/matricula";

/**
 * Genera un reporte descriptivo según el estado de una matrícula.
 *
 * @param estado - Estado actual de la matrícula.
 * @returns Descripción del estado de la matrícula.
 */
export function generarReporte(estado: EstadoMatricula): string {

    switch (estado.tipo) {

        case "ACTIVA":
            return `Matrícula activa. Asignaturas: ${
                estado.asignaturas.map(asignatura => asignatura.nombre).join(", ") // map() extrae los nombres en un array string[] y join() los convierte en un string.
            }`;

        case "SUSPENDIDA":
            return `Matrícula suspendida. Motivo: ${estado.motivo}`;

        case "FINALIZADA":
            return `Matrícula finalizada. Nota media: ${estado.notaMedia}`;

        // Patrón Análisis exhaustivo con never.
        default: {
            const estadoInesperado: never = estado;
            throw new Error(`Estado de matrícula no reconocido: ${String(estadoInesperado)}`);
        }
    } 

}