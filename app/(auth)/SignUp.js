import { StatusBar } from "expo-status-bar";
import {
  Alert,
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";

import { Octicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import loginImage from "../../assets/images/login.png";
import CustomKeyboardView from "../../components/CustomKeyboardView";
import Loading from "../../components/Loading";
import { useAuth } from "../../context/AuthContext";

export default function SignUp() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);

  const emailRef = useRef("");
  const passwordRef = useRef("");
  const usernameRef = useRef("");
  const profileUrlRef = useRef("");

  const handleSignUp = async () => {
    if (
      !emailRef.current ||
      !passwordRef.current ||
      !usernameRef.current ||
      !profileUrlRef.current
    ) {
      Alert.alert("Sign Up", "Please fill in all fields");
      return;
    }

    setLoading(true);

    const response = await register(
      emailRef.current,
      passwordRef.current,
      usernameRef.current,
      profileUrlRef.current,
    );

    setLoading(false);
    console.log("Sign Up Response:", response);

    if (!response.success) {
      Alert.alert("Sign Up Error", response.msg);
    }
  };

  const handleSignInNavigation = () => {
    router.push("/SignIn");
  };
  return (
    <CustomKeyboardView>
      <StatusBar style="dark" />
      <View
        style={{ paddingTop: hp(2), paddingHorizontal: wp(5) }}
        className="flex-1 gap-2"
      >
        {/* SignIn Image */}
        <View className="items-center">
          <Image
            style={{ height: hp(28) }}
            source={loginImage}
            resizeMode="contain"
          />
        </View>
        {/* SignIn Form */}
        <View className="gap-10">
          <Text
            style={{ fontSize: hp(4) }}
            className="font-bold text-center tracking-wider text-neutral-800"
          >
            Sign Up
          </Text>
          <View className="gap-4">
            <View
              style={{ height: hp(7) }}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Octicons name="person" size={hp(2.7)} color="gray" />
              <TextInput
                onChangeText={(value) => (usernameRef.current = value)}
                placeholder="Username"
                style={{ fontSize: hp(2) }}
                className="flex-1 font-medium text-neutral-900"
                placeholderTextColor={"gray"}
              />
            </View>
            <View
              style={{ height: hp(7) }}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Octicons name="mail" size={hp(2.7)} color="gray" />
              <TextInput
                onChangeText={(value) => (emailRef.current = value)}
                placeholder="Email address"
                style={{ fontSize: hp(2) }}
                className="flex-1 font-medium text-neutral-900"
                placeholderTextColor={"gray"}
              />
            </View>

            <View
              style={{ height: hp(7) }}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Octicons name="lock" size={hp(2.7)} color="gray" />
              <TextInput
                onChangeText={(value) => (passwordRef.current = value)}
                placeholder="Password"
                style={{ fontSize: hp(2) }}
                className="flex-1 font-medium text-neutral-900"
                placeholderTextColor={"gray"}
                secureTextEntry
              />
            </View>

            <View
              style={{ height: hp(7) }}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Octicons name="link" size={hp(2.7)} color="gray" />
              <TextInput
                onChangeText={(value) => (profileUrlRef.current = value)}
                placeholder="Profile URL"
                style={{ fontSize: hp(2) }}
                className="flex-1 font-medium text-neutral-900"
                placeholderTextColor={"gray"}
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSignUp}
              disabled={loading}
              style={{ height: hp(6) }}
              className="bg-blue-500 rounded-2xl items-center justify-center"
            >
              <View className="flex-row items-center justify-center gap-3">
                {loading && <Loading size={hp(3.8)} color="#fff" />}
                <Text
                  style={{ fontSize: hp(2.4) }}
                  className="text-white font-bold tracking-wide"
                >
                  Sign Up
                </Text>
              </View>
            </TouchableOpacity>

            {/* Sign Up Text */}
            <View className="flex-row items-center justify-center gap-2">
              <Text
                style={{ fontSize: hp(1.8) }}
                className="text-neutral-500 font-semibold"
              >
                Already have an account?
              </Text>
              <Pressable onPress={handleSignInNavigation}>
                <Text
                  style={{ fontSize: hp(1.8) }}
                  className="text-blue-500 font-bold"
                >
                  Sign In
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  );
}
