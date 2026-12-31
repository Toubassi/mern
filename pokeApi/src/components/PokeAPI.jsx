import { useEffect, useState } from "react";

const PokeAPI = (props) => {
  const [pokemon, setPokemon] = useState([]);

  const getPokemon = async () => {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151",
      );
      const data = await response.json();
      setPokemon(data.results);
      console.log(data);
    } catch (err) {
      console.log(err);
    } finally {
      null;
    }
  };

  return (
    <>
      <button onClick={getPokemon}>click</button>
      <table>
        <thead>
          <th>id</th>
          <th>name</th>
        </thead>
        <tbody>
          {pokemon.map((pokemon, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{pokemon.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default PokeAPI;
