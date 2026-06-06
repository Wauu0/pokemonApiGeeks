import { useState, useEffect } from 'react'
import {useAppStore} from "./store/useAppStore"
import './App.css'

function App() {

const pokemon = useAppStore(state => state.pokemon)
const loading = useAppStore(state => state.loading)
const error = useAppStore(state => state.error)
const pokemonFetch = useAppStore(state => state.pokemonFetch)

useEffect(() => {
  pokemonFetch()
}, [pokemonFetch])

  return (
    <>
      <div className="container">
        {loading && <h1>Загрузка.....</h1>}
        {error && <h1>Что то пошло не так</h1>}
        {pokemon.map((pokemon) => (
        <div key={pokemon.id} className="pokemonCard">
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <h1>{pokemon.name}</h1>
        </div>
      ))}
      </div>
    </>
  )
}

export default App
