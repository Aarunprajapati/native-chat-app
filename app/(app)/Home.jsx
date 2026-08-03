import { getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import ChatList from "../../components/ChatList";
import HomeHeader from "../../components/HomeHeader";
import Loading from "../../components/Loading";
import { useAuth } from "../../context/AuthContext";
import { usersRef } from "../../firebaseConfig";

const HomeScreen = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.uid) getUsers();
  }, [user]);

  const getUsers = async () => {
    const q = query(usersRef, where("userId", "!=", user?.uid));
    const querySnapshot = await getDocs(q);
    const data = [];
    querySnapshot.forEach((doc) => data.push({ ...doc.data() }));
    setUsers(data);
  };

  return (
    <View className="flex-1 bg-white">
      <HomeHeader />
      {users.length > 0 ? (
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
