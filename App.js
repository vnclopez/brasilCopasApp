import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TelaInicio from "./componentes/TelaInicio";
import TelaArtilheiros from "./componentes/TelaArtilheiros";
import TelaFinais from "./componentes/TelaFinais";
import TelaTitulos from "./componentes/TelaTitulos";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>

      <Stack.Navigator>
        <Stack.Screen name="TelaInicio" component={TelaInicio} options={{ title: 'Início' }} />
        <Stack.Screen name="TelaArtilheiros" component={TelaArtilheiros} options={{ title: 'Artilheiros' }} />
        <Stack.Screen name="TelaFinais" component={TelaFinais} options={{ title: 'Finais' }} />
        <Stack.Screen name="TelaTitulos" component={TelaTitulos} options={{ title: 'Títulos' }} />
      </Stack.Navigator>

    </NavigationContainer>
  )

}