import { DryResultsInterface } from "../../models/interfaces/dry-results.interface.tsx";
import { DryResultInterface } from "../../models/interfaces/dry-result.interface.tsx";
import {DryInterceptor} from "../interceptors/dry.interceptor.tsx";

export class DryMainService<T> {
    protected baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    /**
     * get all
     * @param params
     */
    async getAll(params: Record<string, any> = {}): Promise<DryResultsInterface> {
        const query = new URLSearchParams(params).toString();

        console.log("query", query.toString());
        console.log("this.baseUrl", this.baseUrl);
        const result : DryResultInterface | DryResultsInterface = await DryInterceptor(`${this.baseUrl}?${query}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },

        });

        return result as DryResultsInterface;
    }

    /**
     * get one
     * @param id
     */
    async getOne(id: string): Promise<DryResultInterface> {
        const result : DryResultInterface | DryResultsInterface = await DryInterceptor(`${this.baseUrl}/${id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },

        });
        return result as DryResultInterface;
    }

    /**
     * create
     * @param data
     */
    async create(data: T): Promise<DryResultInterface> {
        const result : DryResultInterface | DryResultsInterface = await DryInterceptor(this.baseUrl, {
            method: 'POST',
            body: JSON.stringify(data),
        });
        return result as DryResultInterface;
    }

    /**
     * update
     * @param id
     * @param data
     */
    async update(id: string, data: Partial<T>): Promise<DryResultInterface> {
        const result : DryResultInterface | DryResultsInterface = await DryInterceptor(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
        return result as DryResultInterface;
    }

    /**
     * delete
     * @param id
     */
    async delete(id: string): Promise<DryResultInterface> {
        const result : DryResultInterface | DryResultsInterface = await DryInterceptor(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
        });
        return result as DryResultInterface;
    }
}
