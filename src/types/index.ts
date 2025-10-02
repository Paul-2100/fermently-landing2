export interface Beverage {
  id: number;
  name: string;
  description: string;
  alcoholContent: number; // in percentage
  imageUrl: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  favoriteBeverages: Beverage[];
}