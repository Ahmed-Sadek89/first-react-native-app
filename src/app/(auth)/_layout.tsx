import GuestOnly from "@/components/auth/GuestOnly";
import useUserContext from "@/hooks/use-user-context";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function AuthLayout() {
    const { user } = useUserContext();

    console.log('current user is: ', user)
    return (
        <GuestOnly>
            <StatusBar style="auto" />
            <Stack
                screenOptions={{ headerShown: false, animation: "none" }}
            />
        </GuestOnly>
    )
}