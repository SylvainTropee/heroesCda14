import { Component } from '@angular/core';
import {JsonPipe} from "@angular/common";
import {Hero} from "../../models/hero";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-all-heroes',
  standalone: true,
  imports: [
    JsonPipe,
    RouterLink

  ],
  templateUrl: './all-heroes.component.html',
  styleUrl: './all-heroes.component.css'
})
export class AllHeroesComponent {

  public heroes : Hero[] // Array<Hero>

  constructor() {
    this.heroes = []
  }

  addHeroes() {
    this.heroes.push({
      id : 1,
      name: "Hulk",
      image: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/332-hulk.jpg"
    })
    this.heroes.push({
      id : 2,
      name: "Batman",
      image: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/69-batman.jpg"
    })
    this.heroes.push({
      id : 3,
      name: "Buffy",
      image: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/140-buffy.jpg"
    })
  }

}
