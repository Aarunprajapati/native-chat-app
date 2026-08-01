import { ActivityIndicator } from "react-native";

const Loading = ({ size = "small", color = "#FFF" }) => {
  return <ActivityIndicator size={size} color={color} />;
};

export default Loading;
