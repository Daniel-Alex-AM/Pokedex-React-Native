import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    ImageStyle,
    StyleProp,
    View,
} from 'react-native';
import { useAnimation } from '../../hooks/useAnimation';

interface Props {
    uri: string;
    style?: StyleProp<ImageStyle>;
}

export const FadeInImage = ({ uri, style }: Props) => {
    const { animatedOpacity, fadeIn } = useAnimation();
    const [isLoading, setIsLoading] = useState(true);

    const isDispossed = useRef(false)

    // No provoca rerenders
    useEffect(() => {

        // funcion cleanup, cuando el componente no existe mas
        return () => {
            isDispossed.current = true
        }
    }, [])

    // Cuando termine de cargar la imagen, puede que ya no existe en pantalla y el componente este destruido
    // Esto lo controla, el useEffect pone true isDispossed y aqui si es true NO hace fade in ni actualiza el isloading

    const onLoadEnd = () => {
        if (isDispossed.current) return 

        // Si termina de cargar Y sigue vivo el componente
        fadeIn({});
        setIsLoading(false);
    }

    return (
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            {isLoading && (
                <ActivityIndicator
                    style={{ position: 'absolute' }}
                    color="grey"
                    size={30}
                />
            )}

            <Animated.Image
                source={{ uri }}
                onLoadEnd={() => {
                    onLoadEnd();
                }}
                style={[style, { opacity: animatedOpacity, resizeMode: 'contain' }]}
            />
        </View>
    );
};