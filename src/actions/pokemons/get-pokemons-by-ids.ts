import { pokeApi } from "../../config/api/pokeApi"
import { Pokemon } from "../../domain/entities/pokemon"
import { PokeAPIPokemon } from "../../infraestructure/interfaces/pokeapi.interface"
import { PokemonMapper } from "../../infraestructure/mappers/pokemon.mapper"
import { getPokemonById } from "./get-pokemon-by-id"


export const getPokemonsByIDs = async (ids: number[]): Promise<Pokemon[]> => {

    try {
        const pokemonPromises: Promise<Pokemon>[] = ids.map(id => getPokemonById(id))

        return Promise.all(pokemonPromises);



    } catch (error) {
        throw new Error('Error Get Pokemon By IDs' + ids.join(','))
    }
}
