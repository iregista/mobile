import { createSlice } from '@reduxjs/toolkit';

import { initialCategoryState } from './category.state';
import {buildEventExtraReducers} from "./category.extra-reducer.tsx";
import {
    addTempCategory,
} from './category.reducers';


/**
 * ###### SLICE CATEGORY
 */
const categorySlice = createSlice({
    name: 'category',
    initialState: initialCategoryState,
    reducers: {
        addTempCategory
    },
    extraReducers: builder => {
        // buildEventExtraReducers(builder);
    },
});

// ✅ Export des actions générées pour usage dans les composants
export const {
    addTempCategory: addTempEventAction,
} = categorySlice.actions;

// ✅ Export du reducer pour le store
export default categorySlice.reducer;