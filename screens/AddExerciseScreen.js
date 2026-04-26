import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";

export default function AddExerciseScreen({ navigation }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const addExercise = () => {
    alert(`Exercise Added: ${name}`);
    navigation.goBack();
  };

  return (
    <View>
      <TextInput
        placeholder="Exercise Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Description"
        value={desc}
        onChangeText={setDesc}
      />

      <Button title="Save" onPress={addExercise} />
    </View>
  );
}
