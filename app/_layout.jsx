import { Slot, useRouter, useSegments } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { useEffect } from "react";
import { MenuProvider } from "react-native-popup-menu";
import { AuthContextProvider, useAuth } from "../context/AuthContext";
import { UserContextProvider } from "../context/UserContext";
import "../global.css";

const MainLayout = () => {
  const { isAuthenticated } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  console.log(isAuthenticated);

  useEffect(() => {
    if (isAuthenticated === undefined) return;

    const inApp = segments[0] === "(app)";
    const inAuth = segments[0] === "(auth)";

    if (isAuthenticated && !inApp) {
      router.replace("/Home");
    } else if (!isAuthenticated && !inAuth) {
      router.replace("/SignIn");
    }
  }, [isAuthenticated, segments]);

  return <Slot />;
};

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <MenuProvider>
        <AuthContextProvider>
          <UserContextProvider>
            <MainLayout />
          </UserContextProvider>
        </AuthContextProvider>
      </MenuProvider>
    </KeyboardProvider>
  );
}
