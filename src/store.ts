import { BehaviorSubject, map } from "rxjs";

export interface Pokemon {
  id: number;
  name: string;
  type: string[];
  hp: number;
  attack: number;
  defense: number;
  abilities: string[];
  isLegendary: boolean;
}

// $ stands for observable
export const rawPokemon$ = new BehaviorSubject<Pokemon[]>([]);

export const pokemonUpdated$ = rawPokemon$.pipe(
  map((pokemons) =>
    pokemons.map((pokemon) => ({
      ...pokemon,
      isLegendary: pokemon.isLegendary,
    })),
  ),
);

fetch("/data/pokemons.json")
  .then((response) => response.json())
  .then((data) => {
    rawPokemon$.next(data.pokemons);
  });
