import AsyncStorage from '@react-native-async-storage/async-storage';
import { DryUserInterface } from '../models/interfaces/dry-user.interface';
import {DryAuthInterface} from "../models/interfaces/dry-auth.interface.tsx";

export class DryUserService {
    private static readonly STORAGE_KEY = 'currentUser';

    /**
     * 🔹 Récupère l'objet auth complet depuis le storage
     */
    static async getAuth(): Promise<DryAuthInterface | null> {
        try {
            const stored = await AsyncStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            console.error('[DryUserService] getAuth error:', error);
            return null;
        }
    }

    /**
     * 🔹 Récupère uniquement le user courant
     */
    static async getCurrentUser(): Promise<DryUserInterface | null> {
        try {
            const auth = await this.getAuth();
            return auth?.data ?? null;
        } catch (error) {
            console.error('[DryUserService] getCurrentUser error:', error);
            return null;
        }
    }

    /**
     * 🔹 Sauvegarde l'objet auth complet (login / refresh)
     */
    static async setAuth(auth: DryAuthInterface): Promise<void> {
        try {
            await AsyncStorage.setItem(
                this.STORAGE_KEY,
                JSON.stringify(auth),
            );
        } catch (error) {
            console.error('[DryUserService] setAuth error:', error);
        }
    }

    /**
     * 🔹 Met à jour uniquement le user sans toucher au token
     */
    static async updateUser(user: DryUserInterface): Promise<void> {
        try {
            const auth = await this.getAuth();
            if (!auth) return;

            auth.data = user;
            await this.setAuth(auth);
        } catch (error) {
            console.error('[DryUserService] updateUser error:', error);
        }
    }

    /**
     * 🔹 Supprime l'utilisateur (logout)
     */
    static async clear(): Promise<void> {
        try {
            await AsyncStorage.removeItem(this.STORAGE_KEY);
        } catch (error) {
            console.error('[DryUserService] clear error:', error);
        }
    }
}
