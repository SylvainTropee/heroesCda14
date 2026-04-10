import {Component} from '@angular/core';
import {JsonPipe} from "@angular/common";
import {Hero} from "../../models/hero";
import {RouterLink} from "@angular/router";
import {HeroService} from "../../services/hero.service";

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

  public heroes: Hero[] // Array<Hero>

  constructor(private heroService: HeroService) {
    this.heroes = []
  }

  addHeroes() {
    this.heroService.getAllHeroes().subscribe(
      (heroes: Hero[]) => this.heroes = heroes
    )
  }

}
