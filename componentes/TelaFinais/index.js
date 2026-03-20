import { ImageBackground, ScrollView, Text, View } from "react-native";

import fundo from '../../assets/background.png';
import uruguai from '../../assets/bandeiras/uruguai.png';
import brasil from '../../assets/bandeiras/brasil.png';
import chile from '../../assets/bandeiras/chile.png';
import alemanha from '../../assets/bandeiras/alemanha.png';
import franca from '../../assets/bandeiras/franca.png';
import italia from '../../assets/bandeiras/italia.png';
import suecia from '../../assets/bandeiras/suecia.png';
import estadioBrasil from '../../assets/estadios/estadio_brasil.png';
import estadioChile from '../../assets/estadios/estadio_chile.png';
import estadioEua from '../../assets/estadios/estadio_eua.png';
import estadioFranca from '../../assets/estadios/estadio_franca.png';
import estadioJapao from '../../assets/estadios/estadio_japao.png';
import estadioMexico from '../../assets/estadios/estadio_mexico.png';
import estadioSuecia from '../../assets/estadios/estadio_suecia.png';

import ItemFinais from "./itemFinais";

import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaFinais() {
    return (
        <ImageBackground source={fundo} style={estilos.containerBg}>

            <ScrollView style={estilos.containerScroll} contentContainerStyle={{ alignItems: 'center' }}>

                <Text style={estilosGlobais.titulo}>Finais</Text>

                <View style={estilos.containerItens}>
                    <ItemFinais
                        titulo="1950 - Maracanã, Brasil" resultado="2x1"
                        bandeiraTimeVencedor={uruguai} bandeiraTimePerdedor={brasil} imagem={estadioBrasil}
                    />

                    <ItemFinais
                        titulo="1958 - Rasunda, Suécia" resultado="5x2"
                        bandeiraTimeVencedor={brasil} bandeiraTimePerdedor={suecia} imagem={estadioSuecia}
                    />

                    <ItemFinais
                        titulo="1962 - Estadio Nacional, Chile" resultado="3x1"
                        bandeiraTimeVencedor={brasil} bandeiraTimePerdedor={chile} imagem={estadioChile}
                    />

                    <ItemFinais
                        titulo="1970 - Estádio Azteca, México" resultado="4x1"
                        bandeiraTimeVencedor={brasil} bandeiraTimePerdedor={italia} imagem={estadioMexico}
                    />

                    <ItemFinais
                        titulo="1994 - Rose Bowl, EUA" resultado="0x0"
                        bandeiraTimeVencedor={brasil} bandeiraTimePerdedor={italia} imagem={estadioEua}
                    />

                    <ItemFinais
                        titulo="1998 - Stade de France, França" resultado="3x0"
                        bandeiraTimeVencedor={franca} bandeiraTimePerdedor={brasil} imagem={estadioFranca}
                    />

                    <ItemFinais
                        titulo="2002 - Yokohama, Japão" resultado="2x0"
                        bandeiraTimeVencedor={brasil} bandeiraTimePerdedor={alemanha} imagem={estadioJapao}
                    />
                </View>

            </ScrollView>

        </ImageBackground>
    );
}