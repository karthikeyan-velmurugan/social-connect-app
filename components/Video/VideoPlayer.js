import React from "react";
import { StyleSheet, ImageBackground } from "react-native";
import { Video } from "expo-av";

const VideoPlayer = ({ video, poster, isPlay }) => {
  return isPlay ? (
    <Video
      rate={1.0}
      volume={0.1}
      isMuted={false}
      shouldPlay
      // isLooping
      useNativeControls={false}
      posterSource={poster}
      source={video}
      resizeMode="cover"
      style={styles.media}
    />
  ) : (
    <ImageBackground source={poster} style={styles.media} />
  );
};

const styles = StyleSheet.create({
  media: {
    height: "100%",
  },
});

export default VideoPlayer;
