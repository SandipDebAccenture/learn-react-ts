import { useEffect } from "react";
import { pokemonUpdated$ } from "./store";
import { of, from, map, filter, take } from "rxjs";

function App() {
  useEffect(() => {
    const sub = pokemonUpdated$
      .pipe(map((pokemon) => pokemon.map((p) => ({ ...p, owner: "Ash" }))))
      .subscribe((pokemons) => {
        console.log(pokemons);
      });
    return () => sub.unsubscribe();
  }, []);

  of(1, 2, 3).subscribe((val) => console.log("of", val));
  from([1, 2, 3]).subscribe((val) => console.log("from", val));
  // interval(1000).subscribe((val) => console.log("interval", val));

  of(1, 2, 3, 4, 5)
    .pipe(take(2))
    .subscribe((val) => console.log("pipe take 2", val));

  of(1, 2, 3, 4, 5)
    .pipe(filter((x) => x % 2 === 0))
    .subscribe((val) => console.log("pipe filter even", val));

  of(1, 2, 3)
    .pipe(map((x) => x * 10))
    .subscribe(console.log);

  return (
    <div>
      <h1>App</h1>
    </div>
  );
}

export default App;
