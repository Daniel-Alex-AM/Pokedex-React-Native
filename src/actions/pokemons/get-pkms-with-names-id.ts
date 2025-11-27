import { pokeApi } from "../../config/api/pokeApi";
import { PokeAPIPaginatedResponse } from "../../infraestructure/interfaces/pokeapi.interface";

export const getPokemonNamesWithID = async() => {
    const url = `/pokemon?limit=1000`;
    const {data} = await pokeApi.get<PokeAPIPaginatedResponse>(url);

    return data.results.map((info)=>({
        id: Number(info.url.split('/').at(6)),
        name: info.name
    }))
}