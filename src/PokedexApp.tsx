import { StackNavigator } from './presentation/navigator/StackNavigator';
import { MyThemeContextProvider } from './presentation/context/ThemeContext';

import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

export const PokedexApp = () => {
    return (
        <QueryClientProvider client={queryClient}>

            <MyThemeContextProvider>
                <StackNavigator />
            </MyThemeContextProvider>
        </QueryClientProvider>
    );
};