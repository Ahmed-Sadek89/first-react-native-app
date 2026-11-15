import { Link } from 'expo-router'
import { Text, View } from 'react-native'

const Onboarding = () => {
    return (
        <View className="flex-1 items-center justify-center bg-orange-100">
            <Text>Onboarding</Text>
            <Link href="/(taps)/index">
                <Text className="text-xl font-bold text-blue-500 text-center ">
                    Home
                </Text>
            </Link>
        </View>
    )
}

export default Onboarding