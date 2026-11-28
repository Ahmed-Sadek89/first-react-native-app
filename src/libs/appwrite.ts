import { Account, Avatars, Client } from "react-native-appwrite"

export const client = new Client()

client
    .setProject('6b01c27700018b34b489')
    .setPlatform('dev.first-app.com')

export const account = new Account(client)
export const avatars = new Avatars(client)