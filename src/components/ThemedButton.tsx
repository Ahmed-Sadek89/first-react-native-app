import { Colors } from '@/constants/colors'
import { Pressable, StyleSheet } from 'react-native'

interface IThemedButton {
    style?: any,
    onPress: () => Promise<void>,
    children: React.ReactNode
}
function ThemedButton({
    style = {},
    onPress = async () => { },
    children,
    ...props
}: IThemedButton) {

    return (
        <Pressable
            style={({ pressed }) => [styles.btn, pressed && styles.pressed, style]}
            {...props}
        >
            {children}
        </Pressable>

    )
}
const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: 18,
        borderRadius: 6,
        marginVertical: 10
    },
    pressed: {
        opacity: 0.5
    },
})

export default ThemedButton