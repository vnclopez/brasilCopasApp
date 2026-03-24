import { ImageBackground, Text, View, ScrollView } from "react-native";
import ItemTitulos from "./itemTitulos";

import fundo from '../../assets/background.png';
import uma from '../../assets/1.png';
import duas from '../../assets/2.png';
import tres from '../../assets/3.png';
import quatro from '../../assets/4.png';
import cinco from '../../assets/5.png';
import solna from '../../assets/cidades/solna.png';
import santiago from '../../assets/cidades/santiago.png';
import cidademexico from '../../assets/cidades/cidademexico.png';
import pasadena from '../../assets/cidades/pasadena.png';
import yokohama from '../../assets/cidades/yokohama.png';

import estilosGlobais from '../../assets/estilosGlobais';
import estilos from "./estilos";

export default function TelaTitulos() {
    return (
        <ImageBackground source={fundo} style={estilos.containerBg}>

            <ScrollView style={estilos.containerScroll} contentContainerStyle={{ alignItems: 'center' }}>

                <Text style={estilosGlobais.titulo}>Títulos</Text>

                <View style={estilos.containerItens}>

                    <ItemTitulos sede="Suécia" estrelas={uma} ano="1958" imagem={solna}
                        estiloEstrelas={estilos.star1} />

                    <ItemTitulos sede="Chile" estrelas={duas} ano="1962" imagem={santiago}
                        estiloEstrelas={estilos.star2} />

                    <ItemTitulos sede="México" estrelas={tres} ano="1970" imagem={cidademexico}
                        estiloEstrelas={estilos.star3} />

                    <ItemTitulos sede="EUA" estrelas={quatro} ano="1994" imagem={pasadena}
                        estiloEstrelas={estilos.star4} />

                    <ItemTitulos sede="Japão" estrelas={cinco} ano="2002" imagem={yokohama}
                        estiloEstrelas={estilos.star5} />

                </View>

            </ScrollView>

        </ImageBackground>
    );
}