import React, { useState } from "react";
import {
  //Button,
  View,
  Text,
  Image,
  StyleSheet,
  Alert,
  Dimensions,
} from "react-native";
import { Button } from "react-native-elements";
import * as ImagePicker from "expo-image-picker";
import * as Permissions from "expo-permissions";

import Colors from "../constants/Colors";

const Capture = (props) => {
  const [pickedImage, setPickedImage] = useState();

  const verifyPermissions = async () => {
    const result = await Permissions.askAsync(
      Permissions.CAMERA_ROLL,
      Permissions.CAMERA
    );
    if (result.status != "granted") {
      Alert.alert(
        "Insufficient permissions!",
        "You need to grant camera permission to use this app.",
        [{ text: "Okay" }]
      );
      return false;
    }
    return true;
  };

  const takeImageHandler = async () => {
    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }

    const image = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      //  aspect: [16, 9],
      aspect: [Dimensions.get("window").height, Dimensions.get("window").width],
      quality: 0.5,
    });
    //  console.log(image);
    setPickedImage(image.uri);
    props.onImageTake(image.uri);
  };

  return (
    <View style={styles.imagePicker}>
      <View style={styles.imagePreview}>
        {!pickedImage ? (
          <Text>No image picked yet.!</Text>
        ) : (
          <Image style={styles.image} source={{ uri: pickedImage }} />
        )}
        <Button
          title="Take Image"
          onPress={takeImageHandler}
          buttonStyle={styles.captureButton}
          titleStyle={styles.captureButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imagePicker: {
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: Colors.black,
  },
  imagePreview: {
    width: "100%",
    height: Dimensions.get("window").height,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  captureButton: {
    backgroundColor: Colors.primary,
    fontFamily: "baloo-bold",
    color: Colors.black,
  },
});

export default Capture;
