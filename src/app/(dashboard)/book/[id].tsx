import ThemedLoader from "@/components/ThemedLoader"
import { Colors } from "@/constants/colors"
import { useBooks } from "@/hooks/use-book-context"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { StyleSheet, Text } from "react-native"
import { Models } from "react-native-appwrite"
import Spacer from "../../../components/Spacer"
import ThemedButton from "../../../components/ThemedButton"
import ThemedCard from "../../../components/ThemedCard"
import ThemedText from "../../../components/ThemedText"
import ThemedView from "../../../components/ThemedView"


const BookDetails = () => {
    const [book, setBook] = useState<Models.DefaultDocument | undefined>(undefined)

    const { id } = useLocalSearchParams()
    const { fetchBookById, deleteBook } = useBooks()
    const router = useRouter()

    const handleDelete = async () => {
        await deleteBook(id as string)
        setBook(undefined)
        router.replace('/books')
    }

    useEffect(() => {
        setBook(undefined)
        async function loadBook() {
            const bookData = await fetchBookById(id as string)
            setBook(bookData)
        }

        loadBook()

        return () => setBook(undefined)
    }, [id])

    if (!book) {
        return (
            <ThemedView safe={true} style={styles.container}>
                <ThemedLoader />
            </ThemedView>
        )
    }

    return (
        <ThemedView safe={true} style={styles.container}>
            <ThemedCard style={styles.card}>
                <ThemedText style={styles.title}>{book.title}</ThemedText>
                <ThemedText>Written by {book.author}</ThemedText>
                <Spacer />

                <ThemedText title={true}>Book description:</ThemedText>
                <Spacer height={10} />

                <ThemedText>{book.description}</ThemedText>
            </ThemedCard>

            <ThemedButton onPress={handleDelete} style={styles.delete}>
                <Text style={{ color: '#fff', textAlign: 'center' }}>Delete Book</Text>
            </ThemedButton>
        </ThemedView>
    )
}

export default BookDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "stretch",
    },
    title: {
        fontSize: 22,
        marginVertical: 10,
    },
    card: {
        margin: 20
    },
    delete: {
        marginTop: 40,
        backgroundColor: Colors.warning,
        width: 200,
        alignSelf: "center",
    },
})