import { Entypo, Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

const ChatRoomHeader = ({ user, router }) => {
  return (
    <Stack.Screen
      options={{
        title: "",
        headerShadowVisible: false,
        headerLeft: () => (
          <View className="flex-row items-center justify-between gap-4">
            <TouchableOpacity onPress={() => router.back()}>
              <Entypo name="chevron-left" size={hp(4)} color="#737373" />
            </TouchableOpacity>
            <View className="flex-row items-center justify-center gap-3">
              <Image
                source={user?.photoUrl}
                style={{ height: hp(4.5), aspectRatio: 1, borderRadius: 100 }}
              />
              <Text
                style={{ fontSize: hp(2.5) }}
                className="text-neutral-700 font-medium"
              >
                {user?.username}
              </Text>
            </View>
          </View>
        ),
        headerRight: () => (
          <View className="flex-row items-center justify-center gap-6 pr-2">
            <Feather name="video" size={hp(2.8)} color="#737373" />
            <Feather name="phone" size={hp(2.8)} color="#737373" />
          </View>
        ),
      }}
    ></Stack.Screen>
  );
};

export default ChatRoomHeader;
