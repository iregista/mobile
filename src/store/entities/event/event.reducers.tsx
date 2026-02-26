import { Draft, PayloadAction, WritableDraft } from "@reduxjs/toolkit";
import { EventState } from "./event.state";
import { EventInterface } from "./event.interface";

/**
 * ###### REDUCER EVENTS
 */

/**
 * Création ou mise à jour d'un événement
 */
export const upsertEvent = (
    state: Draft<EventState>,
    action: PayloadAction<EventInterface>
) => {
    const newEvent = action.payload;

    const existingIndex = state.items.findIndex(e => e._id === newEvent._id);
    if (existingIndex >= 0) {
        state.items[existingIndex] = { ...state.items[existingIndex], ...newEvent };
    } else {
        state.items.unshift(newEvent);
    }

    const userEventIndex = state.userEvents.findIndex(e => e._id === newEvent._id);
    if (userEventIndex >= 0) {
        state.userEvents[userEventIndex] = { ...state.userEvents[userEventIndex], ...newEvent };
    }
};

/**
 * Incrémenter le nombre de participants (ex: lorsqu'une inscription est validée)
 */
export const incrementEventParticipantsCount = (
    state: Draft<EventState>,
    action: PayloadAction<string>
) => {
    const eventId = action.payload;

    const eventIndex = state.items.findIndex(e => e._id === eventId);
    if (eventIndex !== -1) {
        const event: WritableDraft<EventInterface> = state.items[eventIndex];
        event.participantCount = (event.participantCount || 0) + 1;
    }

    const userEventIndex = state.userEvents.findIndex(e => e._id === eventId);
    if (userEventIndex !== -1) {
        const userEvent: WritableDraft<EventInterface> = state.userEvents[userEventIndex];
        userEvent.participantCount = (userEvent.participantCount || 0) + 1;
    }
};

/**
 * Décrémenter le nombre de participants (ex: lorsqu'une désinscription est validée)
 */
export const decrementEventParticipantsCount = (
    state: Draft<EventState>,
    action: PayloadAction<string>
) => {
    const eventId = action.payload;

    const eventIndex = state.items.findIndex(e => e._id === eventId);
    if (eventIndex !== -1) {
        const event: WritableDraft<EventInterface> = state.items[eventIndex];
        event.participantCount = Math.max(0, (event.participantCount || 0) - 1);
    }

    const userEventIndex = state.userEvents.findIndex(e => e._id === eventId);
    if (userEventIndex !== -1) {
        const userEvent: WritableDraft<EventInterface> = state.userEvents[userEventIndex];
        userEvent.participantCount = Math.max(0, (userEvent.participantCount || 0) - 1);
    }
};

/**
 * Suppression optimiste d'un événement
 */
export const removeEventOptimistic = (
    state: Draft<EventState>,
    action: PayloadAction<string>
) => {
    const eventId = action.payload;
    state.items = state.items.filter((event: EventInterface) => event._id !== eventId);
    state.userEvents = state.userEvents.filter(event => event._id !== eventId);
};

/**
 * Ajouter un événement temporaire (ex: avant confirmation serveur)
 */
export const addTempEvent = (
    state: Draft<EventState>,
    action: PayloadAction<EventInterface>
) => {
    state.items.unshift(action.payload);
};

/**
 * Supprimer un événement temporaire
 */
export const removeTempEvent = (
    state: Draft<EventState>,
    action: PayloadAction<string>
) => {
    state.items = state.items.filter(event => !event._id.startsWith(action.payload));
};