import { StyleSheet } from "react-native";
import * as Device from "expo-device";

const isWeb = (Device.deviceName === null);

const estilos = StyleSheet.create({
    principal: {
        width: '100%',
        flex: 1,
        alignItems: 'center'
    },
    containerScroll: {
        height: isWeb && '100vh',
        paddingBottom: isWeb && 50,
        width: '100%'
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
        maxWidth: 450,
        flex: 1,        
        height:  190        
    },
    overlay: {
        backgroundColor: '#00000080',
        flex: !isWeb ? 1 : 0,
        flexBasis: 190,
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