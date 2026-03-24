import { StyleSheet } from 'react-native';
import * as Device from 'expo-device';

const isWeb = Device.deviceName === null;

const estilos = StyleSheet.create({
    containerBg: {
        width: '100%',
        alignItems: 'center',
    },
    containerScroll: {
        height: isWeb && '100vh',
        paddingBottom: isWeb && 50,
        width: '100%',
    },
    containerItens: {
        gap: 30,
        paddingBottom: 50,
        width: '90%',
    },
    cardItem: {
        width: '100%',
        minWidth: 300,
        maxWidth: 500,
        height: 180,
        alignSelf: 'center',
    },
    overlay: {
        backgroundColor: '#00000080',
        padding: 15,
        borderRadius: !isWeb && 25,
        flex: 1,
        gap: 15,
    },
    containerSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    sede: {
        color: '#fff',
        fontSize: 22,
    },
    ano: {
        color: '#fff',
        fontSize: 70,
        textAlign: 'center',
    },
    star1: {
        width: 30,
    },
    star2: {
        width: 70
    },
    star3: {
        width: 110
    },
    star4: {
        width: 150
    },
    star5: {
        width: 190
    }
});

export default estilos;
