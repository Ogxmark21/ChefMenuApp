import react from 'react-native';
import React, {useState} from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // for search or edit/delete icons



import { Picker } from '@react-native-picker/picker';

import { ScrollView } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  const [dishName, setDishName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starters");
  const [price, setPrice] = useState("");
  const [menuItems, setMenuItems] = useState([]);

  const courses = ["Starters", "Mains", "Dessert"];



  const addMenuItem = () => {
    if (dishName.trim() && description.trim() && price.trim()) {
      const newItem = {
        id: Date.now().toString(),
        dishName,
        description,
        course,
        price,
      };
      setMenuItems([...menuItems, newItem]);
      setDishName("");
      setDescription("");
      setPrice("");
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chef's Menu</Text>
      <Text style={styles.subHeader}>Total Dishes: {menuItems.length}</Text>

      <TextInput
        style={styles.input}
        placeholder="Dish Name"
        value={dishName}
        onChangeText={setDishName}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Select Course:</Text>
        <Picker selectedValue={course} onValueChange={(value) => setCourse(value)} style={styles.picker}>
          {courses.map((c, index) => (
            <Picker.Item key={index} label={c} value={c} />
          ))}
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Button title="Add Menu Item" onPress={addMenuItem} />

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text style={styles.itemName}>{item.dishName}</Text>
            <Text>{item.description}</Text>
            <Text>Course: {item.course}</Text>
            <Text>Price: R{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subHeader: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
  },
  pickerContainer: {
    marginVertical: 5,
  },
  label: {
    fontWeight: "600",
  },
  picker: {
    borderWidth: 1,
    borderColor: "#ccc",
  },
  menuItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 10,
  },
  itemName: {
    fontWeight: "bold",
    fontSize: 16,
  },
});