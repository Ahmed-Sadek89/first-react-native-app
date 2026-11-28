import { Colors, Theme } from '@/constants/colors';
import { TextInput, TextInputProps, useColorScheme } from 'react-native';


type ThemedTextInputProps = TextInputProps;

const ThemedTextInput = ({ style, ...props }: ThemedTextInputProps) => {
    const colorScheme = useColorScheme() as Theme;
    const theme = Colors[colorScheme];
    return (
        <TextInput
            style={[
                {
                    backgroundColor: theme.uiBackground,
                    color: theme.text,
                    padding: 20,
                    borderRadius: 6,
                }
                , style
            ]}
            {...props}
        />
    )
}

export default ThemedTextInput