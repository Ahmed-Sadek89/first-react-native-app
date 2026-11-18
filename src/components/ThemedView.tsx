import { Colors, Theme } from '@/constants/colors'
import React from 'react'
import { useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface IThemedView {
    style: any, safe?: boolean, children: React.ReactNode
}

const ThemedView = (
    { style, safe = false, children, ...props }: IThemedView
) => {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    if (!safe) {
        return (
            <View
                style={[{ backgroundColor: theme.background }, style]}
                {...props}
            >
                {children}
            </View>
        )
    }

    const insets = useSafeAreaInsets()
    return (
        <View
            style={[
                {
                    backgroundColor: theme.background,
                    paddingTop: insets.top,
                    paddingBottom: insets.left,
                },
                style
            ]}
            {...props}
        >
            {children}
        </View>
    )
}

export default ThemedView