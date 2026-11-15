import { Link } from 'expo-router'
import { Text, View } from 'react-native'

const SignIn = () => {
    return (
        <View className="flex-1 items-center justify-center bg-orange-100 ">
            <Text>SignIn</Text>
            <Link
                href={"/"}
                className="text-xl font-bold text-white px-3 py-1 rounded-xl bg-green-300 text-center"
            >
                homepage
            </Link>
        </View>
    )
}

export default SignIn