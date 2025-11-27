import { FlatList, StyleSheet, View } from 'react-native';
import { FAB, Text, useTheme } from 'react-native-paper';
import { getPokemons } from '../../../actions/pokemons';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { PokeballBg } from '../../components/ui/PokeballBg';
import { globalStyles } from '../../../config/theme/global-theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PokemonCard } from '../../components/pokemons/PokemonCard';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigator/StackNavigator';

interface Props extends StackScreenProps<RootStackParams, 'HomeScreen'> {

}

export const HomeScreen = ({ navigation }: Props) => {
    const { top } = useSafeAreaInsets();
    const theme = useTheme();
    const queryClient = useQueryClient();

    // Queries
    // Manera tradicional de peticion HTTP
    // const { isLoading, data: pokemons = [] } = useQuery({
    //     queryKey: ['pokemons'], // clave para identificar la peticion
    //     queryFn: () => getPokemons(0), // Llamada a funcion para hacer peticion http
    //     staleTime: 1000 * 60 * 5 // cuanto tiempo permanecerá la data en cache 
    // })


    const { isLoading, data, fetchNextPage } = useInfiniteQuery({
        queryKey: ['pokemons', 'infinite'], // clave para identificar la peticion
        initialPageParam: 0, // Pagina inicial
        queryFn: async (params) => {
            const pokemons = await getPokemons(params.pageParam);
            pokemons.forEach((pokemon) => {
                queryClient.setQueryData(['pokemon', pokemon.id], pokemon)
            })
            return pokemons
        }, // Cual es la pagina que se solicita
        getNextPageParam: (lastPage, AllCurrentPages) => AllCurrentPages.length,
        // queryFn: () => getPokemons(0), // Llamada a funcion para hacer peticion http
        staleTime: 1000 * 60 * 5, // cuanto tiempo permanecerá la data en cache 



    })

    return (
        <View style={globalStyles.globalMargin}>
            <PokeballBg style={styles.imgPosition} />

            <FlatList
                onEndReachedThreshold={0.6}
                onEndReached={() => fetchNextPage()}
                data={data?.pages.flat() ?? []}
                keyExtractor={(pokemon, index) => `${pokemon.id}-${index}`}
                numColumns={2}
                style={{ paddingTop: top + 20 }}
                ListHeaderComponent={() => (
                    <Text variant='displayMedium'>Pokedex</Text>
                )}
                renderItem={(item) => (<PokemonCard pokemon={item.item}
                />)}
            />

            <FAB label='Buscar'
                style={[globalStyles.fab, { backgroundColor: theme.colors.primary }]}
                mode='elevated'
                onPress={() => { navigation.push('SearchScreen') }}
                color={theme.dark ? 'black' : 'white'}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    imgPosition: {
        position: 'absolute',
        top: -100,
        right: -100
    }
});