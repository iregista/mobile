import {Draft, PayloadAction} from "@reduxjs/toolkit";
import {CategoryInterface} from "./category.interface.tsx";
import {CategoryState} from "./category.state.tsx";

/**
 * Ajouter un événement temporaire (ex: avant confirmation serveur)
 */
export const addTempCategory = (
    state: Draft<CategoryState>,
    action: PayloadAction<CategoryInterface>
) => {
    state.items.unshift(action.payload);
};