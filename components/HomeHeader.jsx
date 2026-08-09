import { Feather, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { blurhash } from "../common/common";
import { useAuth } from "../context/AuthContext";

const MenuItem = ({ text, icon, onPress }) => (
  <MenuOption onSelect={onPress}>
    <View className="flex-row items-center gap-3 px-4 py-2">
      <Text
        style={{ fontSize: hp(1.7) }}
        className="font-medium text-neutral-700"
      >
        {text}
      </Text>
      {icon}
    </View>
  </MenuOption>
);

export default function HomeHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleProfile = () => {
    router.push("/Profile");
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View
      style={{ paddingTop: hp(6) }}
      className="flex-row justify-between items-center px-5 pb-4 bg-blue-500 shadow-sm rounded-b-3xl"
    >
      <Text style={{ fontSize: hp(3) }} className="font-bold text-white">
        Chats
      </Text>

      <Menu>
        <MenuTrigger customStyles={{ triggerWrapper: { borderRadius: 100 } }}>
          <Image
            style={{ height: hp(4.3), aspectRatio: 1, borderRadius: 100 }}
            source={user?.photoUrl}
            placeholder={blurhash}
            transition={300}
          />
        </MenuTrigger>

        <MenuOptions
          customStyles={{
            optionsContainer: {
              borderRadius: 12,
              borderCurve: "continuous",
              marginTop: hp(5.5),
              marginLeft: -hp(2),
              width: hp(18),
              backgroundColor: "white",
            },
          }}
        >
          <MenuItem
            text="Profile"
            icon={<Feather name="user" size={hp(2.2)} color="#737373" />}
            onPress={handleProfile}
          />
          <View className="h-[1px] bg-neutral-200 mx-2" />
          <MenuItem
            text="Logout"
            icon={
              <MaterialIcons name="logout" size={hp(2.2)} color="#737373" />
            }
            onPress={handleLogout}
          />
        </MenuOptions>
      </Menu>
    </View>
  );
}
