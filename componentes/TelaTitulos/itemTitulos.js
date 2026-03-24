import { View, ImageBackground, Text, Image } from "react-native";
import estilos from "./estilos";

export default function ItemTitulos(props) {

    return (
        <ImageBackground source={props.imagem} style={estilos.cardItem} resizeMode="cover" borderRadius={25}>

            <View style={estilos.overlay}>

                <View style={estilos.containerSuperior}>

                    <Text style={estilos.sede}>{props.sede}</Text>

                    <Image source={props.estrelas} style={props.estiloEstrelas} />

                </View>

                <Text style={estilos.ano}>{props.ano}</Text>

            </View>

        </ImageBackground>
    )
}