import { CategoryInterface } from "./category.interface";

/**
 * ###### STATE EVENTS
 */

export interface CategoryState {
    loading: boolean;          // état de chargement global
    loaded: boolean;           // indique si les données ont déjà été chargées au moins une fois
    refreshing: boolean;       // indique si on recharge la première page
    items: CategoryInterface[];   // liste des événements
    error: string | null;      // message d’erreur éventuel
    page: number;              // page courante
    hasMore: boolean;          // indique s’il reste des événements à charger
    rows: number;              // nombre d’éléments par page
    totalItems: number;        // nombre total d’événements
    selectedCategory?: CategoryInterface | null; // ✅ ajout : événement sélectionné
    lastUpdated?: string;      // ✅ ajout : timestamp du dernier refresh
}

export const initialCategoryState: CategoryState = {
    loading: false,
    loaded: false,
    refreshing: false,
    items: [],
    error: null,
    page: 1,
    hasMore: true,
    rows: 10,
    totalItems: 0,
    selectedCategory: null,       // ✅ initialisation
    lastUpdated: undefined,    // ✅ initialisation
};