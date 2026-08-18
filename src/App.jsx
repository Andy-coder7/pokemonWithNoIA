import { useState, useEffect } from 'react'
import './App.css'
import Pokemon from './Pokemon.jsx'

function App() {
  const [pokemon, setPokemon] = useState([])

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=100")
      .then(res => res.json())
      .then(data => setPokemon(data.results))
  }, [])

  return (
    <>
      {pokemon.map(x => (
        <Pokemon key={x.url} url={x.url} name={x.name} />
      ))}
    </>
  )
}

export default App