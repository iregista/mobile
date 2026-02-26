// store/slices/auth.slice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialAuthState} from "./auth.states.tsx";



const authSlice = createSlice({
    name: 'auth',
    initialState: initialAuthState ,  // ✔ correction
    reducers: {
        setUser: (state, action: PayloadAction<DryUserInterface>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.error = null;
        },

        setToken: (state, action: PayloadAction<string>) => {
            state.token = action.payload;
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.token = null;
            state.error = null;
        },

        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },

        updateUserProfile: (state, action: PayloadAction<Partial<DryUserInterface>>) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
            }
        },

        // 🔑 Charger utilisateur + token depuis local storage
        loadUserFromStorage: (
            state,
            action: PayloadAction<{ user: DryUserInterface; token: string }>
        ) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },
    },
});

export const {
    setUser,
    setToken,
    logout,
    setLoading,
    setError,
    updateUserProfile,
    loadUserFromStorage,
} = authSlice.actions;

export default authSlice.reducer;
