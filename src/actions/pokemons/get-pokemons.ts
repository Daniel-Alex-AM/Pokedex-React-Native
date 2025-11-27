import { pokeApi } from "../../config/api/pokeApi";
import type { Pokemon } from "../../domain/entities/pokemon";
import type { PokeAPIPaginatedResponse, PokeAPIPokemon } from "../../infraestructure/interfaces/pokeapi.interface";
import { PokemonMapper } from "../../infraestructure/mappers/pokemon.mapper";

// export const sleep = async () => {
//     return new Promise((resolve) => setTimeout(resolve, 2000))
// }

export const getPokemons = async (page: number, limit: number = 20): Promise<Pokemon[]> => {



    try {
        const url = `/pokemon`
        const { data } = await pokeApi.get<PokeAPIPaginatedResponse>(url, {
            params: {
                offset: page * 10,
                limit: limit
            }
        });

        // Arreglo de promesas, llamadas a URL con GET
        const pokemonPromises = data.results.map((info) => {
            return pokeApi.get<PokeAPIPokemon>(info.url)
        })

        // ejecutar todas las llamadas promises en paralelo, solo estará Ok y terminará cuanto todas se resuelvan
        const pokeApiPokemons = await Promise.all(pokemonPromises);

        const pokemonsPromises = pokeApiPokemons.map((item) => (PokemonMapper.pokeApiPokemonToEntity(item.data)))

        return await Promise.all(pokemonsPromises)

    } catch (error) {
        throw new Error('Error getting pokemons')
    }
}