import { ImageBackground, Text, View } from "react-native";

import fundo from '../../assets/background.png';
import bgFinais from '../../assets/bg_finais.png';
import bgArtilheiros from '../../assets/bg_artilheiros.png';
import bgTitulos from '../../assets/bg_titulos.png';
import ItemInicio from "./itemInicio";
import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaInicio(props) {
    function abrirFinais() {
        props.navigation.navigate("TelaFinais");
    }

    function abrirArtilheiros() {
        props.navigation.navigate("TelaArtilheiros");
    }

    function abrirTitulos() {
        props.navigation.navigate("TelaTitulos");
    }

    return (
        <ImageBackground source={fundo} style={estilos.principal}>

            <Text style={estilosGlobais.titulo}>Brasil nas copas do mundo</Text>

            <View style={estilos.containerItens}>
                <ItemInicio titulo="Finais" imagem={bgFinais} acao={abrirFinais} />
                <ItemInicio titulo="Artilheiros" imagem={bgArtilheiros} acao={abrirArtilheiros} />
                <ItemInicio titulo="Títulos" imagem={bgTitulos} acao={abrirTitulos} />
            </View>

        </ImageBackground>
    );
}