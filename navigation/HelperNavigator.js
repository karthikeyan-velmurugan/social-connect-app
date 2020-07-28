import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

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
import HomeScreen from "../screens/HomeScreen";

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
        //options={homeScreenOptions}
      />
    </HomeStackNavigator.Navigator>
  );
};

const VideoListStackNavigator = createStackNavigator();

const VideoListNavigator = () => {
  return (
    <VideoListStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <VideoListStackNavigator.Screen
        name="Video"
        component={VideoListScreen}
        //options={homeScreenOptions}
      />
    </VideoListStackNavigator.Navigator>
  );
};

const CaptureStackNavigator = createStackNavigator();

const CaptureNavigator = () => {
  return (
    <CaptureStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <CaptureStackNavigator.Screen
        name="Capture"
        component={CaptureScreen}
        //options={homeScreenOptions}
      />
    </CaptureStackNavigator.Navigator>
  );
};

const PhotoListStackNavigator = createStackNavigator();

const PhotoListNavigator = () => {
  return (
    <PhotoListStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <PhotoListStackNavigator.Screen
        name="Photo"
        component={PhotoListScreen}
        //options={profileScreenOptions}
      />
    </PhotoListStackNavigator.Navigator>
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

const HelperNavigator = (props) => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          let size;
          size = 28;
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

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
      activeColor={Colors.primary}
      inactiveColor={Colors.white}
      // shifting={true}
      // labeled={false}
      barStyle={{
        backgroundColor: Colors.black,
      }}
    >
      <Tab.Screen name="Home" component={HomeNavigator} />
      <Tab.Screen name="Video" component={VideoListNavigator} />
      <Tab.Screen name="Capture" component={CaptureNavigator} />
      <Tab.Screen
        name="Photo"
        component={PhotoListNavigator}
        options={{ tabBarBadge: 15 }}
      />
      <Tab.Screen name="Profile" component={ProfileNavigator} />
    </Tab.Navigator>
  );
};

/*const HelperDrawerNavigator = createDrawerNavigator();

export const ProfileMainNavigator = () => {
  const dispatch = useDispatch();
  return (
    <HelperDrawerNavigator.Navigator
      drawerContent={(props) => {
        return;
      }}
      drawerContentOptions={{ activeTintColor: Colors.white }}
    >
      <HelperDrawerNavigator.Screen
        name="Dashborad"
        component={ProfileNavigator}
        options={{
          drawerIcon: (drawerConfig) => (
            <Ionicons
              name={Platform.OS === "android" ? "md-home" : "ios-home"}
              size={23}
              color={drawerConfig.tintColor}
            />
          ),
        }}
      />
    </HelperDrawerNavigator.Navigator>
  );
};*/

const styles = StyleSheet.create({
  menu: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HelperNavigator;
