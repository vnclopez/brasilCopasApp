import { ImageBackground, Text, View } from "react-native";
import estilosGlobais from '../../assets/estilosGlobais';
import fundo from '../../assets/background.png';

export default function TelaTitulos() {
    return (
        <ImageBackground source={fundo}>

            <Text style={estilosGlobais.titulo}>Títulos</Text>

        </ImageBackground>
    );
}