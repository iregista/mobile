import { EventInterface } from "./event.interface";

/**
 * ###### STATE EVENTS
 */

export interface EventState {
    loading: boolean;          // état de chargement global
    loaded: boolean;           // indique si les données ont déjà été chargées au moins une fois
    refreshing: boolean;       // indique si on recharge la première page
    items: EventInterface[];   // liste des événements
    userEvents: EventInterface[]; // événements liés à l’utilisateur
    error: string | null;      // message d’erreur éventuel
    page: number;              // page courante
    hasMore: boolean;          // indique s’il reste des événements à charger
    rows: number;              // nombre d’éléments par page
    totalItems: number;        // nombre total d’événements
    selectedEvent?: EventInterface | null; // ✅ ajout : événement sélectionné
    lastUpdated?: string;      // ✅ ajout : timestamp du dernier refresh
}

export const initialEventState: EventState = {
    loading: false,
    loaded: false,
    refreshing: false,
    items: [],
    userEvents: [],
    error: null,
    page: 1,
    hasMore: true,
    rows: 10,
    totalItems: 0,
    selectedEvent: null,       // ✅ initialisation
    lastUpdated: undefined,    // ✅ initialisation
};