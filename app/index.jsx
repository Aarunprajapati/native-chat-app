import { View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";

export default function SplashScreen() {
  const { isAuthenticated } = useAuth();

  return (
    <View className="flex-1 items-center justify-center">
      {isAuthenticated === undefined && <Loading size={hp(10)} />}
    </View>
  );
}
