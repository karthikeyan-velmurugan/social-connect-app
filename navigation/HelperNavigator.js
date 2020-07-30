import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Button } from "react-native-elements";
import { createStackNavigator } from "@react-navigation/stack";
import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import {
  Ionicons,
  Entypo,
  FontAwesome,
  FontAwesome5,
  MaterialIcons,
} from "@expo/vector-icons";

import { useDispatch } from "react-redux";

import Colors from "../constants/Colors";

import HomeScreen, {
  screenOptions as homeScreenOptions,
} from "../screens/HomeScreen";
import LanguageScreen, {
  screenOptions as languageScreenOptions,
} from "../screens/user/LanguageScreen";
import ThemeScreen, {
  screenOptions as themeScreenOptions,
} from "../screens/user/ThemeScreen";

import VideoListScreen from "../screens/media/Video/VideoListScreen";
import Capture from "../components/Capture";
import PhotoListScreen from "../screens/media/photo/PhotoListScreen";

import MyPhotosScreen from "../screens/media/photo/MyPhotosScreen";
import MyVideoScreen from "../screens/media/Video/MyVideosScreen";

import AccountScreen, {
  screenOptions as accountScreenOptions,
} from "../screens/user/AccountScreen";
import AboutScreen, {
  screenOptions as aboutScreenOptions,
} from "../screens/user/AboutScreen";
import NotificationsSettingScreen, {
  screenOptions as notificationScreenOptions,
} from "../screens/user/NotificationsSettingScreen";
import PrivacySettingScreen, {
  screenOptions as privacyScreenOptions,
} from "../screens/user/PrivacySettingScreen";
import ProfileSettingScreen, {
  screenOptions as profileSettingScreenOptions,
} from "../screens/user/ProfileSettingScreen";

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
          } else if (route.name === "Account") {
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
        component={HomePageNavigator}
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
        name="Account"
        component={AccountMainNavigator}
        options={{
          tabBarLabel: <Text style={styles.bottomTabText}>Account</Text>,
        }}
      />
    </Tab.Navigator>
  );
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

const LanguageStackNavigator = createStackNavigator();

const LanguageNavigator = () => {
  return (
    <LanguageStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <LanguageStackNavigator.Screen
        name="Language"
        component={LanguageScreen}
        options={languageScreenOptions}
      />
    </LanguageStackNavigator.Navigator>
  );
};

const ThemeStackNavigator = createStackNavigator();

const ThemeNavigator = () => {
  return (
    <ThemeStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <ThemeStackNavigator.Screen
        name="Theme"
        component={ThemeScreen}
        options={themeScreenOptions}
      />
    </ThemeStackNavigator.Navigator>
  );
};

const HomeDrawerNavigator = createDrawerNavigator();

export const HomePageNavigator = () => {
  // const dispatch = useDispatch();
  return (
    <HomeDrawerNavigator.Navigator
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
      <HomeDrawerNavigator.Screen
        name="Dashboard"
        component={HomeNavigator}
        options={{
          drawerIcon: () => (
            <Ionicons name="ios-keypad" size={23} color={Colors.primary} />
          ),
        }}
      />
      <HomeDrawerNavigator.Screen
        name="Language"
        component={LanguageNavigator}
        options={{
          drawerIcon: () => (
            <Ionicons name="ios-globe" size={23} color={Colors.primary} />
          ),
        }}
      />
      <HomeDrawerNavigator.Screen
        name="Theme"
        component={ThemeNavigator}
        options={{
          drawerIcon: () => (
            <FontAwesome name="paint-brush" size={23} color={Colors.primary} />
          ),
        }}
      />
    </HomeDrawerNavigator.Navigator>
  );
};

// Account Tab Navigations

const AccountStackNavigator = createStackNavigator();

const AccountNavigator = () => {
  return (
    <AccountStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <AccountStackNavigator.Screen
        name="Account"
        component={AccountScreen}
        options={accountScreenOptions}
      />
    </AccountStackNavigator.Navigator>
  );
};

const AboutStackNavigator = createStackNavigator();

