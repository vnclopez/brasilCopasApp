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
        paddingBottom: isWeb && 50,
        width: '100%'
    },
    containerItens: {
        width: '100%',
        alignItems: 'center',
        flex: 1,
        gap: 30,
        paddingBottom: 50,
        width: '90%'
    },
    cardItem: {
        width: '100%',
        minWidth: 320,
        maxWidth: 450,
        height: isWeb && 160
    },
    overlay: {
        backgroundColor: '#00000080',
        paddingHorizontal: 15,
        paddingTop: !isWeb ? 20 : 10,
        paddingBottom: !isWeb ? 30 : 10,
        borderRadius: !isWeb && 25,
        gap: 20,
        flex: isWeb && 1
    },
    titulo: {
        color: '#fff',
        fontSize: 21,
        fontWeight: 500
    },
    containerResultado: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10
    },
    resultado: {
        color: '#fff',
        fontSize: 26,
        fontWeight: 500
    },
    bandeira: {
        width: 110,
        height: 80
    }

});

export default estilos;