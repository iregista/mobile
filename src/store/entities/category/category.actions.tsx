import { createAsyncThunk } from '@reduxjs/toolkit';
import { DryResultsInterface } from '../../../models/interfaces/dry-results.interface';
import { DryResultInterface } from '../../../models/interfaces/dry-result.interface';
import {CategoryInterface} from "./category.interface.tsx";
import { categoryService } from './category.services';


/**
 * ###### ACTIONS EVENTS
 */



/**
 * Récupère tous les événements
 */
export const getCategories = createAsyncThunk<
    { data: CategoryInterface[]; total: number; page: number; isRefresh: boolean },
    { page?: number; rows?: number; search?: string; fields?:any, category?: any; city?: any; price?: any; date?: any },
    { rejectValue: string }
>(
    'category/getAll',
    async (params : any, { rejectWithValue }) => {
        try {
            // console.log("####AAAAA",params);
            const result: DryResultsInterface = await categoryService.getAll(params);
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
export const getCategoryById = createAsyncThunk<
    { category: CategoryInterface },
    { id: string },
    { rejectValue: string }
>(
    'category/getById',
    async ({ id }, { rejectWithValue }) => {
        try {
            const result: DryResultInterface = await categoryService.getOne(id);
            return { category: result.data };
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);



