import { Stack } from "expo-router";

const AppLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false, headerTitleAlign: "center" }}>
      <Stack.Screen name="Home" />
      <Stack.Screen
        name="ChatRoom"
        options={{ headerShown: true, title: "ChatRoom" }}
      />
    </Stack>
  );
};

export default AppLayout;
