import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AddEntryScreen({ navigation, route }) {
  const editEntry = route.params?.entry; // Passed entry if editing
  const isEdit = !!editEntry;

  const [title, setTitle] = useState(isEdit ? editEntry.title : "");
  const [content, setContent] = useState(isEdit ? editEntry.content : "");

  // Only clear fields if NOT editing
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      if (!isEdit) {
        setTitle("");
        setContent("");
      }
    });
    return unsubscribe;
  }, [navigation, isEdit]);

  const handleSave = async () => {
    if (!title || !content) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const storedEntries = await AsyncStorage.getItem("entries");
      const entries = storedEntries ? JSON.parse(storedEntries) : [];

      let updatedEntries;

      if (isEdit) {
        // ✅ Update the existing entry
        updatedEntries = entries.map((e) =>
          e.id === editEntry.id ? { ...e, title, content } : e
        );
      } else {
        // ✅ Add new entry
         const newEntry = {
  id: Date.now().toString(),
  title,
  content,
  date: new Date().toLocaleDateString(),
  time: new Date().toLocaleTimeString(), 
};

        updatedEntries = [newEntry, ...entries];
      }

      await AsyncStorage.setItem("entries", JSON.stringify(updatedEntries));

      // Navigate to Entries tab
      navigation.navigate("MainTabs", { screen: "Entries" });
    } catch (error) {
      Alert.alert("Error", "Failed to save entry");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{isEdit ? "Edit Entry" : "Add New Entry"}</Text>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 150 }]}
        placeholder="Write your entry..."
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>{isEdit ? "Update Entry" : "Save Entry"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
