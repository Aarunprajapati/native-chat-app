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

export default function SignIn() {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const emailRef = useRef("");
  const passwordRef = useRef("");

  const handleSignIn = async () => {
    if (!emailRef.current || !passwordRef.current) {
      Alert.alert("Sign In", "Please fill in all fields");
      return;
    }

    setLoading(true);
    const response = await login(emailRef.current, passwordRef.current);
    setLoading(false);

    console.log("Sign In Response:", response);
    if (!response.success) {
      Alert.alert("Sign In Error", response.msg);
    }
  };

  const handleSignUpNavigation = () => {
    router.push("/SignUp");
  };
  return (
    <CustomKeyboardView>
      <StatusBar style="dark" />
      <View
        style={{ paddingTop: hp(2), paddingHorizontal: wp(5) }}
        className="flex-1 gap-6"
      >
        {/* SignIn Image */}
        <View className="items-center">
          <Image
            style={{ height: hp(35) }}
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
            Sign In
          </Text>
          <View className="gap-4">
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
            <View className="gap-3">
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
              <Text
                style={{ fontSize: hp(1.8) }}
                className="text-right text-neutral-500 font-semibold"
              >
                Forgot Password?
              </Text>
            </View>
            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSignIn}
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
                  Sign In
                </Text>
              </View>
            </TouchableOpacity>

            {/* Sign Up Text */}
            <View className="flex-row items-center justify-center gap-2">
              <Text
                style={{ fontSize: hp(1.8) }}
                className="text-neutral-500 font-semibold"
              >
                Don&apos;t have an account?
              </Text>
              <Pressable onPress={handleSignUpNavigation}>
                <Text
                  style={{ fontSize: hp(1.8) }}
                  className="text-blue-500 font-bold"
                >
                  Sign Up
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  );
}
