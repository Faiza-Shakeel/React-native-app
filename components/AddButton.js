import { View,  TouchableOpacity, StyleSheet,   } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const AddButton = ({ navigation }) => {
  return (
    <View  >
        <TouchableOpacity
               style={styles.fab}
               onPress={() => navigation.navigate("AddEntry")}
               activeOpacity={0.8}
             >
               <Ionicons name="add" size={30} color="#fff" />
             </TouchableOpacity>
    </View>
  );
};

export default  AddButton;

const styles = StyleSheet.create({
 
  fab: {
    position: "absolute",
    bottom: 30, 
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#118e2e",
    justifyContent: "center",
    alignItems: "center",

   
  }

 
});
