import { StyleSheet } from "react-native";
import * as Device from "expo-device";

const isWeb = (Device.deviceName === null);

const estilos = StyleSheet.create({
    containerBg: {
        width: '100%',
        alignItems: 'center'
    },
    containerScroll: {
        height: isWeb && '100vh',
        paddingBottom: isWeb && 50
    },
    containerItens: {
        gap: 30,
        paddingBottom: 50
    },
    cardItem: {
        width: '100%',
        minWidth: 320,
        height: 200
    },
    overlay: {
        backgroundColor: '#00000080',
        paddingHorizontal: 15,
        paddingTop: 10,
        borderTopLeftRadius: !isWeb && 25,
        borderTopRightRadius: !isWeb && 25,
        flex: 1
    },
    containerSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
    },
    nome: {
        color: '#fff',
        fontSize: 30
    },
    gols: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 500,
        backgroundColor: '#021148',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 12
    },
    containerInferior: {
        alignItems: 'center',
        backgroundColor: '#00915B',
        borderBottomLeftRadius: !isWeb && 25,
        borderBottomRightRadius: !isWeb && 25,
        paddingVertical: 3
    },
    anos: {
        color: '#fff',
        fontSize: 18,
    },
});

export default estilos;