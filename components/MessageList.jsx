import { ScrollView, Text, View } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { useAuth } from "../context/AuthContext";
import { formatTime } from "../utils/utils";

const MessageItem = ({ message, isOwnMessage }) => {
  return (
    <View
      className={`flex-row items-end px-2 ${
        isOwnMessage ? "justify-end" : "justify-start"
      }`}
      style={{ marginVertical: hp(0.5) }}
    >
      <View
        className={`rounded-lg ${
          isOwnMessage
            ? "bg-[#F5F5F5] rounded-tr-none"
            : "bg-slate-50 rounded-tl-none"
        } rounded-lg`}
        style={{
          maxWidth: wp(75),
          paddingHorizontal: wp(2.5),
          paddingVertical: hp(0.8),
        }}
      >
        <Text
          className="text-neutral-900"
          style={{ fontSize: hp(1.85), lineHeight: hp(2.2) }}
        >
          {message.text}
          {"  "}
          <Text
            className={isOwnMessage ? "text-[#a0a0a0]" : "text-neutral-400"}
            style={{ fontSize: hp(1.2) }}
          >
            {formatTime(message.createdAt)}
          </Text>
        </Text>
      </View>
    </View>
  );
};

const MessageList = ({ messages }) => {
  const { user } = useAuth();
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: hp(2.5) }}
      className="bg-[#ECE5DD]"
      style={{ paddingTop: hp(1.2) }}
    >
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          isOwnMessage={message.userId === user?.userId}
        />
      ))}
    </ScrollView>
  );
};

export default MessageList;
