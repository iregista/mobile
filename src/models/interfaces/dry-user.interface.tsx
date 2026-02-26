import { PersonInterface } from './person.interface.tsx';

export interface DryUserInterface {

    slug: string;
    _id: string;
    label: string;
    username:string;
    email:string;
    person:PersonInterface;
    isSubscribed?: boolean;

    createdAt: Date; // Date de création du compte
}