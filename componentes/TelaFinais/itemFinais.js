import { View, ImageBackground, Text, Image } from "react-native";
import estilos from "./estilos";

export default function ItemFinais(props) {
    return (
        <ImageBackground source={props.imagem} style={estilos.cardItem} resizeMode="cover" borderRadius={25}>

            <View style={estilos.overlay}>
                <Text style={estilos.titulo}>{props.titulo}</Text>

                <View style={estilos.containerResultado}>
                    <Image source={props.bandeiraTimeVencedor} style={estilos.bandeira} />
                    <Text style={estilos.resultado}>{props.resultado}</Text>
                    <Image source={props.bandeiraTimePerdedor} style={estilos.bandeira} />
                </View>
            </View>

        </ImageBackground>
    )
}