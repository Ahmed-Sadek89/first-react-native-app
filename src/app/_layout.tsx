import { Colors, Theme } from "@/constants/colors"
import { BooksProvider } from "@/context/book-context"
import UserContextProvider from "@/context/user-context"
import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useColorScheme } from "react-native"
import "./global.css"
export default function RootLayout() {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <UserContextProvider>
            <BooksProvider>
                <StatusBar style="auto" />
                <Stack screenOptions={{
                    headerStyle: { backgroundColor: theme.navBackground },
                    headerTintColor: theme.title,
                }}>
                    <Stack.Screen name="index" options={{ title: "Home" }} />
                    <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                    <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
                </Stack>
            </BooksProvider>
        </UserContextProvider>
    )
}