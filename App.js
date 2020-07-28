import React, { useState } from "react";
import * as Font from "expo-font";
import { AppLoading } from "expo";
import { enableScreens } from "react-native-screens";

import AppNavigator from "./navigation/AppNavigator";

enableScreens();

const fetchFonts = () => {
  return Font.loadAsync({
    "baloo-bold": require("./assets/fonts/Baloo.ttf"),
    "kefa-regular": require("./assets/fonts/Kefa.ttf"),
  });
};

export default function App() {
  const [fontLoaded, setFontLoaded] = useState(false);

  if (!fontLoaded) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => {
          setFontLoaded(true);
        }}
        onError={(err) => console.log(err)}
      />
    );
  }
  console.log(fontLoaded);
  return <AppNavigator />;
}
