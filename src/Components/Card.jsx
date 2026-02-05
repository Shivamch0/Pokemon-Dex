import { useState, useEffect } from "react";
import axios from "axios";

import style from "./card.module.css";

function Card() {
  const [pokemons, setPokemons] = useState([]);
  const [pokemonDetails, setPokemonDetails] = useState([]);
  const [search, setSearch] = useState("");
  const [reaction, setReaction] = useState("");

  const moodTypeMap = {
  happy: ["fairy", "normal", "electric"],
  hello: ["fairy", "normal", "electric"],
  angry: ["dark", "fighting", "dragon"],
  sleep: ["psychic", "normal"],
  fire: ["fire"],
  water: ["water"],
  grass: ["grass"],
  ice: ["ice"],
  electric : ["electric"],
  ghost : ["ghost"],
  dragon : ["dragon"],
  flying : ["flying"],
};

  const getPokemon = async () => {
    try {
      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=500",
      );
      setPokemons(response.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    (async () => {
      await getPokemon();
    })();
  }, []);

  const anotherPokemon = async (id) => {
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );
      return response.data;
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (pokemons.length === 0) return;

    const fetchDetails = async () => {
      const promises = pokemons.map((poke) => {
        const id = poke.url.split("/")[6];
        return anotherPokemon(id);
      });

      const results = await Promise.all(promises);
      setPokemonDetails(results);
    };

    fetchDetails();
  }, [pokemons]);

  let displayedPokemon = pokemonDetails;

  if (search.trim()) {
    displayedPokemon = displayedPokemon.filter(pokemon => 
      pokemon.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  
if (reaction.trim()) {
  const moods = moodTypeMap[reaction.toLowerCase()];

  if (moods) {
    displayedPokemon = displayedPokemon.filter(pokemon =>
      pokemon.types.some(t => moods.includes(t.type.name))
    );
  }
}

  const handleAudio = (pokemon) => {
    if (!pokemon?.cries?.latest) return;

    const audio = new Audio(pokemon.cries.latest);
    audio.play();
  };

  return (
    <>
      <div className={style.container}>
       <div className={style.inputContainer}>
         <div className={style.input}>
          <input
            type="text"
            placeholder="Enter Something..."
            value={reaction}
            onChange={(e) => setReaction(e.target.value)}
          />
        </div>

        <div className={style.input}>
          <input
            type="text"
            placeholder="Search Your Pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
       </div>

        <div className={style.cardContainer}>
          {displayedPokemon.map((pokemon) => (
            <div
              className={style.card}
              key={pokemon.id}
              onClick={() => handleAudio(pokemon)}
            >
              <div className={style.headingName}>
                <h1>{pokemon.name}</h1>
              </div>

              <div className={style.imageContainer}>
                <img
                  src={pokemon.sprites.other.home.front_default}
                  alt={pokemon.name}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Card;
