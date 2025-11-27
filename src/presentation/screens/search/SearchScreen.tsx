import { FlatList, View } from 'react-native';
import { ActivityIndicator, Text, TextInput } from 'react-native-paper';
import { globalStyles } from '../../../config/theme/global-theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pokemon } from '../../../domain/entities/pokemon';
import { PokemonCard } from '../../components/pokemons/PokemonCard';
import { useQuery } from '@tanstack/react-query';
import { getPokemonNamesWithID, getPokemonsByIDs } from '../../../actions/pokemons';
import { useMemo, useState } from 'react';
import { FullScreenLoader } from '../../components/ui/FullScreenLoader';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';

export const SearchScreen = () => {
    const { top } = useSafeAreaInsets();
    const [term, setterm] = useState('')
    const { debouncedValue } = useDebouncedValue(term);

    const { isLoading, data: pokemonNameList = [] } = useQuery({
        queryKey: ['pokemons', 'all'],
        queryFn: () => getPokemonNamesWithID()
    })

    // useMemo: Memorizar el procesamiento del listado, si se renderiza el componente, no volver a procesar el contenido del useMemo si el [term] no cambia
    const pokemonNameIDList = useMemo(() => {

        if (!isNaN(Number(debouncedValue))) {
            //SI es numero
            const pokemon = pokemonNameList.find(pokemon => pokemon.id === Number(debouncedValue))
            return pokemon ? [pokemon] : []
        }

        if (debouncedValue.length === 0) return []; //estaod inicial, o persona borró todo
        if (debouncedValue.length < 4) return [];

        return pokemonNameList.filter(pokemon => pokemon.name.includes(debouncedValue.toLowerCase()))


    }, [debouncedValue]);


    const { isLoading: isLoadingPokemons, data: pokemons = [] } = useQuery({
        queryKey: ['pokemons', 'by', pokemonNameIDList],
        queryFn: () => getPokemonsByIDs(pokemonNameIDList.map(item => item.id)),
        staleTime: 1000 * 60 * 5,
    })

    if (isLoading) {
        return (<FullScreenLoader />)
    }

    return (
        <View style={[globalStyles.globalMargin, { paddingTop: top + 10 }]}>
            <TextInput
                placeholder='Buscar Pokemon'
                mode="flat"
                autoFocus
                autoCorrect={false}
                onChangeText={value => setterm(value)}
                value={term}
            />

            {
                isLoadingPokemons && <ActivityIndicator style={{ paddingTop: 10 }} />
            }


            {/* <Text>{JSON.stringify(pokemonNameIDList, null, 2)}</Text> */}

            <FlatList
                ListFooterComponent={<View style={{ height: 100 }} />}

                onEndReachedThreshold={0.6}
                onEndReached={() => { }}
                data={pokemons}
                keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
                numColumns={2}
                style={{ paddingTop: top + 20 }}

                renderItem={(item) => (<PokemonCard pokemon={item.item} />)}
            />
        </View>
    );
};