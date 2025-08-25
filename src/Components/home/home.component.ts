import { Component, OnInit } from '@angular/core';
import { FoodService } from '../../app/services/food/food.service';
import { NgForOf } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [NgForOf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  foods:String[] = [];
  constructor(private foodService:FoodService){}


  ngOnInit(): void {
    this.foods = this.foodService.getAll();
    console.log(this.foodService.getAll());
  }

}
