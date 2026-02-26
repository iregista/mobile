import AsyncStorage from '@react-native-async-storage/async-storage';
import {DryResultInterface} from "../../models/interfaces/dry-result.interface.tsx";
import {DryResultsInterface} from "../../models/interfaces/dry-results.interface.tsx";
import {URL_API} from "../../config/api.route.tsx";


type ApiResponseType = 'single' | 'list';

interface ApiClientOptions extends RequestInit {
    retry?: number;
    responseType?: ApiResponseType; // 'single' ou 'list'
}

export const DryInterceptor = async (
    endpoint: string,
    options: ApiClientOptions = {}
): Promise<DryResultInterface | DryResultsInterface> => {
    try {
        // Récupération du token depuis le storage
        const token = await AsyncStorage.getItem('token');

        // Headers globaux
        const headers = {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        };

        console.log("rec###", URL_API.baseUrl + endpoint)
        const response = await fetch(`${URL_API.baseUrl}${endpoint}`, {
            ...options,
            headers,
        });

        // Gestion globale des erreurs
        if (response.status === 401) {
            await AsyncStorage.removeItem('token');
            throw new Error('Session expirée, veuillez vous reconnecter.');
        }

        if (response.status === 403) {
            throw new Error("Accès refusé. Vous n'avez pas les droits nécessaires.");
        }

        if (response.status >= 500) {
            console.error('Erreur serveur:', response.status, endpoint);
            if (options.retry && options.retry > 0) {
                return DryInterceptor(endpoint, { ...options, retry: options.retry - 1 });
            }
            throw new Error('Erreur serveur, veuillez réessayer plus tard.');
        }

        // Retourne le type approprié
        const result = await response.json();
        if (options.responseType === 'list') {
            return result as DryResultsInterface;
        }
        return result as DryResultInterface;

    } catch (error: any) {
        console.error('Erreur API:', error.message || error);
        throw error;
    }
};
