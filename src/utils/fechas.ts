import { differenceInCalendarDays, isValid } from 'date-fns';

/**
 * Calcula la diferencia en días naturales entre dos fechas.
 *
 * Utiliza la librería externa date-fns para realizar
 * el cálculo sin implementar manualmente operaciones
 * sobre fechas.
 *
 * @param fechaInicio - Fecha inicial del periodo.
 * @param fechaFin - Fecha final del periodo.
 * @returns Diferencia en días naturales. Puede ser negativa.
 * @throws Error si alguna de las fechas no es válida.
 */
export function calcularDiferenciaDias(
    fechaInicio: Date,
    fechaFin: Date
): number {

    if (!isValid(fechaInicio) || !isValid(fechaFin)) {
        throw new Error('Las fechas proporcionadas no son válidas.');
    }

    return differenceInCalendarDays(fechaFin, fechaInicio); 
}
