
import {DryUserInterface} from "../../../models/interfaces/dry-user.interface.tsx";

export interface AuthState {
    user: DryUserInterface | null;
    isAuthenticated: boolean;
    loading?: boolean;
    error: string | null;
    token?: string | null;
}

export const initialAuthState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    token: null,
};
