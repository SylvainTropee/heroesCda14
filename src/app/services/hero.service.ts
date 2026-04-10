import {Injectable} from '@angular/core';
import {Hero} from "../models/hero";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class HeroService {

  private heroes: Hero[] // Array<Hero>
  private readonly BASE_URL : string = "https://akabab.github.io/superhero-api/api"

  constructor(private http : HttpClient) {
    this.heroes = [];
  }

  public getAllHeroes() {
    return this.http.get<Hero[]>(`${this.BASE_URL}/all.json`)
  }

  public getHeroById(id: number) {
    return this.heroes.find((hero: Hero) : boolean => hero.id === id)
  }


}
