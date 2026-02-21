import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../constants/theme';

const { width } = Dimensions.get('window');

const ROLES = [
    {
        id: 'passenger', title: 'Soy Pasajero', subtitle: 'Encuentra tu combi y viaja seguro',
        icon: 'person', route: '/passenger/home',
        bgColor: Colors.primarySoft, borderColor: Colors.primary, iconColor: Colors.primary,
    },
    {
        id: 'driver', title: 'Soy Chofer', subtitle: 'Gestiona tu ruta y tus pasajeros',
        icon: 'bus', route: '/driver/home',
        bgColor: Colors.secondarySoft, borderColor: Colors.secondary, iconColor: Colors.secondary,
    },
    {
        id: 'admin', title: 'Administrador', subtitle: 'Control de flota y operaciones',
        icon: 'bar-chart', route: '/admin/dashboard',
        bgColor: '#F3F0FF', borderColor: '#8B5CF6', iconColor: '#8B5CF6',
    },
];

export default function RoleSelectScreen() {
    const router = useRouter();

    const handleSelect = (route: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        router.push(route as any);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Image source={require('../assets/logo-transparent.png')} style={styles.logo} resizeMode="contain" />
                <Text style={styles.appName}>Chapa Tu Combi</Text>
                <Text style={styles.tagline}>Tu datero digital de confianza</Text>
            </View>

            <View style={styles.rolesContainer}>
                <Text style={styles.selectLabel}>¿Cómo deseas ingresar?</Text>
                {ROLES.map((role) => (
                    <TouchableOpacity
                        key={role.id} activeOpacity={0.8} onPress={() => handleSelect(role.route)}
                        style={styles.cardWrapper}
                    >
                        <LinearGradient
                            colors={['#FFFFFF', '#FFFFFF', role.bgColor]}
                            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                            style={[styles.roleCard, { borderColor: role.borderColor + '30' }]}
                        >
                            <View style={[styles.roleIconWrap, { backgroundColor: role.bgColor }]}>
                                <Ionicons name={role.icon as any} size={28} color={role.iconColor} />
                            </View>
                            <View style={styles.roleTextWrap}>
                                <Text style={styles.roleTitle}>{role.title}</Text>
                                <Text style={styles.roleSubtitle}>{role.subtitle}</Text>
                            </View>
                            <View style={[styles.arrowCircle, { backgroundColor: role.bgColor }]}>
                                <Ionicons name="arrow-forward" size={18} color={role.borderColor} />
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </View>
            <Text style={styles.version}>v2.0.0 — Modos Premium</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: Spacing.lg },
    header: { alignItems: 'center', paddingTop: 60, marginBottom: Spacing.xl },
    logo: { width: 330, height: 160, marginBottom: Spacing.md },
    appName: { fontSize: FontSize.hero, fontWeight: '900', color: Colors.primary, textAlign: 'center' },
    tagline: { fontSize: FontSize.md, color: Colors.textSecondary, marginTop: Spacing.xs },
    rolesContainer: { flex: 1, paddingHorizontal: Spacing.sm },
    selectLabel: { fontSize: FontSize.lg, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.lg, paddingLeft: Spacing.xs },
    cardWrapper: { marginBottom: Spacing.md, ...Shadow.md, borderRadius: BorderRadius.xl },
    roleCard: {
        flexDirection: 'row', alignItems: 'center',
        borderRadius: BorderRadius.xl, borderWidth: 1.5, padding: Spacing.lg,
    },
    roleIconWrap: { width: 56, height: 56, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
    roleTextWrap: { flex: 1 },
    roleTitle: { fontSize: FontSize.xl, fontWeight: '700', color: Colors.textPrimary },
    roleSubtitle: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2 },
    arrowCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
    version: { textAlign: 'center', color: Colors.textMuted, fontSize: FontSize.xs, paddingBottom: Spacing.lg },
});
