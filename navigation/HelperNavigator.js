import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useDispatch } from "react-redux";

import Colors from "../constants/Colors";
import MyPhotosScreen from "../screens/media/photo/MyPhotosScreen";
import PhotoListScreen from "../screens/media/photo/PhotoListScreen";
import MyVideoScreen from "../screens/media/Video/MyVideosScreen";
import VideoListScreen from "../screens/media/Video/VideoListScreen";
import CaptureScreen from "../screens/media/CaptureScreen";
import ProfileScreen, {
  screenOptions as profileScreenOptions,
} from "../screens/user/ProfileScreen";
import SettingsScreen from "../screens/user/SettingsScreen";
import HomeScreen, {
  screenOptions as homeScreenOptions,
} from "../screens/HomeScreen";

import Capture from "../components/Capture";

const defaultNavOptions = {
  headerStyle: {
    backgroundColor: Colors.black,
  },
  headerTitleStyle: {
    fontFamily: "baloo-bold",
  },
  headerBackTitleStyle: {
    fontFamily: "kefa-regular",
  },
  headerTintColor: Colors.white,
};

const HomeStackNavigator = createStackNavigator();

const HomeNavigator = () => {
  return (
    <HomeStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <HomeStackNavigator.Screen
        name="Home"
        component={HomeScreen}
        options={homeScreenOptions}
      />
    </HomeStackNavigator.Navigator>
  );
};

const ProfileStackNavigator = createStackNavigator();

const ProfileNavigator = () => {
  return (
    <ProfileStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <ProfileStackNavigator.Screen
        name="Profile"
        component={ProfileScreen}
        options={profileScreenOptions}
      />
    </ProfileStackNavigator.Navigator>
  );
};

const Tab = createMaterialBottomTabNavigator();
//      style={{ fontFamily: "baloo-bold" }}
const HelperNavigator = (props) => {
  return (
    <Tab.Navigator
      style={styles.bottomNavigator}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          let size;
          size = 30;
          //TODO :: focus and not focus icon change
          if (route.name === "Home") {
            iconName = focused ? "ios-home" : "ios-home";
          } else if (route.name === "Video") {
            iconName = focused ? "ios-videocam" : "ios-videocam";
          } else if (route.name === "Capture") {
            iconName = focused ? "ios-add-circle" : "ios-add-circle";
            size = 30;
          } else if (route.name === "Photo") {
            iconName = focused ? "ios-camera" : "ios-camera";
          } else if (route.name === "Profile") {
            iconName = focused ? "ios-contact" : "ios-contact";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
              style={styles.icon}
            />
          );
        },
      })}
      activeColor={Colors.primary}
      inactiveColor={Colors.white}
      tabBarOptions={{}}
      // shifting={true}
      // labeled={false}
      barStyle={{
        //backgroundColor: Colors.black,
        labelStyle: { fontFamily: "baloo-bold" },
        backgroundColor: "transparent",
      }}
      //barLabel={{ style: { fontFamily: "baloo-bold" } }}
    >
      <Tab.Screen
        name="Home"
        component={HelperSideNavigator}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Home</Text>,
        }}
      />
      <Tab.Screen
        name="Video"
        component={VideoListScreen}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Video</Text>,
        }}
      />
      <Tab.Screen
        name="Capture"
        component={Capture}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Capture</Text>,
        }}
      />
      <Tab.Screen
        name="Photo"
        component={PhotoListScreen}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Photo</Text>,
          tabBarBadge: 15,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Profile</Text>,
        }}
      />
    </Tab.Navigator>
  );
};

const HelperDrawerNavigator = createDrawerNavigator();

export const HelperSideNavigator = () => {
  // const dispatch = useDispatch();
  return (
    <HelperDrawerNavigator.Navigator
      drawerContent={(props) => {
        return (
          <ScrollView contentContainerStyle={styles.scrollView}>
            <SafeAreaView forceInset={{ top: "always", horizondal: "never" }}>
              <View style={{ marginTop: 50 }}></View>
              <DrawerItemList {...props} />
            </SafeAreaView>
          </ScrollView>
        );
      }}
      drawerContentOptions={{
        activeTintColor: Colors.primary,
        inactiveTintColor: Colors.white,
        labelStyle: { fontFamily: "baloo-bold", fontSize: 15 },
      }}
      drawerStyle={styles.drawer}
    >
      <HelperDrawerNavigator.Screen
        name="Language"
        component={HomeNavigator}
        /*  options={{
          drawerIcon: () => (
            <Ionicons
              name={Platform.OS === "android" ? "md-home" : "ios-home"}
              size={23}
              color={Colors.primary}
            />
          ),
        }}*/
      />
      <HelperDrawerNavigator.Screen
        name="Theme"
        component={HomeNavigator}
        /* options={{
          drawerIcon: () => (
            <Ionicons
              name={Platform.OS === "android" ? "md-home" : "ios-home"}
              size={23}
              color={Colors.primary}
            />
          ),
        }}*/
      />
    </HelperDrawerNavigator.Navigator>
  );
};

const styles = StyleSheet.create({
  menu: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: "100%",
    paddingBottom: 60,
  },
  bottomNavigator: {
    fontFamily: "baloo-bold",
    backgroundColor: Colors.black,
  },
  bottomTabText: {
    fontFamily: "baloo-bold",
  },
  drawer: {
    backgroundColor: Colors.black,
  },
});

export default HelperNavigator;
