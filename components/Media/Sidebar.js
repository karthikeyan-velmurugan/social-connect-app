import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

import Colors from "../../constants/Colors";

const Sidebar = ({ avatar, count }) => {
  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        <View style={styles.user}>
          <Image style={styles.avatar} resizeMode="cover" source={avatar} />
        </View>
      </View>

      <View style={styles.menu}>
        <Image
          style={styles.icon}
          resizeMode="contain"
          source={require("../../assets/icons/like.png")}
        />
        <Text style={styles.count}>{count.like}</Text>
      </View>

      <View style={styles.menu}>
        <Image
          style={styles.icon}
          resizeMode="contain"
          source={require("../../assets/icons/comment.png")}
        />
        <Text style={styles.count}>{count.comment}</Text>
      </View>

      <View style={styles.menu}>
        <Image
          style={styles.icon}
          resizeMode="contain"
          source={require("../../assets/icons/share.png")}
        />
        <Text style={styles.count}>{count.share}</Text>
      </View>

      <View style={styles.menu}>
        <View style={styles.soundBg}>
          <Image style={styles.sound} resizeMode="cover" source={avatar} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 60,
    height: "100%",
    paddingBottom: 65,
    justifyContent: "flex-end",
  },
  menu: {
    margin: 4,
    alignItems: "center",
  },
  user: {
    width: 48,
    height: 48,
    marginBottom: 12,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 48,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  icon: {
    height: 40,
  },
  count: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: "baloo-bold",
    letterSpacing: 0.1,
  },
  soundBg: {
    backgroundColor: Colors.black,
    width: 50,
    height: 50,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  sound: {
    width: 25,
    height: 25,
    borderRadius: 25,
  },
});

export default Sidebar;