const AboutNavigator = () => {
  return (
    <AboutStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <AboutStackNavigator.Screen
        name="About"
        component={AboutScreen}
        options={aboutScreenOptions}
      />
    </AboutStackNavigator.Navigator>
  );
};

const NotificationsStackNavigator = createStackNavigator();

const NotificationsNavigator = () => {
  return (
    <NotificationsStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <NotificationsStackNavigator.Screen
        name="Notifications"
        component={NotificationsSettingScreen}
        options={notificationScreenOptions}
      />
    </NotificationsStackNavigator.Navigator>
  );
};

const PrivacyStackNavigator = createStackNavigator();

const PrivacyNavigator = () => {
  return (
    <PrivacyStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <PrivacyStackNavigator.Screen
        name="Privacy"
        component={PrivacySettingScreen}
        options={privacyScreenOptions}
      />
    </PrivacyStackNavigator.Navigator>
  );
};

const ProfileStackNavigator = createStackNavigator();

const ProfileSettingNavigator = () => {
  return (
    <ProfileStackNavigator.Navigator screenOptions={defaultNavOptions}>
      <ProfileStackNavigator.Screen
        name="Profile"
        component={ProfileSettingScreen}
        options={profileSettingScreenOptions}
      />
    </ProfileStackNavigator.Navigator>
  );
};

const AccountDrawerNavigator = createDrawerNavigator();

export const AccountMainNavigator = () => {
  // const dispatch = useDispatch();
  return (
    <AccountDrawerNavigator.Navigator
      drawerContent={(props) => {
        return (
          <ScrollView contentContainerStyle={styles.scrollView}>
            <SafeAreaView forceInset={{ top: "always", horizondal: "never" }}>
              <View style={{ marginTop: 50 }}></View>
              <DrawerItemList {...props} />
            </SafeAreaView>
            <View style={styles.buttonContainer}>
              <Button
                title="Logout"
                onPress={() => {}}
                buttonStyle={styles.captureButton}
                titleStyle={styles.captureButton}
              />
            </View>
          </ScrollView>
        );
      }}
      drawerContentOptions={{
        activeTintColor: Colors.primary,
        inactiveTintColor: Colors.white,
        labelStyle: { fontFamily: "baloo-bold", fontSize: 15 },
      }}
      drawerStyle={styles.drawer}
      drawerPosition={"right"}
    >
      <AccountDrawerNavigator.Screen
        name="Account"
        component={AccountNavigator}
        options={{
          drawerIcon: () => (
            <Ionicons name="ios-keypad" size={23} color={Colors.primary} />
          ),
        }}
      />
      <AccountDrawerNavigator.Screen
        name="Profile"
        component={ProfileSettingNavigator}
        options={{
          drawerIcon: () => (
            /* <Ionicons name="ios-person" size={23} color={Colors.primary} />*/
            <FontAwesome name="user" size={23} color={Colors.primary} />
          ),
        }}
      />
      <AccountDrawerNavigator.Screen
        name="Privacy"
        component={PrivacyNavigator}
        options={{
          drawerIcon: () => (
            <MaterialIcons name="security" size={23} color={Colors.primary} />
            /*  <Ionicons name="ios-lock" size={23} color={Colors.primary} />*/
          ),
        }}
      />
      <AccountDrawerNavigator.Screen
        name="Notifications"
        component={NotificationsNavigator}
        options={{
          drawerIcon: () => (
            <MaterialIcons
              name="notifications-active"
              size={23}
              color={Colors.primary}
            />
            /* <Ionicons
              name="md-notifications"
              size={23}
              color={Colors.primary}
            />*/
          ),
        }}
      />
      <AccountDrawerNavigator.Screen
        name="About"
        component={AboutNavigator}
        options={{
          drawerIcon: () => (
            <Entypo name="info-with-circle" size={23} color={Colors.primary} />
          ),
        }}
      />
    </AccountDrawerNavigator.Navigator>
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
  scrollView: {
    flex: 1,
    //paddingTop: 20,
    justifyContent: "space-between",
  },
  buttonContainer: {
    alignItems: "center",
  },
  captureButton: {
    backgroundColor: Colors.black,
    fontFamily: "baloo-bold",
    color: Colors.primary,
  },
});

export default HelperNavigator;
