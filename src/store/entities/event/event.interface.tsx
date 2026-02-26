import {DryMainModel} from "../../../models/interfaces/dry-main.model.tsx";
import {DryCityInterface} from "../../../models/interfaces/dry-city.interface.tsx";

export interface EventInterface extends DryMainModel {
    image: any;
    cover: any;
    participantNumber: number;
    dateEvent: string;
    codeEvent: string;
    description: string;
    ticketsOptions: any[];
    currency:string,
    isFree: string;
    category: CategoryInterface;
    city : DryCityInterface;


    listedAgo: any;
    baths: any;
    beds: any;
    surface: any;
    address: any;
    period: any;
    price: number;
    featured: any;
    imageUrl: string;
    participantCount : number;
}

export interface EventActionInterface {
    payload: any;
    meta :{
        arg: any
    }
}


export interface EventFilters {
    category: string | null;
    city: string | null;
    price: number | null;
    date: string | null;
}


export interface CategoryInterface {
    _id: string;
    label: string;
}