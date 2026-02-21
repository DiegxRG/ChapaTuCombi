import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DriverLayout() {
    const insets = useSafeAreaInsets();
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: Colors.surface,
                    borderTopWidth: 0,
                    elevation: 10,
                    shadowOpacity: 0.1,
                    height: 65 + insets.bottom,
                    paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                    marginTop: 2,
                },
                tabBarItemStyle: {
                    paddingVertical: 0,
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textMuted,
            }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Panel',
                    tabBarIcon: ({ color }) => <Ionicons name="speedometer" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="earnings"
                options={{
                    title: 'Ganancias',
                    tabBarIcon: ({ color }) => <Ionicons name="cash" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Perfil',
                    tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="pro-mode"
                options={{
                    title: 'IA PRO',
                    tabBarIcon: ({ color }) => <Ionicons name="rocket" size={24} color={color} />,
                }}
            />
            {/* Screens that are hidden from the tab bar but inside the flow */}
            <Tabs.Screen name="report" options={{ href: null, tabBarStyle: { display: 'none' } }} />
            <Tabs.Screen name="rating" options={{ href: null, tabBarStyle: { display: 'none' } }} />
            <Tabs.Screen name="qr-scanner" options={{ href: null, tabBarStyle: { display: 'none' } }} />
        </Tabs>
    );
}
