import { Account, Avatars, Client, Databases } from "react-native-appwrite"

export const client = new Client()

client
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('6b01c27700018b34b489')
    .setPlatform('dev.first-app.com')

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)