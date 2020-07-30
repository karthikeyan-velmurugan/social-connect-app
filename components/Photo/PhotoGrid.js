import React, { useState } from "react";
import { Image, Dimensions, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import ViewPager from "@react-native-community/viewpager";

import PhotoInfo from "./PhotoInfo";
import Sidebar from "../Media/Sidebar";

const PhotoGrid = ({ poster }) => {
  const [selected, setSelected] = useState(0);

  return (
    <ViewPager
      style={styles.pager}
      orientation="vertical"
      onPageSelected={(e) => setSelected(e.nativeEvent.position)}
      initialPage={0}
    >
      {poster.map((item, index) => {
        return (
          <View key={index}>
            <Image source={item.poster} style={styles.media} />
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
                <PhotoInfo user={item.user} />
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
    width: "100%",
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

export default PhotoGrid;
