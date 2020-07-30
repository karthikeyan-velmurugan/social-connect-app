import React from "react";
import { View, StatusBar, StyleSheet } from "react-native";

import Header from "../../../components/Media/MediaHeader";
import PhotoGrid from "../../../components/Photo/PhotoGrid";
import Dummy from "../../../data/dummy-data-photo";

const PhotoListScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Header />
      <PhotoGrid poster={Dummy} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
});

export default PhotoListScreen;
