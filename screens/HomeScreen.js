import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AddButton from "../components/AddButton";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>📔 Daily Diary</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate("Search")}>
            <Ionicons name="search-outline" size={28}  />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
            <Ionicons
              name="settings-outline"
              size={28}
              
              style={{ marginLeft: 15 }}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Motivational Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back!</Text>
          <Text style={styles.cardText}>
            Keep your thoughts organized and never miss a moment. 🌟
          </Text>
          
        </View>
 
       
      </View>

      {/* Floating Add Button */}
      <AddButton navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 15,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    elevation: 2,
  },
  title: { fontSize: 24,   fontFamily: 'Montserrat-Bold' },
  headerIcons: { flexDirection: "row" },
  content: { flex: 1, padding: 20 },
  card: {
    
    borderRadius: 20,
    padding: 25,
    marginBottom: 30,
   
    alignItems: "center",
  },
  cardTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  cardText: { fontSize: 16, textAlign: "center", marginBottom: 15 },
});
