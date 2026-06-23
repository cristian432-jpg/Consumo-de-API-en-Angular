import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Pokemon } from './models/pokemon.model';
import { PokemonService } from './services/pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Consumo de API en Angular';

  // Reemplazar estos datos con los nombres reales del grupo antes de entregar.
  integrantes: string[] = ['Integrante 1', 'Integrante 2', 'Integrante 3'];

  pokemons: Pokemon[] = [];
  loading = true;
  errorMessage = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.loading = true;
    this.errorMessage = '';

    this.pokemonService.getPokemons(12).subscribe({
      next: (data) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No se pudo cargar la informacion de la API. Intenta nuevamente.';
        this.loading = false;
      }
    });
  }
}
