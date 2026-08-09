import { useEffect } from "react";
import { View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import ChatList from "../../components/ChatList";
import HomeHeader from "../../components/HomeHeader";
import Loading from "../../components/Loading";
import { useAuth } from "../../context/AuthContext";
import { useUser } from "../../context/UserContext";

const HomeScreen = () => {
  const { user } = useAuth();

  const { users, loading, getUserList } = useUser();

  useEffect(() => {
    if (user?.uid) {
      getUserList(user.uid);
    }
  }, [user?.uid]);

  return (
    <View className="flex-1 bg-white">
      <HomeHeader />
      {users.length > 0 && !loading ? (
        <ChatList users={users} />
      ) : (
        <View className="flex-1 items-center justify-center">
          <Loading size={hp(6)} color="#3b82f6" />
        </View>
      )}
    </View>
  );
};

export default HomeScreen;
