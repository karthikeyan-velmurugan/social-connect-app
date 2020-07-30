import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import Colors from "../../constants/Colors";

const VideoInfo = ({ user }) => {
  return (
    <View style={styles.container}>
      <View style={styles.user}>
        <Text style={styles.userName}>@{user.username}</Text>
        <Image
          style={styles.checked}
          source={require("../../assets/icons/checked.png")}
        />
      </View>
      <Text style={styles.description}>{user.description}</Text>
      <Text style={styles.music}>
        <Feather name="music" size={13} />
        {user.music}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    //marginTop: 0,
    marginRight: 0,
    // marginBottom: 0,
    marginLeft: 10,
    // margin: "0 0 70px 13px",
  },
  user: {
    flexDirection: "row",
    alignItems: "center",
  },
  userName: {
    fontSize: 17,
    color: Colors.white,
    textShadowColor: Colors.pink,
    textShadowRadius: 2,
    fontFamily: "baloo-bold",
    fontWeight: "bold",
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  checked: {
    width: 18,
    height: 18,
    marginTop: 0,
    marginBottom: 10,
    marginRight: 5,
  },
  description: {
    fontSize: 17,
    color: Colors.white,
    fontFamily: "kefa-regular",
    letterSpacing: -0.2,
    marginTop: 6,
    width: "80%",
  },
  music: {
    fontSize: 15,
    color: Colors.white,
    fontFamily: "baloo-bold",
    marginTop: 10,
    width: "80%",
  },
});

export default VideoInfo;
