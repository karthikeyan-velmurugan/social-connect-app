import React, { useState } from "react";
import { Dimensions, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import styled from "styled-components/native";
import ViewPager from "@react-native-community/viewpager";

import VideoPlayer from "../../components/Media/VideoPlayer";
import Info from "../../components/Media/Info";
import Sidebar from "../../components/Media/Sidebar";

const VideoGrid = ({ videos }) => {
  const [selected, setSelected] = useState(0);

  return (
    <ViewPager
      style={styles.pager}
      orientation="vertical"
      onPageSelected={(e) => setSelected(e.nativeEvent.position)}
      initialPage={0}
    >
      {videos.map((item, index) => {
        return (
          <View key={index}>
            <VideoPlayer
              video={item.video}
              poster={item.poster}
              isPlay={selected === index}
            />
            <LinearGradient
              style={styles.gradient}
              locations={[0, 0.26, 0.6, 1]}
              colors={[
                "rgba(26,26,26,0.6)",
                "rgba(26,26,26,0)",
                "rgba(26,26,26,0)",
                "rgba(26,26,26,0.6)",
              ]}
            >
              <View style={styles.content}>
                <Info user={item.user} />
                <Sidebar avatar={item.user.avatar} count={item.count} />
              </View>
            </LinearGradient>
          </View>
        );
      })}
    </ViewPager>
  );
};

const styles = StyleSheet.create({
  pager: {
    height: Dimensions.get("window").height,
  },
  gradient: {
    height: "100%",
    justifyContent: "space-between",
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    marginBottom: 75,
  },
});

export default VideoGrid;
