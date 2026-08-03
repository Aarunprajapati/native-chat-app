import { Stack } from "expo-router";

const AppLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" />
      <Stack.Screen
        name="Profile"
        options={{ headerShown: true, title: "Profile" }}
      />
    </Stack>
  );
};

export default AppLayout;
