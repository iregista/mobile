import { useEffect, useState, useCallback } from "react";
import { DryUserService } from "../services/dry-user.service";
import { DryUserInterface } from "../models/interfaces/dry-user.interface";

interface UseCurrentUserResult {
    currentUser: DryUserInterface | null;
    loading: boolean;
    error: unknown;
    refresh: () => Promise<void>;
}

export const useCurrentUser = (): UseCurrentUserResult => {
    const [currentUser, setCurrentUser] = useState<DryUserInterface | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    const fetchUser = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const user = await DryUserService.getCurrentUser();
            setCurrentUser(user);
        } catch (e) {
            console.error("Erreur récupération user courant:", e);
            setError(e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        const load = async () => {
            try {
                setLoading(true);
                const user = await DryUserService.getCurrentUser();
                if (isMounted) {
                    setCurrentUser(user);
                }
            } catch (e) {
                if (isMounted) {
                    setError(e);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        load().then();

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        currentUser,
        loading,
        error,
        refresh: fetchUser,
    };
};
