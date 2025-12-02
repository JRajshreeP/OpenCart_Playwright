import {faker} from '@faker-js/faker';

export class RandomDataUtil{

    static getFirstname()
    {
        return faker.person.firstName();
    }

     static getlastName()
    {
        return faker.person.lastName();
    }

     static getFullName()
    {
        return faker.person.fullName();
    }

     static getemail()
    {
        return faker.internet.email();
    }

     static getphoneNum()
    {
        return faker.phone.number();
    }

     static getusername()
    {
        return faker.internet.username();
    }

     static getpassword()
    {
        return faker.internet.password();
    }

     static getCountry()
    {
        return faker.location.country();
    }
}