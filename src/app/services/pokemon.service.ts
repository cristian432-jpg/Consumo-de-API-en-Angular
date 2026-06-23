import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { Pokemon, PokemonDetailResponse, PokemonListResponse } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getPokemons(limit: number = 12): Observable<Pokemon[]> {
    return this.http.get<PokemonListResponse>(`${this.apiUrl}?limit=${limit}`).pipe(
      switchMap((response) => {
        const requests = response.results.map((pokemon) =>
          this.http.get<PokemonDetailResponse>(pokemon.url)
        );
        return forkJoin(requests);
      }),
      map((details) =>
        details.map((pokemon) => ({
          id: pokemon.id,
          name: this.capitalize(pokemon.name),
          image: pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default,
          types: pokemon.types.map((item) => this.capitalize(item.type.name)).join(', ')
        }))
      )
    );
  }

  private capitalize(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
}
