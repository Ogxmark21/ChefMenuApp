import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Picker } from "@react-native-picker/picker";

const Stack = createStackNavigator();

//MainApp//
export default function App() {
  const [menuItems, setMenuItems] = useState([]);

  //CalculateAveragePrices//
  const calculateAveragePrices = () => {
    const courseGroups = {};
    menuItems.forEach((item) => {
      if (!courseGroups[item.course]) courseGroups[item.course] = [];
      courseGroups[item.course].push(parseFloat(item.price));
    });

    const averages = {};
    Object.keys(courseGroups).forEach((course) => {
      const total = courseGroups[course].reduce((a, b) => a + b, 0);
      averages[course] = (total / courseGroups[course].length).toFixed(2);
    });

    return averages;
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen {...props} menuItems={menuItems} averages={calculateAveragePrices()} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Add Menu">
          {(props) => (
            <AddMenuScreen {...props} menuItems={menuItems} setMenuItems={setMenuItems} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Filter">
          {(props) => <FilterScreen {...props} menuItems={menuItems} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

//HomeScreen//
function HomeScreen({ navigation, menuItems, averages }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chef's Menu</Text>

      <Text style={styles.subHeader}>Average Prices by Course:</Text>
      {Object.keys(averages).length === 0 ? (
        <Text>No menu items yet.</Text>
      ) : (
        Object.entries(averages).map(([course, avg]) => (
          <Text key={course}>{course}: R{avg}</Text>
        ))
      )}

      <Text style={styles.subHeader}>Menu Items:</Text>
      {menuItems.length === 0 ? (
        <Text>No dishes available.</Text>
      ) : (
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
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="Add Menu Items" onPress={() => navigation.navigate("Add Menu")} />
        <Button title="Filter by Course" onPress={() => navigation.navigate("Filter")} />
      </View>
    </View>
  );
}

//AddMenuScreen//
function AddMenuScreen({ navigation, menuItems, setMenuItems }) {
  const [dishName, setDishName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starters");
  const [price, setPrice] = useState("");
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

  const deleteItem = (id) => {
    const updated = menuItems.filter((item) => item.id !== id);
    setMenuItems(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add / Remove Menu Items</Text>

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

      <Text style={{ fontWeight: "bold", marginTop: 8 }}>Select Course:</Text>
      <Picker selectedValue={course} onValueChange={setCourse}>
        {courses.map((c, index) => (
          <Picker.Item key={index} label={c} value={c} />
        ))}
      </Picker>

      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Button title="Add Menu Item" onPress={addMenuItem} />

      <Text style={styles.subHeader}>Current Menu Items:</Text>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text>{item.dishName} - R{item.price}</Text>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Text style={{ color: "red" }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

//FilterScreen//
function FilterScreen({ menuItems }) {
  const [filter, setFilter] = useState("");
  const filteredItems = filter
    ? menuItems.filter((item) => item.course.toLowerCase() === filter.toLowerCase())
    : menuItems;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Filter by Course</Text>
      <TextInput
        placeholder="Enter course (e.g. Starters)"
        style={styles.input}
        value={filter}
        onChangeText={setFilter}
      />

      {filteredItems.length === 0 ? (
        <Text>No items found for this course.</Text>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.menuItem}>
              <Text style={styles.itemName}>{item.dishName}</Text>
              <Text>{item.course}</Text>
              <Text>R{item.price}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

//Styles//
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  subHeader: { fontSize: 18, marginTop: 10, fontWeight: "bold" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginVertical: 5,
  },
  menuItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemName: { fontWeight: "bold" },
});

