import {create} from 'zustand'
import axios from 'axios'



export const useAppStore = create((set) => ({
    pokemon: [],
    loading: false,
    error: false,
    pokemonFetch: async () => {
        set({loading: true, error: false})
        try {
            const response = await axios.get("https://pokeapi.co/api/v2/pokemon/")
            const results = response.data.results
            const detailedFetch = results.map((pokemon) => (axios.get(pokemon.url)))
            const detailedFetchAwait = await Promise.all(detailedFetch)
            const detailedResponses = detailedFetchAwait.map((response) => response.data)
            set({pokemon: detailedResponses, loading: false})
            console.log(results);
            console.log(detailedResponses);
        }
        catch (error) {
            set({error: true, loading: false})
        }
    
    }
}))