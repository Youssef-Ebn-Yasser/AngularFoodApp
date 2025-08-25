import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() { }

  getAll():string[]{
    return [
      'assets/images/pizaa/P01.png',
      'assets/images/pizaa/P01.png',
      'assets/images/pizaa/P01.png',
      'assets/images/pizaa/P01.png',
      'assets/images/pizaa/P01.png',
      'assets/images/pizaa/P01.png' ];
  }



}
