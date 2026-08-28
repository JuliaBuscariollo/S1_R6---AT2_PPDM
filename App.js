import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/home";
import PosicaoGPSScreen from "./src/screens/PosicaoGPS";
import FotoLocalScreen from "./src/screens/FotoLocal";
import RedesWifiScreen from "./src/screens/RedesWifi";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PosicaoGPSScreen"
          component={PosicaoGPSScreen}
          options={{ title: "Localização atual" }}
        />
        <Stack.Screen
          name="FotoLocalScreen"
          component={FotoLocalScreen}
          options={{ title: "Foto do local" }}
        />
        <Stack.Screen
          name="RedesWifiScreen"
          component={RedesWifiScreen}
          options={{ title: "Rede Wi-Fi" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
