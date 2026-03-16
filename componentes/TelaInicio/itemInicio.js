import { Text, ImageBackground, View } from "react-native";
import estilos from "./estilos";

export default function ItemInicio(props) {
    return (
        <ImageBackground source={props.imagem} style={estilos.cardItem} resizeMode="cover" borderRadius={25}>
            <View style={estilos.viewInterna} onTouchEnd={props.acao}>
                <Text style={estilos.titulo}>{props.titulo}</Text>
            </View>
        </ImageBackground>
    );
}