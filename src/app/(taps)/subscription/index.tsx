import { Link } from 'expo-router'
import { Text, View } from 'react-native'

const Subscriptions = () => {
    return (
        <View className='flex-1'>
            <Text>Subscriptions</Text>
            <View className=' items-center gap-5 flex-wrap justify-center'>
                <Link href={{
                    pathname: "/(taps)/subscription/[id]",
                    params: { id: "claude" }
                }}
                    className='text-blue-500 text-lg'
                >
                    claude
                </Link>
                <Link href={{
                    pathname: "/(taps)/subscription/[id]",
                    params: { id: "codex" }
                }}
                    className='text-blue-500 text-lg'
                >
                    codex
                </Link>
                <Link href={{
                    pathname: "/(taps)/subscription/[id]",
                    params: { id: "cursor" }
                }}
                    className='text-blue-500 text-lg'
                >
                    cursor
                </Link>
            </View>
        </View>
    )
}

export default Subscriptions