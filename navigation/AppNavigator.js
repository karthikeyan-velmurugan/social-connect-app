import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import HelperNavigator, { HelperSideNavigator } from "./HelperNavigator";

const AppNavigator = (props) => {
  return (
    <NavigationContainer>
      <HelperNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;
