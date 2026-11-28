import { UseContext } from '@/context/user-context'
import { useContext } from 'react'

const useUserContext = () => {
    const context = useContext(UseContext)

    if (!context) {
        throw new Error("useUser must be used within a UserProvider")
    }

    return context
}

export default useUserContext