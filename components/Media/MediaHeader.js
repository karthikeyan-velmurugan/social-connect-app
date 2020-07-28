import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Colors from "../../constants/Colors";

const MediaHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.menu}>Trending</Text>
      <View style={styles.separator} />
      <Text style={styles.menu}>Following</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    //top: 22,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    position: "absolute",
    zIndex: 1,
  },
  menu: {
    color: Colors.white,
    letterSpacing: 0.8,
    marginVertical: 30,
    marginHorizontal: 12,
    fontFamily: "baloo-bold",
    fontSize: 15,
  },
  separator: {
    width: 1,
    height: 13,
    backgroundColor: Colors.white,
    opacity: 0.6,
  },
});

export default MediaHeader;
