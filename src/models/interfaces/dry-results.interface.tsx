export interface DryResultsInterface {
    count: number;
    page: number;
    totalRecords: number;
    success: boolean;
    data: any[];
    total?: number;
    message?: string;
}
