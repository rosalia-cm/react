/**
 * Representa una asignatura del sistema universitario.
 */
export interface Asignatura {
    readonly id: string; // Inmutable tras la creación.
    nombre: string;
    creditos: number;
    curso: number;
    obligatoria: boolean;
    profesor?: string;  // Propiedad opcional
}