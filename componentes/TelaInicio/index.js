import { ImageBackground, Text, View } from "react-native";

import fundo from '../../assets/background.png';
import bgFinais from '../../assets/bg_finais.png';
import bgArtilheiros from '../../assets/bg_artilheiros.png';
import bgTitulos from '../../assets/bg_titulos.png';
import ItemInicio from "./itemInicio";
import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaInicio() {
    return (
        <ImageBackground source={fundo} style={estilos.principal}>

            <Text style={estilosGlobais.titulo}>Brasil nas copas do mundo</Text>
            
            <View style={estilos.containerItens}>
                <ItemInicio titulo="Finais" imagem={bgFinais} />
                <ItemInicio titulo="Artilheiros" imagem={bgArtilheiros} />
                <ItemInicio titulo="Títulos" imagem={bgTitulos} />
            </View>

        </ImageBackground>
    );
}