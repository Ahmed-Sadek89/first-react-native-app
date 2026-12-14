import { ActivityIndicator, useColorScheme } from 'react-native'

import { Colors, Theme } from '@/constants/colors'
import ThemedView from './ThemedView'

const ThemedLoader = () => {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <ThemedView style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
        }}>
            <ActivityIndicator size="large" color={theme.text} />
        </ThemedView>
    )
}

export default ThemedLoader