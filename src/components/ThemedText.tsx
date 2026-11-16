import { Colors, Theme } from '@/constants/colors'
import { Text, useColorScheme } from 'react-native'

const ThemedText = ({ style = {}, title = false, children, ...props }: { style?: any, title?: boolean, children: React.ReactNode }) => {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    const textColor = title ? theme.title : theme.text

    return (
        <Text
            style={[{ color: textColor }, style]}
            {...props}
        >
            {children}
        </Text>
    )
}

export default ThemedText