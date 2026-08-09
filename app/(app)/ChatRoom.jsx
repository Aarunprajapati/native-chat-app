import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { Alert, TextInput, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { getRoomId } from "../../common/common";
import ChatRoomHeader from "../../components/ChatRoomHeader";
import CustomKeyboardView from "../../components/CustomKeyboardView";
import MessageList from "../../components/MessageList";
import { useAuth } from "../../context/AuthContext";
import { useUser } from "../../context/UserContext";

const ChatRoom = () => {
  const item = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const { messages, createRoomIfNotExist, sendMessage, getUserMessage } =
    useUser();

  const textRef = useRef("");
  const inputRef = useRef(null);

  useEffect(() => {
    const roomId = getRoomId(user?.userId, item?.userId);

    if (!roomId) return;

    // Create room
    createRoomIfNotExist(roomId);

    // Listen for messages
    const unsubscribe = getUserMessage(roomId);

    // Cleanup listener
    return () => {
      unsubscribe?.();
    };
  }, [user?.userId, item?.userId]);

  const handleSendMessage = async () => {
    const message = textRef.current.trim();

    if (!message) return;

    try {
      const roomId = getRoomId(user?.userId, item?.userId);

      if (!roomId) return;

      await sendMessage({
        roomId,
        userId: user?.userId,
        text: message,
        profileUrl: user?.photoUrl,
        senderName: user?.username,
      });

      textRef.current = "";
      inputRef.current?.clear();
    } catch (error) {
      Alert.alert("Message", error?.message || "Failed to send message");
    }
  };

  return (
    <CustomKeyboardView inChat={true}>
      <View className="flex-1 bg-white">
        <StatusBar style="dark" />
        <ChatRoomHeader user={item} router={router} />
        <View className=" border-b border-neutral-300" />
        <View className="flex-1 bg-neutral-100 overflow-visible">
          <View className="flex-1">
            <MessageList messages={messages} />
          </View>
          <View className="pt-2" style={{ marginBottom: hp(2) }}>
            <View className="flex-row justify-between bg-white p-2 border border-neutral-200 rounded-full mx-3">
              <TextInput
                ref={inputRef}
                onChangeText={(value) => {
                  textRef.current = value;
                }}
                placeholder="Type message..."
                style={{ fontSize: hp(2) }}
                className="flex-1"
                mr-2
              />
              <TouchableOpacity
                onPressIn={handleSendMessage}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className="bg-neutral-200  p-2 mr-[1px] justify-center items-center rounded-full"
              >
                <Feather name="send" size={24} color="#737373" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  );
};

export default ChatRoom;
