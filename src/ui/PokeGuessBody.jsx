import ScoreBar from "../components/ScoreBar";
import Keyboard from "../components/Keyboard";
import PokemonImage from "../components/PokemonImage";
import GuessTiles from "../components/GuessTiles";
import Hint from "../components/Hint";
import { PokemonProvider } from "../context/PokemonContext";

function PokeGuessBody() {
  return (
    <>
      <PokemonProvider>
        <ScoreBar />
        <PokemonImage />
        <Hint />
        <GuessTiles />
        <Keyboard />
      </PokemonProvider>
    </>
  );
}

export default PokeGuessBody;
