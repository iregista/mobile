import {DryUserInterface} from "./dry-user.interface.tsx";

export interface DryMainModel {
    _id: string;
    id: number;
    label: string;
    slud: string;
    search: string;
    status: string;
    createdAt : string;
    updatedAt: string;
    deletedAt: string;
    createdBy: DryUserInterface;
    updatedBy: DryUserInterface;
    deletedBy: DryUserInterface;

}