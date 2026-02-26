import { createSlice } from '@reduxjs/toolkit';
import {
    upsertEvent,
    incrementEventParticipantsCount,
    decrementEventParticipantsCount,
    removeEventOptimistic,
    addTempEvent,
    removeTempEvent,
} from './event.reducers';
import { initialEventState } from './event.state';
import {buildEventExtraReducers} from "./event.extra-reducer.tsx";


/**
 * ###### SLICE EVENTS
 */
const eventSlice = createSlice({
    name: 'event',
    initialState: initialEventState,
    reducers: {
        upsertEvent,
        incrementEventParticipantsCount,
        decrementEventParticipantsCount,
        removeEventOptimistic,
        addTempEvent,
        removeTempEvent,
    },
    extraReducers: builder => {
        buildEventExtraReducers(builder);
    },
});

// ✅ Export des actions générées pour usage dans les composants
export const {
    upsertEvent: upsertEventAction,
    incrementEventParticipantsCount: incrementEventParticipantsCountAction,
    decrementEventParticipantsCount: decrementEventParticipantsCountAction,
    removeEventOptimistic: removeEventOptimisticAction,
    addTempEvent: addTempEventAction,
    removeTempEvent: removeTempEventAction,
} = eventSlice.actions;

// ✅ Export du reducer pour le store
export default eventSlice.reducer;