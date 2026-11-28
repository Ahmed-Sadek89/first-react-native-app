import { Colors } from "@/constants/colors";
import { Pressable, PressableProps, StyleProp, StyleSheet, ViewStyle } from "react-native";


type IThemedButton = Omit<PressableProps, 'style'> & {
    style?: StyleProp<ViewStyle>;
};

export default function ThemedButton({
    style = {},
    children,
    ...props
}: IThemedButton) {

    return (
        <Pressable
            onPress={() => {
                props.onPress?.({} as any)
            }}
            style={({ pressed }) => [
                styles.btn,
                pressed && styles.pressed,
                style,
            ]}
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