import { Colors, Theme } from '@/constants/colors'
import React from 'react'
import { useColorScheme, View } from 'react-native'

const ThemedView = ({ style, children, ...props }: { style: any, children: React.ReactNode }) => {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <View
            style={[{ backgroundColor: theme.background }, style]}
            {...props}
        >
            {children}
        </View>
    )
}

export default ThemedView