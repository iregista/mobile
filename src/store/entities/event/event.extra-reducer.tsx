import { Draft, WritableDraft } from '@reduxjs/toolkit';
import { createEvent, deleteEvent, getEvents, updateEvent } from './event.actions';
import { EventState } from './event.state';
import {EventActionInterface, EventInterface} from './event.interface';

/**
 * ###### EXTRA REDUCER EVENTS
 */

export const buildEventExtraReducers = (builder: any) => {
    builder
        //#########################//
        //******* GET_ALL *********//
        //#########################//
        .addCase(getEvents.pending, (state: Draft<EventState>, action :EventActionInterface) => {
            const { page } = action.meta.arg;
            state.loading = true;
            state.refreshing = page === 1;
            state.error = null;
        })
        .addCase(getEvents.fulfilled, (state: Draft<EventState>, action: EventActionInterface) => {
            const { data, total, page, isRefresh } = action.payload;

            if (isRefresh) {
                state.items = data;
                state.page = 1;
            } else {
                const existingItems = state.items || [];
                const existingIds = new Set(existingItems.map((c) => c._id));
                const uniqueNewItems = data.filter(
                    (c: EventInterface) => !existingIds.has(c._id)
                );
                state.items = [...existingItems, ...uniqueNewItems];
                state.page = page;
            }

            state.totalItems = total;
            state.hasMore = state.items.length < total; // ✅ logique corrigée
            state.loading = false;
            state.refreshing = false;
        })
        .addCase(getEvents.rejected, (state: Draft<EventState>, action:EventActionInterface) => {
            state.loading = false;
            state.refreshing = false;
            state.error = action.payload as string;
        })

        //#########################//
        //******* CREATE **********//
        //#########################//
        .addCase(createEvent.pending, (state: WritableDraft<EventState>) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(createEvent.fulfilled, (state: WritableDraft<EventState>, action:EventActionInterface) => {
            // ⚠️ action.payload doit être { event }, pas directement l’objet
            state.items.push(action.payload.event);
            state.loading = false;
        })
        .addCase(createEvent.rejected, (state: WritableDraft<EventState>, action:EventActionInterface) => {
            state.error = (action.payload as string) || 'Erreur lors de la création';
            state.loading = false;
        })

        //#########################//
        //******* UPDATE **********//
        //#########################//
        .addCase(updateEvent.pending, (state: WritableDraft<EventState>) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(updateEvent.fulfilled, (state: WritableDraft<EventState>, action:EventActionInterface) => {
            // ⚠️ action.payload doit être { event }, pas { id }
            const updatedEvent = action.payload.event;
            const index = state.items.findIndex((p) => p._id === updatedEvent._id);
            if (index !== -1) state.items[index] = updatedEvent;
            state.loading = false;
        })
        .addCase(updateEvent.rejected, (state: WritableDraft<EventState>, action:EventActionInterface) => {
            state.error = (action.payload as string) || 'Erreur lors de la mise à jour';
            state.loading = false;
        })

        //#########################//
        //******* DELETE **********//
        //#########################//
        .addCase(deleteEvent.pending, (state: WritableDraft<EventState>) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(deleteEvent.fulfilled, (state: Draft<EventState>, action : EventActionInterface) => {
            // ⚠️ action.payload doit être { id }
            const { id } = action.payload;
            state.items = state.items.filter((el) => el._id !== id);
            state.loading = false;
        })
        .addCase(deleteEvent.rejected, (state: WritableDraft<EventState>, action : any) => {
            state.error = (action.payload as string) || 'Erreur lors de la suppression';
            state.loading = false;
        });
};