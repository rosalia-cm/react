import type { Asignatura } from "./asignatura"; // Cuando trabajamos con Vite no hay que indicar la extensión.

/**
 * Representa una matrícula activa.
 */
// Usamos interface para definir la estructura de un objeto.
// Tagged Unions: todas las interfaces comparten la propiedad "tipo", pero cada una tiene un valor literal diferente.
export interface MatriculaActiva {
    tipo: "ACTIVA"; // Literal type: esta propiedad únicamente puede contener el valor "ACTIVA".
    asignaturas: Asignatura[];
}

/**
 * Representa una matrícula suspendida.
 */
export interface MatriculaSuspendida {
    tipo: "SUSPENDIDA";
    motivo: string;
}

/**
 * Representa una matrícula finalizada.
 */
export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number;
}

/**
 * Representa los posibles estados de una matrícula: ACTIVA, SUSPENDIDA o FINALIZADA.
 */
// Usamos "type alias" para crear una unión de varios tipos.
export type EstadoMatricula =
    | MatriculaActiva
    | MatriculaSuspendida
    | MatriculaFinalizada; 