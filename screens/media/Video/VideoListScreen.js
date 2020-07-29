import React from "react";
import { View, StatusBar, StyleSheet } from "react-native";

import Header from "../../../components/Media/MediaHeader";
import VideoGrid from "../../../components/Media/VideoGrid";
import Dummy from "../../../data/dummy-data-media";

const VideoListScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Header />
      <VideoGrid videos={Dummy} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
});

export default VideoListScreen;
