// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import eventReducer from './entities/event/event.slices.tsx';

// import authReducer from './auth/auth.slice';
// import userReducer from './user/user.slice';

export const store = configureStore({
    reducer: {
        event: eventReducer,

        // auth: authReducer,
        // user: userReducer,
    },
    devTools: true,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;