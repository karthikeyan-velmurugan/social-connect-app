import React from "react";
import { View, ScrollView, Image, StyleSheet } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";

import HeaderButton from "../../components/UI/HeaderButton";
import Input from "../../components/UI/Input";
import Colors from "../../constants/Colors";

const ProfileSettingScreen = (props) => {
  return (
    <ScrollView style={styles.container}>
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
  );
};

export const screenOptions = (navData) => {
  return {
    headerTitle: "Profile",
    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Profile Setting"
          // iconName={Platform.OS === "android" ? "md-save" : "ios-save"}
          iconName="ios-cog"
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),
  };
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.black,
  },
  form: {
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
  },
});

export default ProfileSettingScreen;
