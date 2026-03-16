import { Text, ImageBackground, Pressable } from "react-native";
import estilos from "./estilos";

export default function ItemInicio(props) {
    return (
        <ImageBackground source={props.imagem} style={estilos.cardItem} resizeMode="cover" borderRadius={25}>
            <Pressable style={estilos.viewInterna} onPress={props.acao}>
                <Text style={estilos.titulo}>{props.titulo}</Text>
            </Pressable>
        </ImageBackground>
    );
}