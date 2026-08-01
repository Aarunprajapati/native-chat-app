import { Pressable, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

const HomeScreen = () => {
  const { logout } = useAuth();

  const handleSignOut = async () => {
    await logout();
  };

  return (
    <View>
      <Text>HomeScreen</Text>
      <Pressable onPress={handleSignOut}>
        <Text>Sign Out</Text>
      </Pressable>
    </View>
  );
};

export default HomeScreen;
