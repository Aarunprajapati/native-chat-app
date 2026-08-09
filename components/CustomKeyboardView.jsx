// components/CustomKeyboardView.jsx
import { Platform, ScrollView } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

const isIOS = Platform.OS === "ios";
export default function CustomKeyboardView({ children, inChat }) {
  let keyConfig = {};
  let scrollViewConfig = {};

  if (inChat) {
    keyConfig = { keyboardVerticalOffset: 80 };
    scrollViewConfig = { contentContainerStyle: { flex: 1 } };
  }

  return (
    <KeyboardAvoidingView
      behavior={isIOS ? "padding" : "height"}
      style={{ flex: 1 }}
      {...keyConfig}
    >
      <ScrollView
        style={{ flex: 1 }}
        bounces={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"

        {...scrollViewConfig}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
