import axios from 'axios';
import { ApiResponseSchema } from '../schemas/api-schema';

export const getErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
            return 'La solicitud tardó demasiado. Inténtalo nuevamente.';
        }

        if (!error.response) {
            return 'No se pudo obtener una respuesta del servidor.';
        }

        const { status, data } = error.response;
        const result = ApiResponseSchema.safeParse(data);

        if (result.success && result.data.message.trim()) {
            return result.data.message;
        }

        switch (status) {
            case 400:
                return 'Revisa los datos enviados.';
            case 401:
                return 'No autorizado. Verifica tus credenciales o sesión.';
            case 403:
                return 'No tienes permiso para realizar esta acción.';
            case 404:
                return 'No se encontró el recurso solicitado.';
            case 409:
                return 'La solicitud entra en conflicto con los datos actuales.';
            case 429:
                return 'Demasiadas solicitudes. Inténtalo más tarde.';
            default:
                return status >= 500
                    ? 'Ocurrió un error en el servidor.'
                    : `La solicitud falló (${status}).`;
        }
    }

    return error instanceof Error && error.message.trim()
        ? error.message
        : 'Ocurrió un error inesperado.';
}