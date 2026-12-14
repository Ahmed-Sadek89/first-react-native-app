import { BooksContext } from "@/context/book-context"
import { useContext } from "react"

export function useBooks() {
    const context = useContext(BooksContext)

    if (!context) {
        throw new Error("useBooks must be used within a BooksProvider")
    }

    return context
}