import { RootState } from "../../index";
import { EventInterface } from "./event.interface";

/**
 * ###### SELECTOR EVENTS
 */

// Liste brute des événements
export const selectEvents = (state: RootState): EventInterface[] => state.event.items;

// État de chargement
export const selectEventLoading = (state: RootState): boolean => state.event.loading;

// Erreur éventuelle
export const selectEventError = (state: RootState): string | null => state.event.error;

// Nombre total d'événements
export const selectEventTotal = (state: RootState): number => state.event.totalItems;

// Page courante
export const selectEventPage = (state: RootState): number => state.event.page;

// Indique s’il reste des événements à charger (pagination/infinite scroll)
export const selectEventHasMore = (state: RootState): boolean => state.event.hasMore;

// Événements de l’utilisateur connecté
export const selectUserEvents = (state: RootState): EventInterface[] => state.event.userEvents;

// Sélectionner un événement par ID
export const selectEventById = (id: string) => (state: RootState): EventInterface | undefined =>
    state.event.items.find((event: EventInterface) => event._id === id);