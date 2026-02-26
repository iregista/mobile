import {APP_API_ROUTE} from "../../../config/api.route";
import {DryMainService} from "../../../core/services/dry-main.service";
import {CategoryInterface} from "./category.interface";

/**
 * ###### SERVICE CATEGORY
 */

const API_URL: string = APP_API_ROUTE + "category";


/**
 * Category service
 */
class CategoryService extends DryMainService<CategoryInterface> {
    constructor() {
        super(API_URL); // baseUrl pour les actions CRUD classiques
    }


}

// Export singleton pour l’utiliser partout
export const categoryService = new CategoryService();