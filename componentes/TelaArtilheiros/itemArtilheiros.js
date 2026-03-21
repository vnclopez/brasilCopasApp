import { View, ImageBackground, Text } from "react-native";
import estilos from "./estilos";

export default function ItemArtilheiros(props) {
    return (
        <ImageBackground source={props.imagem} style={estilos.cardItem} resizeMode="cover" borderRadius={25}>

            <View style={estilos.overlay}>

                <View style={estilos.containerSuperior}>

                    <Text style={estilos.nome}>{props.nome}</Text>

                    <Text style={estilos.gols}>{`${props.gols} GOLS`}</Text>

                </View>

            </View>

            <View style={estilos.containerInferior}>
                <Text style={estilos.anos}>{props.anos}</Text>
            </View>

        </ImageBackground>
    )
}