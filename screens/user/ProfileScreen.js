import React from "react";
import {
  View,
  Text,
  Image,
  Button,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";

import HeaderButton from "../../components/UI/HeaderButton";
import Input from "../../components/UI/Input";
import Colors from "../../constants/Colors";

const Separator = () => <View style={styles.separator} />;

const ProfileScreen = (props) => {
  return (
    /* (
   <ScrollView>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              "https://reactnativecode.com/wp-content/uploads/2018/01/2_img.png",
          }}
          style={styles.image}
        />
      </View>
      <View style={styles.form}>
        <Input
          id="name"
          label="Name"
          required
          keyboardType="default"
          autoCapitalize="sentences"
          returnKeyType="next"
          onInputChange=""
          initialValue=""
          initiallyValid=""
          errorText="Please enter a valid name."
        />
        <Input
          id="nickName"
          label="Nick Name"
          keyboardType="default"
          autoCapitalize="sentences"
          returnKeyType="next"
          onInputChange=""
          initialValue=""
          initiallyValid=""
        />
        <Input
          id="email"
          label="E-Mail"
          keyboardType="email-address"
          email
          autoCapitalize="none"
          //  errorText="Please enter a valid email address."
          onInputChange=""
          initialValue=""
          returnKeyType="next"
        />
        <Input
          id="password"
          label="Password"
          keyboardType="default"
          secureTextEntry
          required
          minLength={5}
          autoCapitalize="none"
          errorText="Please enter a valid password."
          onInputChange=""
          initialValue=""
          returnKeyType="next"
        />
        <Input
          id="mobile"
          label="Mobile"
          keyboardType="number-pad"
          maxLength={10}
          maxLength={10}
          required
          errorText="Please enter a valid mobile number."
          onInputChange=""
          initialValue=""
        />
      </View>
    </ScrollView>
  );*/

    <ScrollView contentContainerStyle={styles.scrollView}>
      <SafeAreaView forceInset={{ top: "always", horizondal: "never" }}>
        <View style={styles.profileContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri:
                  "https://reactnativecode.com/wp-content/uploads/2018/01/2_img.png",
              }}
              style={styles.image}
            />
          </View>
          <View style={styles.profile}>
            <Text style={styles.profileName}>Karthikeyan V</Text>
            <Text style={styles.profileSubLine}>@karthik</Text>
          </View>
        </View>
        <Separator />
      </SafeAreaView>
    </ScrollView>
  );
};

export const screenOptions = (navData) => {
  return {
    headerTitle: "My Account",
    /*   headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName={Platform.OS === "android" ? "md-menu" : "ios-menu"}
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),*/
    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Notifications"
          // iconName={Platform.OS === "android" ? "md-save" : "ios-save"}
          iconName="ios-cog"
          onPress={() => {
            //navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  /*  form: {
    margin: 20,
  },
  imageContainer: {
    marginTop: 30,
    marginBottom: 10,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderColor: Colors.primary,
    backgroundColor: Colors.border,
    borderWidth: 1,
    borderRadius: 100 / 2,
  },*/

  separator: {
    marginVertical: 8,
    borderBottomColor: Colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  scrollView: {
    flex: 1,
    // paddingTop: 20,
    justifyContent: "space-between",
    backgroundColor: Colors.black,
  },

  profileContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderColor: Colors.primary,
    backgroundColor: Colors.border,
    borderWidth: 1,
    borderRadius: 100 / 2,
  },
  profile: {
    flex: 1,
    margin: 5,
    paddingTop: 20,
    justifyContent: "space-evenly",
    alignItems: "stretch",
  },
  profileName: {
    alignItems: "flex-start",
    fontSize: 20,
    fontFamily: "baloo-bold",
    color: Colors.white,
  },
  profileSubLine: {
    fontSize: 15,
    fontFamily: "baloo-bold",
    color: Colors.white,
  },
});

export default ProfileScreen;
