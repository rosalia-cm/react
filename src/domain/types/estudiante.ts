/**
 * Representa a un estudiante del sistema universitario.
 */
// Usamos interface para modelar entidades de dominio y estructuras de objetos.
export interface Estudiante { 
    readonly id: string; // Inmutable tras la creación.
    nombre: string;
    apellidos: string;
    email: string;
    fechaNacimiento: Date;
    asignaturasMatriculadas: string[];
    telefono?: string; // Propiedad opcional.
}