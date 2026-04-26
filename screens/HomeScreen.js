import { useState } from "react";
import { View, FlatList, Button } from "react-native";
import ExerciseItem from "../components/ExerciseItem";
import { exercises } from "../data/data";

export default function HomeScreen({ navigation }) {
  const [exerciseList, setExerciseList] = useState(exercises);
  return (
    <View>
      <FlatList
        data={exerciseList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseItem
            item={item}
            onPress={() => navigation.navigate("Details", { exercise: item })}
          />
        )}
      />

      <Button title="Add Exercise" onPress={() => navigation.navigate("Add")} />
    </View>
  );
}
