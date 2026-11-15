import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-orange-100">
      <Text className="text-xl font-bold text-green-500 text-center text-nowrap">
        Welcome to our app
      </Text>
      <View className="flex flex-row gap-x-6 mt-6 items-center justify-center">
        <Link
          href={"/(auth)/sign-in"}
          className="text-xl font-bold text-white px-3 py-1 rounded-xl bg-green-300 text-center"
        >
          Signin
        </Link>
        <Link
          href={"/(auth)/sign-up"}
          className="text-xl font-bold text-white px-3 py-1 rounded-xl bg-green-300 text-center"
        >
          Signup
        </Link>
        <Link
          href={"/(taps)/subscription/index"}
          className="text-xl font-bold text-white px-3 py-1 rounded-xl bg-green-600 text-center"
        >
          subscription
        </Link>
      </View>
    </View>

  );
}
