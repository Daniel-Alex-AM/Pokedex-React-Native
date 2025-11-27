import {
    NavigationContainer,
    DarkTheme as NavigationDarkTheme,
    DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';
import { createContext, PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';
import {
    MD3DarkTheme,
    MD3LightTheme,
    PaperProvider,
    adaptNavigationTheme,
} from 'react-native-paper';

const { LightTheme, DarkTheme } = adaptNavigationTheme({
    reactNavigationLight: NavigationDefaultTheme,
    reactNavigationDark: NavigationDarkTheme,
});

const customFonts = {
    displaySmall: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 20,
    },
    displayMedium: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 24,
    },
    bodyLarge: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 16,
    },
    bodyMedium: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 14,
    },
    bodySmall: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 12,
    },
    labelLarge: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '500' as '500',
        fontSize: 14,
    },
    labelMedium: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 12,
    },
    labelSmall: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 10,
    },
    regular: { fontFamily: 'Nunito-Regular', fontWeight: '400' as '400' },
    medium: { fontFamily: 'Nunito-Medium', fontWeight: '500' as '500' },
    bold: { fontFamily: 'Nunito-Bold', fontWeight: '700' as '700' },
    heavy: { fontFamily: 'Nunito-Heavy', fontWeight: '900' as '900' },
    headlineMedium: {
        fontFamily: 'Nunito-Regular',
        fontWeight: '400' as '400',
        fontSize: 22,
    },
};

const CombinedDefaultTheme = {
    ...MD3LightTheme,
    ...LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        ...LightTheme.colors,
    },
};
const CombinedDarkTheme = {
    ...MD3DarkTheme,
    ...DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        ...DarkTheme.colors,
    },

};

export const MyThemeContext = createContext({
    isDark: false,
    theme: LightTheme
})
export const MyThemeContextProvider = ({ children }: PropsWithChildren) => {
    const colorScheme = useColorScheme();
    const isDarkTheme = colorScheme === 'dark';

    const theme = isDarkTheme ? { ...CombinedDarkTheme, fonts: customFonts } : { ...CombinedDefaultTheme, fonts: customFonts }

    return (
        <PaperProvider theme={theme}>
            <NavigationContainer theme={theme}>
                <MyThemeContext.Provider value={{
                    isDark: isDarkTheme, theme
                }}>
                    {children}
                </MyThemeContext.Provider>
            </NavigationContainer>
        </PaperProvider>
    )
}