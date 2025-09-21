import GetUserName from "../../components/GetUserName";
import { usePokemon } from "../../context/PokemonContext";
import { useUser } from "../../context/UserContext";
import PokeGuessBody from "../../ui/PokeGuessBody";

function Pokeguess() {
  const { username } = useUser();

  return (
    <div className="start-screen h-full flex justify-center items-center font-pixel tracking-wider w-full">
      {!username && <GetUserName />}
      {username && (
        <div className=" h-full flex flex-col justify-between w-full ">
          <PokeGuessBody />
        </div>
      )}
    </div>
  );
}

export default Pokeguess;
