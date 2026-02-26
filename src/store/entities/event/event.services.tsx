import { APP_API_ROUTE } from "../../../config/api.route";
import { DryMainService } from "../../../core/services/dry-main.service";
import { EventInterface } from "./event.interface";
import { DryResultInterface } from "../../../models/interfaces/dry-result.interface";
import { DryInterceptor } from "../../../core/interceptors/dry.interceptor";

/**
 * ###### SERVICE EVENTS
 */

const API_URL: string = APP_API_ROUTE + "event";

interface LikePayload {
    commentId: string;
    authorId: string;
}

/**
 * Event service
 */
class EventService extends DryMainService<EventInterface> {
    constructor() {
        super(API_URL); // baseUrl pour les actions CRUD classiques
    }

    /**
     * Like un commentaire
     */
    async like({ commentId, authorId }: LikePayload): Promise<DryResultInterface> {
        try {
            const result = await DryInterceptor(`${API_URL}/like`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ commentId, authorId }),
            });

            return result as DryResultInterface;
        } catch (error: any) {
            console.error("Erreur lors du like :", error);
            throw new Error(error.message || "Impossible de liker le commentaire");
        }
    }
}

// Export singleton pour l’utiliser partout
export const eventService = new EventService();