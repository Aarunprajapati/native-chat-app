import { FlatList, View } from "react-native";
import ChatItem from "./ChatItem";

export default function ChatList({ users }) {
  return (
    <View className="flex-1">
      <FlatList
        data={users}
        keyExtractor={(item) => item.userId}
        contentContainerStyle={{ paddingVertical: 10 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ChatItem item={item} noBorder={index === users.length - 1} />
        )}
      />
    </View>
  );
}
