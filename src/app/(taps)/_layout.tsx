import { Tabs } from 'expo-router'

const TabsLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name='index' options={{ title: "Homepage" }} />
            <Tabs.Screen name='subscription' options={{ title: "Subscription" }} />
            <Tabs.Screen name='insights' options={{ title: "Insights" }} />
            <Tabs.Screen name='subscription/[id]' options={{ href: null }} />

        </Tabs>
    )
}

export default TabsLayout