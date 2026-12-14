import { Colors, Theme } from '@/constants/colors'
import { StyleSheet, useColorScheme, View } from 'react-native'

const ThemedCard = ({ style, children, ...props }: { style: any, children: React.ReactNode }) => {
    const colorScheme = useColorScheme() as Theme
    const theme = Colors[colorScheme] ?? Colors.light

    return (
        <View
            style={[{ backgroundColor: theme.uiBackground }, styles.card, style]}
            {...props}
        >
            {children}
        </View>
    )
}

export default ThemedCard

const styles = StyleSheet.create({
    card: {
        borderRadius: 5,
        padding: 20
    }
})