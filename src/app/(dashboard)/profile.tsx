import { StyleSheet, Text } from 'react-native'

import useUserContext from '@/hooks/use-user-context'
import Spacer from "../../components/Spacer"
import ThemedButton from '../../components/ThemedButton'
import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/ThemedView"

const Profile = () => {
    const { logout, user } = useUserContext()

    return (
        <ThemedView style={styles.container}>

            <ThemedText title={true} style={styles.heading}>
                {user?.email}
            </ThemedText>
            <Spacer />

            <ThemedText>Time to start reading some books...</ThemedText>
            <Spacer />

            <ThemedButton onPress={logout} >
                <Text style={{ color: '#f2f2f2' }}>Logout</Text>
            </ThemedButton>

        </ThemedView>
    )
}

export default Profile

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    heading: {
        fontWeight: "bold",
        fontSize: 18,
        textAlign: "center",
    },
})