
import { account } from '@/libs/appwrite';
import React, { createContext, useEffect, useState } from 'react';
import { ID } from 'react-native-appwrite';

interface User {
    [key: string]: any;
}

interface UserContextType {
    user: User | null;
    authChecked: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

export const UseContext = createContext<UserContextType | undefined>(undefined);

interface UserContextProviderProps {
    children: React.ReactNode;
}

const UserContextProvider = ({ children }: UserContextProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [authChecked, setAuthChecked] = useState(false)


    const login = async (email: string, password: string): Promise<void> => {
        try {
            await account.createEmailPasswordSession(email, password);
            const response = await account.get()
            setUser(response)
        } catch (error: any) {
            throw Error(error.message)
        }
    };

    const register = async (email: string, password: string): Promise<void> => {
        try {
            await account.create(ID.unique(), email, password);
            await login(email, password)
        } catch (error: any) {
            throw Error(error.message)
        }
    };

    const logout = async (): Promise<void> => {
        await account.deleteSession("current").then(() => {
            console.log("user logged out !")
        })
        setUser(null);
    };


    async function getInitialUserValue() {
        try {
            const res = await account.get()
            setUser(res)
        } catch (error) {
            setUser(null)
        } finally {
            setAuthChecked(true)
        }
    }

    useEffect(() => {
        getInitialUserValue()
    }, [])

    return (
        <UseContext.Provider
            value={{
                user,
                authChecked,
                login,
                register,
                logout,
            }}
        >
            {children}
        </UseContext.Provider>
    );
};

export default UserContextProvider;
