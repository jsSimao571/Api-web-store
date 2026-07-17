import { AddressModel } from "../address/adress";
import { ContactsModel } from "../contact/contact";


export interface ClientModel {
  name: string;
  cpf: string;
  address: AddressModel;
  contact: ContactsModel;
}

export interface Client {
  id: number;
  name: string;
  cpf: string;
  address: AddressModel;
  contact: ContactsModel;
}