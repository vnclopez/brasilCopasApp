import { ImageBackground, Text, View, ScrollView } from "react-native";

import fundo from '../../assets/background.png';
import bgFinais from '../../assets/bg_finais.png';
import bgArtilheiros from '../../assets/bg_artilheiros.png';
import bgTitulos from '../../assets/bg_titulos.png';
import ItemInicio from "./itemInicio";
import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaInicio(props) {

    function abrirTela(tela) {
        props.navigation.navigate(tela);
    }

    return (
        <ImageBackground source={fundo} style={estilos.principal}>

            <ScrollView style={estilos.containerScroll} contentContainerStyle={{ alignItems: 'center' }}>

                <Text style={estilosGlobais.titulo}>Brasil nas copas do mundo</Text>

                <View style={estilos.containerItens}>
                    <ItemInicio titulo="Finais" imagem={bgFinais} acao={() => abrirTela("TelaFinais")} />
                    <ItemInicio titulo="Artilheiros" imagem={bgArtilheiros} acao={() => abrirTela("TelaArtilheiros")} />
                    <ItemInicio titulo="Títulos" imagem={bgTitulos} acao={() => abrirTela("TelaTitulos")} />
                </View>

            </ScrollView>

        </ImageBackground>
    );
}