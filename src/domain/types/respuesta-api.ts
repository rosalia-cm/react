/**
 * Representa una respuesta genérica de una API.
 *
 * @typeParam T - Tipo de los datos devueltos.
 */
export interface RespuestaAPI<T> {

    codigoEstado: number;

    exito: boolean;

    datos: T;  // El payload dependerá del tipo que indiquemos al utilizar la interfaz.

    errores?: string[]; // Lista opcional de mensajes de error.
}