import useUserContext from '@/hooks/use-user-context'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'
import { Text } from 'react-native'

const UserOnly = ({ children }: { children: React.ReactNode }) => {
  const { user, authChecked } = useUserContext()
  const router = useRouter()

  useEffect(() => {
    if (authChecked && user === null) {
      router.replace("/login")
    }
  }, [user, authChecked])


  if (!authChecked || !user) {
    return (
      <Text>Loading</Text>
    )
  }

  return children
}

export default UserOnly