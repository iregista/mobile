import { createAsyncThunk } from '@reduxjs/toolkit';
import { DryResultsInterface } from '../../../models/interfaces/dry-results.interface';
import { DryResultInterface } from '../../../models/interfaces/dry-result.interface';
import { EventInterface } from './event.interface';
import { eventService } from './event.services';

/**
 * ###### ACTIONS EVENTS
 */



/**
 * Récupère tous les événements
 */
export const getEvents = createAsyncThunk<
    { data: EventInterface[]; total: number; page: number; isRefresh: boolean },
    { page?: number; rows?: number; search?: string; fields?:any, category?: any; city?: any; price?: any; date?: any },
    { rejectValue: string }
>(
    'event/getAll',
    async (params : any, { rejectWithValue }) => {
        try {
           // console.log("####AAAAA",params);
            const result: DryResultsInterface = await eventService.getAll(params);
            console.log("### TOTAL",result.totalRecords);
            console.log("### TOTAL ####",result.data[0].qrcode);

            return {
                data: result.data,
                total: result.totalRecords ?? 0,
                page: params.page ?? 1,
                isRefresh: params.page === 1,
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);


/**
 * Récupère un événement par ID
 */
export const getEventById = createAsyncThunk<
    { event: EventInterface },
    { id: string },
    { rejectValue: string }
>(
    'event/getById',
    async ({ id }, { rejectWithValue }) => {
        try {
            const result: DryResultInterface = await eventService.getOne(id);
            return { event: result.data };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

/**
 * Crée un événement
 */
export const createEvent = createAsyncThunk<
    { event: EventInterface },
    EventInterface,
    { rejectValue: string }
>(
    'event/create',
    async (data, { rejectWithValue }) => {
        try {
            const res: DryResultInterface = await eventService.create(data);
            return { event: res.data };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

/**
 * Met à jour un événement
 */
export const updateEvent = createAsyncThunk<
    { event: EventInterface },
    EventInterface,
    { rejectValue: string }
>(
    'event/update',
    async (data, { rejectWithValue }) => {
        try {
            const res: DryResultInterface = await eventService.update(data._id, data);
            return { event: res.data };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

/**
 * Supprime un événement
 */
export const deleteEvent = createAsyncThunk<
    { id: string },
    string,
    { rejectValue: string }
>(
    'event/delete',
    async (id, { rejectWithValue }) => {
        try {
            await eventService.delete(id);
            return { id };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);