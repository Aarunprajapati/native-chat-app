import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { blurhash } from "../common/common";

export default function ChatItem({ item, noBorder }) {
  const router = useRouter();

  const openChatRoom = () => {
    router.push({ pathname: "/ChatRoom", params: { userId: item.userId } });
  };

  return (
    <Pressable
      onPress={openChatRoom}
      className={`flex-row items-center gap-3 px-4 py-3 ${
        noBorder ? "" : "border-b border-neutral-200"
      }`}
    >
      <Image
        style={{ height: hp(5), width: hp(5), borderRadius: 100 }}
        source={item?.photoUrl}
        placeholder={blurhash}
        transition={300}
      />
      <View className="flex-1 gap-1">
        <View className="flex-row justify-between">
          <Text
            style={{ fontSize: hp(1.8) }}
            className="font-semibold text-neutral-800"
          >
            {item?.username}
          </Text>
          <Text style={{ fontSize: hp(1.4) }} className="text-neutral-500">
            Time
          </Text>
        </View>
        <Text
          style={{ fontSize: hp(1.5) }}
          className="text-neutral-500"
          numberOfLines={1}
        >
          Last message preview...
        </Text>
      </View>
    </Pressable>
  );
}
