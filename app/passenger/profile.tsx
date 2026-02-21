import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

export default function PassengerProfile() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Mi Perfil</Text>
                <TouchableOpacity onPress={() => router.push('/' as any)}>
                    <Ionicons name="log-out-outline" size={24} color={Colors.danger} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person" size={50} color={Colors.primary} />
                        <View style={styles.badge}><Ionicons name="star" size={12} color="#FFF" /></View>
                    </View>
                    <Text style={styles.name}>Diego Flores</Text>
                    <Text style={styles.email}>diego.flores@example.com</Text>
                    <View style={styles.levelPill}>
                        <Text style={styles.levelText}>Nivel Experto</Text>
                    </View>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Ionicons name="navigate-circle" size={32} color={Colors.primary} style={{ marginBottom: Spacing.xs }} />
                        <Text style={styles.statVal}>142</Text>
                        <Text style={styles.statLbl}>Viajes</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="shield-checkmark" size={32} color={Colors.success} style={{ marginBottom: Spacing.xs }} />
                        <Text style={styles.statVal}>3</Text>
                        <Text style={styles.statLbl}>Reportes</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="leaf" size={32} color={Colors.info} style={{ marginBottom: Spacing.xs }} />
                        <Text style={styles.statVal}>45kg</Text>
                        <Text style={styles.statLbl}>CO2 Ahorrado</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Mi Actividad Reciente</Text>

                    <View style={styles.activityCard}>
                        <View style={styles.activityIcon}><Ionicons name="bus" size={20} color={Colors.textSecondary} /></View>
                        <View style={styles.activityBody}>
                            <Text style={styles.activityTitle}>Viaje a Miraflores</Text>
                            <Text style={styles.activitySub}>Hace 2 horas • S/ 3.50</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors.border} />
                    </View>

                    <View style={styles.activityCard}>
                        <View style={[styles.activityIcon, { backgroundColor: Colors.warning + '20' }]}><Ionicons name="warning" size={20} color={Colors.warning} /></View>
                        <View style={styles.activityBody}>
                            <Text style={styles.activityTitle}>Reporte: Exceso de velocidad</Text>
                            <Text style={styles.activitySub}>Resuelto favorablemente • +50 pts</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors.border} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Configuración</Text>
                    {['Métodos de Pago', 'Direcciones Guardadas', 'Privacidad y Seguridad', 'Centro de Ayuda'].map((item, i) => (
                        <TouchableOpacity key={i} style={styles.settingItem}>
                            <Text style={styles.settingText}>{item}</Text>
                            <Ionicons name="chevron-forward" size={20} color={Colors.border} />
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
    headerTitle: { fontSize: FontSize.xl, fontWeight: '800', color: Colors.textPrimary },
    profileHeader: { alignItems: 'center', paddingVertical: Spacing.xl },
    avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', ...Shadow.md, marginBottom: Spacing.md },
    badge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: Colors.warning, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.background },
    name: { fontSize: FontSize.xxl, fontWeight: '800', color: Colors.textPrimary },
    email: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2 },
    levelPill: { backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, marginTop: Spacing.sm },
    levelText: { color: Colors.primary, fontWeight: '700', fontSize: FontSize.xs },
    statsRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.xl },
    statCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', ...Shadow.sm },
    statVal: { fontSize: FontSize.xl, fontWeight: '800', color: Colors.textPrimary },
    statLbl: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
    section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.xl },
    sectionTitle: { fontSize: FontSize.md, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.md },
    activityCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, ...Shadow.sm },
    activityIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
    activityBody: { flex: 1 },
    activityTitle: { fontSize: FontSize.md, fontWeight: '600', color: Colors.textPrimary },
    activitySub: { fontSize: FontSize.xs, color: Colors.textSecondary, marginTop: 4 },
    settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
    settingText: { fontSize: FontSize.md, color: Colors.textPrimary },
});
