import { useState } from 'react';

/**
 * Define la configuración de una columna de la tabla.
 *
 * @template T - Tipo de los objetos que contiene la tabla.
 */
interface Columna<T> {
  clave: keyof T;
  titulo: string;
}

/**
 * Define las propiedades del componente DataTable.
 *
 * @template T - Tipo de los datos de la tabla.
 */
interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];

  onGuardar: (indice: number, cambios: Partial<T>) => void;
}

/**
 * Componente genérico que muestra y permite editar una tabla.
 *
 * Utiliza Partial<T> para almacenar temporalmente
 * únicamente los campos modificados de una fila.
 *
 * @template T - Tipo de los objetos de la tabla.
 * @param props - Propiedades del componente.
 * @returns Elemento JSX que representa la tabla editable.
 */
export function DataTable<T extends object>({
  datos,
  columnas,
  onGuardar
}: DataTableProps<T>) {

  const [filaEditando, setFilaEditando] = useState<number | null>(null); // Índice de la fila que se está editando.
  const [datosEdicion, setDatosEdicion] = useState<Partial<T>>({});  // Estado temporal que almacena los campos modificados.

  /**
   * Inicia la edición de una fila.
   *
   * @param indice - Posición de la fila seleccionada.
   */
  function iniciarEdicion(indice: number): void {
    setFilaEditando(indice);
    setDatosEdicion({});
  }

  /**
   * Actualiza temporalmente una propiedad de la fila.
   *
   * @param clave - Propiedad que se modifica.
   * @param valor - Nuevo valor introducido.
   */
  function modificarCampo(clave: keyof T, valor: string): void {
    setDatosEdicion((anterior) => ({
      ...anterior,
      [clave]: valor
    }));
  }

  /**
   * Guarda los cambios de la fila seleccionada.
   */
  function guardarEdicion(): void {
    if (filaEditando === null) return;

    onGuardar(filaEditando, datosEdicion);

    setFilaEditando(null);
    setDatosEdicion({});
  }

  /**
   * Cancela la edición sin guardar los cambios.
   */
  function cancelarEdicion(): void {
    setFilaEditando(null);
    setDatosEdicion({});
  }

  return (
    <table>
      <thead>
        <tr>
          {columnas.map((columna) => (
            <th key={String(columna.clave)}>
              {columna.titulo}
            </th>
          ))}

          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {datos.map((fila, indice) => (
          <tr key={indice}>

            {columnas.map((columna) => (
              <td key={String(columna.clave)}>

                {filaEditando === indice &&
                columna.clave !== 'id' ? (

                  <input
                    aria-label={columna.titulo}
                    type="text"
                    value={String(
                      datosEdicion[columna.clave] ??
                      fila[columna.clave] ??
                      ''
                    )}
                    onChange={(evento) =>
                      modificarCampo(
                        columna.clave,
                        evento.target.value
                      )
                    }
                  />

                ) : (

                  String(fila[columna.clave] ?? '')

                )}

              </td>
            ))}

            <td>
              {filaEditando === indice ? (
                <>
                  <button type="button" onClick={guardarEdicion}>
                    Guardar
                  </button>

                  <button type="button" onClick={cancelarEdicion}>
                    Cancelar
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => iniciarEdicion(indice)}
                >
                  Editar
                </button>
              )}
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
}