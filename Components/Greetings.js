import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useState, useEffect } from "react";

const Greetings = () => {
  const [greeting, setGreeting] = useState();

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 5 && currentHour < 12) setGreeting("Good Morning");
    else if (currentHour >= 12 && currentHour < 17)
      setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  } , []);

  return (
    <View style={styles.container}>
      <Text style={{ color: "#e0e1dd", fontSize: 30, marginTop: 120 }}>
       {greeting}
      </Text>
      <Text style={{ color: "#e0e1dd", fontSize: 45 }}>Welcome Back</Text>
    </View>
  );
};

export default Greetings;

const styles = StyleSheet.create({
  text1: {
    marginTop: 20,
  },
});
