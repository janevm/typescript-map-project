import { faker } from '@faker-js/faker';
import { Mappable } from './CustomMap';

export class User implements Mappable{  //we put export so we can use this class in other files
    name: string;
    location:{
       lat: number;
       lng: number; 
    };
    color: string = 'red';

    constructor(){
        this.name = faker.name.fullName();
        this.location = {
            lat: parseFloat(faker.address.latitude()),
            lng: parseFloat(faker.address.longitude())
        }; //parseFloat is used to convert the string value returned by faker.address.latitude() and faker.address.longitude() into a number
    }

    markerContent(): string {
        return `User Name: ${this.name}`;
    }   
}