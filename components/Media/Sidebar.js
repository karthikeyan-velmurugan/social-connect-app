import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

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
        <FontAwesome name="thumbs-up" size={40} color={Colors.white} />
        <Text style={styles.count}>{count.like}</Text>
      </View>

      <View style={styles.menu}>
        <FontAwesome name="commenting" size={40} color={Colors.white} />
        <Text style={styles.count}>{count.comment}</Text>
      </View>

      <View style={styles.menu}>
        <Ionicons name="ios-share-alt" size={40} color={Colors.white} />
        <Text style={styles.count}>{count.share}</Text>
      </View>

      <View style={styles.menu}>
        <Ionicons name="md-download" size={40} color={Colors.white} />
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
    paddingBottom: 15,
    justifyContent: "flex-end",
  },
  menu: {
    margin: 4,
    alignItems: "center",
  },
  user: {
    width: 42,
    height: 42,
    marginBottom: 12,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 42,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  icon: {
    height: 40,
    borderColor: Colors.primary,
  },
  count: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: "baloo-bold",
    letterSpacing: 0.1,
  },
  soundBg: {
    backgroundColor: Colors.black,
    width: 42,
    height: 42,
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
