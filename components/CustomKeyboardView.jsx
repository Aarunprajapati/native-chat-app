// components/CustomKeyboardView.jsx
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

export default function CustomKeyboardView({ children, className = "" }) {
  const isIOS = Platform.OS === "ios";

  return (
    <KeyboardAvoidingView
      behavior={isIOS ? "padding" : "height"}
      style={{ flex: 1 }}
      className={className}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ flex: 1 }}
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
