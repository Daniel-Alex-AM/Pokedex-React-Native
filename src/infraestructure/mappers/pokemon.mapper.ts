import { getColorFromImage } from "../../config/helpers/get-solor";
import type { Pokemon } from "../../domain/entities/pokemon";
import type { PokeAPIPokemon } from "../interfaces/pokeapi.interface";

export class PokemonMapper {
    static async pokeApiPokemonToEntity(data: PokeAPIPokemon): Promise<Pokemon> {

        const sprites = PokemonMapper.getSprites(data);
        const avatar = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`;



        const abilities = data.abilities.map((ability) => { return ability.ability?.name ?? '' })
        const moves = data.moves.map((item) => {
            return {
                name: item.move.name,
                level: item.version_group_details.at(0)?.level_learned_at ?? 9999
            }
        })
        moves.sort((a, b) => a.level - b.level)
        
        const games = data.game_indices.map((item) => {
            return item.version.name
        })
        const stats = data.stats.map((item) => {
            return {
                name: item.stat.name,
                value: item.base_stat
            }
        })
        const color = await getColorFromImage(avatar);



        return {
            id: data.id,
            name: data.name,
            avatar: avatar,
            sprites: sprites,
            types: data.types.map((type) => type.type.name),
            color: color,

            abilities,
            moves,
            games,
            stats
        }
    }


    static getSprites(data: PokeAPIPokemon): string[] {
        const sprites: string[] = [
            data.sprites.front_default,
            data.sprites.back_default,
            data.sprites.front_shiny,
            data.sprites.back_shiny,
        ];

        if (data.sprites.other?.home.front_default)
            sprites.push(data.sprites.other?.home.front_default);
        if (data.sprites.other?.['official-artwork'].front_default)
            sprites.push(data.sprites.other?.['official-artwork'].front_default);
        if (data.sprites.other?.['official-artwork'].front_shiny)
            sprites.push(data.sprites.other?.['official-artwork'].front_shiny);
        if (data.sprites.other?.showdown.front_default)
            sprites.push(data.sprites.other?.showdown.front_default);
        if (data.sprites.other?.showdown.back_default)
            sprites.push(data.sprites.other?.showdown.back_default);

        return sprites;
    }
}

