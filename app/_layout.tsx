import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../constants/theme';

export default function RootLayout() {
    return (
        <SafeAreaProvider style={{ backgroundColor: Colors.background }}>
            <StatusBar style="dark" backgroundColor={Colors.background} />
            <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: Colors.background } }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="role-select" />
                <Stack.Screen name="passenger" />
                <Stack.Screen name="driver" />
                <Stack.Screen name="admin" />
            </Stack>
        </SafeAreaProvider>
    );
}
