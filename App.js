import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "./screens/Home"
import Details from "./screens/Details"
import { PaperProvider, MD3Colors, MD3DarkTheme } from "react-native-paper";

export default function App() {

  const Stack = createStackNavigator()

  return (
    <PaperProvider theme={MD3DarkTheme}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home}/>
        <Stack.Screen name="Details" component={Details}/>
      </Stack.Navigator>
    </NavigationContainer>
    </PaperProvider>
  );
}