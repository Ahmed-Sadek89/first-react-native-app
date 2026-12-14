import useUserContext from "@/hooks/use-user-context"
import { client, databases } from "@/libs/appwrite"
import { createContext, useEffect, useState } from "react"
import { ID, Models, Permission, Query, Role } from "react-native-appwrite"

const DATABASE_ID = "6b16d70e000e190862f3"
const COLLECTION_ID = "6b16d71e002f31d57926"

export interface Book {
    $id: string
    title: string
    description: string
    price: number
    userId: string
    $createdAt: string
    $updatedAt: string
}

export type BookPayload = {
    title: string
    description: string
    author: string
}

export interface BooksContextType {
    books: Models.DefaultDocument[]
    fetchBooks: () => Promise<void>
    fetchBookById: (id: string) => Promise<Models.DefaultDocument | undefined>
    createBook: (data: BookPayload) => Promise<void>
    deleteBook: (id: string) => Promise<void>
}

export const BooksContext = createContext<BooksContextType | null>(null)

export function BooksProvider({ children }: { children: React.ReactNode }) {
    const [books, setBooks] = useState<Models.DefaultDocument[]>([])
    const { user } = useUserContext()
    async function fetchBooks() {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal("user_id", user?.$id)
                ]
            )
            setBooks(response.documents)
            console.log({ response: response.documents, counts: response.total })
        } catch (error: any) {
            console.error(error.message)
        }
    }

    async function fetchBookById(id: string) {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )

            return response
        } catch (error: any) {
            console.log(error.message)
        }
    }

    async function createBook(data: BookPayload) {
        try {
            await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {
                    ...data,
                    user_id: user?.$id
                },
                [
                    Permission.read(Role.user(user?.$id)),
                    Permission.update(Role.user(user?.$id)),
                    Permission.delete(Role.user(user?.$id))
                ]

            )
        } catch (error: any) {
            console.log(error.message)
        }
    }

    async function deleteBook(id: string) {
        try {
            await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )
        } catch (error: any) {
            console.log(error.message)
        }
    }


    useEffect(() => {
        let unsubscribe: () => void
        const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`

        if (user) {
            fetchBooks()
            unsubscribe = client.subscribe(channel, (response) => {
                const { events } = response
                const payload = response?.payload as Models.DefaultDocument

                if (response.events[0].includes("create")) {
                    setBooks((prevBooks) => [...prevBooks, payload])
                }

                if (events[0].includes("delete")) {
                    setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id))
                }
            })
        } else {
            setBooks([])
        }

        return () => {
            if (unsubscribe) unsubscribe()
        }
    }, [user])
    return (
        <BooksContext.Provider
            value={{ books, fetchBooks, fetchBookById, createBook, deleteBook }}
        >
            {children}
        </BooksContext.Provider>
    )
}