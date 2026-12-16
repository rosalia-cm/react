import type { RespuestaAPI } from "../domain/types/respuesta-api.js";
import type { Estudiante } from "../domain/types/estudiante.js";
import type { Asignatura } from "../domain/types/asignatura.js";

/**
 * Simula la obtención de un recurso desde una API.
 *
 * @typeParam T - Tipo de datos solicitados.
 * @param endpoint - Ruta del recurso.
 * @returns Promesa con una respuesta tipada.
 */
export function obtenerRecurso<T>(
    endpoint: string
): Promise<RespuestaAPI<T>> {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            // Validar el endpoint: comprobamos que la ruta no esté vacía.
            if (endpoint.trim() === "") {
                reject(new Error("El endpoint no puede estar vacío."));
                return;
            }
            
            // Record<string, unknown> Representa un objeto cuyas claves son cadenas de texto y cuyos valores pueden ser de cualquier tipo.
            const datosSimulados: Record<string, unknown> = { 
                "/estudiantes": [
                    {
                        id: "EST-001",
                        nombre: "Ana",
                        apellidos: "García",
                        email: "ana@universidad.es",
                        fechaNacimiento: new Date("2002-05-15"),
                        asignaturasMatriculadas: ["ASIG-001"]
                    }
                ] satisfies Estudiante[], // Comprueba que los datos cumplen la estructura de Estudiante[].

                "/asignaturas": [
                    {
                        id: "ASIG-001",
                        nombre: "Programación",
                        creditos: 6,
                        curso: 1,
                        obligatoria: true
                    }
                ] satisfies Asignatura[]
            };

            // Devolver los datos.
            const datos = datosSimulados[endpoint];

            // Comprobar que el recurso existe.
            if (datos === undefined) {
                reject(new Error(`Recurso no encontrado: ${endpoint}`));
                return;
            }

            if (endpoint === "/estudiantes" && !esListaEstudiantes(datos)) {
                reject(new Error("La respuesta de estudiantes no cumple el contrato de datos."));
                return;
            }

            if (endpoint === "/asignaturas" && !esListaAsignaturas(datos)) {
                reject(new Error("La respuesta de asignaturas no cumple el contrato de datos."));
                return;
            }

            // Construir la respuesta.
            const respuesta: RespuestaAPI<T> = {
                codigoEstado: 200,
                exito: true,
                datos: datos as T // Type assertion: le dice al compilador que trate estos datos como si fueran del tipo T. OJO!! TypeScript no comprueba que esa afirmación sea verdadera.
            };

            resolve(respuesta);

        }, 1000); // Simulamos una espera de 1 segundo.

    });
}

// Validaciones en tiempo de ejecución (type guards).

function esListaEstudiantes(datos: unknown): datos is Estudiante[] {

    return Array.isArray(datos) && datos.every((dato: unknown) => {

        if (typeof dato !== "object" || dato === null) {
            return false;
        }

        return "id" in dato
            && typeof dato.id === "string"
            && "nombre" in dato
            && typeof dato.nombre === "string"
            && "apellidos" in dato
            && typeof dato.apellidos === "string"
            && "email" in dato
            && typeof dato.email === "string"
            && "fechaNacimiento" in dato
            && dato.fechaNacimiento instanceof Date
            && "asignaturasMatriculadas" in dato
            && Array.isArray(dato.asignaturasMatriculadas)
            && dato.asignaturasMatriculadas.every(
                (id: unknown) => typeof id === "string"
            );
    });
}

function esListaAsignaturas(datos: unknown): datos is Asignatura[] {

    return Array.isArray(datos) && datos.every((dato: unknown) => {

        if (typeof dato !== "object" || dato === null) {
            return false;
        }

        return "id" in dato
            && typeof dato.id === "string"
            && "nombre" in dato
            && typeof dato.nombre === "string"
            && "creditos" in dato
            && typeof dato.creditos === "number"
            && "curso" in dato
            && typeof dato.curso === "number"
            && "obligatoria" in dato
            && typeof dato.obligatoria === "boolean";
    });
}