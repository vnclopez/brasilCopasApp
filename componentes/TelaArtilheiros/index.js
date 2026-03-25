import { ImageBackground, ScrollView, Text, View } from "react-native";
import fundo from '../../assets/background.png';
import ronaldo from '../../assets/artilheiros/ronaldo.png';
import ademir from '../../assets/artilheiros/ademir.png';
import jairzinho from '../../assets/artilheiros/jairzinho.png';
import pele from '../../assets/artilheiros/pele.png';
import vava from '../../assets/artilheiros/vava.png';

import ItemArtilheiros from "./itemArtilheiros";
import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaArtilheiros() {
    return (
        <ImageBackground source={fundo} style={estilos.containerBg}>

            <ScrollView style={estilos.containerScroll} contentContainerStyle={{ alignItems: 'center' }}>

                <Text style={estilosGlobais.titulo}>Artilheiros</Text>

                <View style={estilos.containerItens}>

                    <ItemArtilheiros nome="RONALDO" gols={15} anos="1994 - 1998 - 2002 - 2006" imagem={ronaldo} />

                    <ItemArtilheiros nome="PELÉ" gols={12} anos="1958 - 1962 - 1966 - 1970" imagem={pele} />

                    <ItemArtilheiros nome="ADEMIR" gols={9} anos="1950" imagem={ademir} />

                    <ItemArtilheiros nome="VAVÁ" gols={9} anos="1958 - 1962" imagem={vava} />

                    <ItemArtilheiros nome="JAIRZINHO" gols={9} anos="1966 - 1970 - 1974" imagem={jairzinho} />

                </View>

            </ScrollView>

        </ImageBackground>
    );
}