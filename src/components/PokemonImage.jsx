import Confetti from "react-confetti";
import { usePokemon } from "../context/PokemonContext";
function PokemonImage() {
  const {
    pokemonSprite,
    isGameOver,
    wrongGuessesCount,
    pokemonName,
    isLoading,
  } = usePokemon();

  const isWin = wrongGuessesCount < 5;

  return (
    <>
      {isGameOver && isWin ? <Confetti /> : null}
      <div className="mx-auto block transition-all space-y-2.5">
        <img
          src={
            isGameOver && pokemonSprite
              ? pokemonSprite
              : "https://png.pngtree.com/png-clipart/20230823/original/pngtree-pokemon-game-symbol-pikachu-play-picture-image_8234794.png"
          }
          alt="A pokemon"
          className="w-60 transition-all duration-300"
        />
        <p
          className={`text-4xl tracking-widest transition-all duration-200 ${
            isGameOver ? "visible" : "invisible"
          }`}
        >
          {pokemonName}
        </p>
      </div>
    </>
  );
}

export default PokemonImage;
