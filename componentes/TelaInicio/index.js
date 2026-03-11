import { ImageBackground, Text } from "react-native";

import fundo from '../../assets/background.png';

export default function TelaInicio() {
    return (
        <ImageBackground source={fundo}>
            <Text>Brasil nas copas do mundo</Text>
        </ImageBackground>
    );
}