import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function ExerciseItem({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <Text>{item.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 20,
    margin: 10,
    backgroundColor: "#ddd",
  },
});
