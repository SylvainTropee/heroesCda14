import {Injectable} from '@angular/core';
import {Hero} from "../models/hero";
import {HttpClient} from "@angular/common/http";
import {concatMap, map, shareReplay} from "rxjs";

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
    return this.http.get<any>(`${this.BASE_URL}/id/${id}.json`).pipe(
      map(
        data => {
          const hero : Hero = {
            id : data.id,
            name : data.name,
            image : data.images.sm,
            images : data.images
          }
          return hero
        }
      ),
      concatMap(
        data => {
          return this.http.get(`${this.BASE_URL}/id/${data.id}.json`)
        }
      )
    )

  }


}
