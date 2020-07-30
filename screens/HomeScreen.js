import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { HeaderButtons, Item } from "react-navigation-header-buttons";

import HeaderButton from "../components/UI/HeaderButton";
import HomeGridTile from "../components/UI/HomeGridTile";
import { CATEGORIES } from "../data/dummy-data-home";
import Colors from "../constants/Colors";

const HomeScreen = (props) => {
  const renderGridItem = (itemData) => {
    return (
      <HomeGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onSelect={() => {}}
      />
    );
  };

  return (
    <FlatList
      style={styles.container}
      keyExtractor={(item, index) => item.id}
      data={CATEGORIES}
      renderItem={renderGridItem}
      numColumns={2}
    />
  );
};

export const screenOptions = (navData) => {
  return {
    headerTitle: "My Account",
    headerLeft: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName="md-menu"
          onPress={() => {
            navData.navigation.toggleDrawer();
          }}
        />
      </HeaderButtons>
    ),
    headerRight: () => (
      <HeaderButtons HeaderButtonComponent={HeaderButton}>
        <Item
          title="Menu"
          iconName="ios-search"
          onPress={() => {
            //navData.navigation.toggleDrawer();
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
});

export default HomeScreen;
