import {Draft} from '@reduxjs/toolkit';
import {getCategories} from './category.actions';
import {CategoryState} from './category.state';
import { CategoryInterface} from './category.interface';
import {DryStoreActionInterface} from "../../../models/interfaces/dry-store-action.interface.tsx";

/**
 * ###### EXTRA REDUCER CATEGORY
 */

export const buildEventExtraReducers = (builder: any) => {
    builder
        //#########################//
        //******* GET_ALL *********//
        //#########################//
        .addCase(getCategories.pending, (state: Draft<CategoryState>, action :DryStoreActionInterface) => {
            const { page } = action.meta.arg;
            state.loading = true;
            state.refreshing = page === 1;
            state.error = null;
        })
        .addCase(getCategories.fulfilled, (state: Draft<CategoryState>, action: DryStoreActionInterface) => {
            const { data, total, page, isRefresh } = action.payload;

            if (isRefresh) {
                state.items = data;
                state.page = 1;
            } else {
                const existingItems = state.items || [];
                const existingIds = new Set(existingItems.map((c) => c._id));
                const uniqueNewItems = data.filter(
                    (c: CategoryInterface) => !existingIds.has(c._id)
                );
                state.items = [...existingItems, ...uniqueNewItems];
                state.page = page;
            }

            state.totalItems = total;
            state.hasMore = state.items.length < total; // ✅ logique corrigée
            state.loading = false;
            state.refreshing = false;
        })
        .addCase(getCategories.rejected, (state: Draft<CategoryState>, action:DryStoreActionInterface) => {
            state.loading = false;
            state.refreshing = false;
            state.error = action.payload as string;
        })

};