import { StyleSheet } from "react-native";
import * as Device from "expo-device";

const isWeb = (Device.deviceName === null);

const estilos = StyleSheet.create({
    principal: {
        width: '100%',
        flex: 1,
        alignItems: 'center',
    },
    containerItens: {
        width: '90%',
        alignItems: 'center',
        flex: 1,
        gap: 30,
        paddingBottom: 50
    },
    cardItem: {
        width: '100%',
        maxWidth: 360,
        flex: 1,
        height: isWeb && '20vh',
        maxHeight: !isWeb && 225
    },
    viewInterna: {
        backgroundColor: '#00000080',
        flex: !isWeb ? 1 : 0,
        flexBasis: isWeb && '20vh',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: !isWeb && 25
    },
    titulo: {
        color: '#fff',
        fontSize: 45,
        textTransform: 'uppercase',
        width: '100%',
        textAlign: 'center',
        fontWeight: 500
    }
});

export default estilos;