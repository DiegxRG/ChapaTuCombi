import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';

const { width } = Dimensions.get('window');

// Circular progress chart component for rating
const RatingChart = ({ rating }: { rating: number }) => {
    const size = 120;
    const strokeWidth = 12;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const percent = rating / 5;
    const strokeDashoffset = circumference - percent * circumference;

    return (
        <View style={styles.chartWrapper}>
            <Svg width={size} height={size}>
                <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
                    <Circle stroke={Colors.border} fill="none" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} />
                    <Circle stroke={Colors.warning} fill="none" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" />
                </G>
            </Svg>
            <View style={styles.chartTextWrapper}>
                <Text style={styles.chartVal}>{rating.toFixed(1)}</Text>
                <View style={{ flexDirection: 'row' }}>
                    {[1, 2, 3, 4, 5].map(i => <Ionicons key={i} name="star" size={10} color={i <= Math.round(rating) ? Colors.warning : Colors.border} />)}
                </View>
            </View>
        </View>
    );
};

export default function DriverProfile() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Perfil del Chofer</Text>
                <TouchableOpacity onPress={() => router.push('/' as any)}>
                    <Ionicons name="log-out-outline" size={24} color={Colors.danger} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person" size={50} color={Colors.primary} />
                        <View style={[styles.badge, { backgroundColor: Colors.success, borderColor: Colors.background }]}><Ionicons name="checkmark" size={12} color="#FFF" /></View>
                    </View>
                    <Text style={styles.name}>Carlos Mendoza</Text>
                    <Text style={styles.email}>A1B-234 • Ruta 73 (Ate - Callao)</Text>

                    <View style={styles.tagRow}>
                        <View style={styles.statusPill}><View style={styles.statusDot} /><Text style={styles.statusText}>Activo</Text></View>
                        <View style={styles.verifiedPill}><Ionicons name="shield-checkmark" size={12} color={Colors.primary} /><Text style={styles.verifiedText}> Documentos OK</Text></View>
                    </View>
                </View>

                <View style={styles.ratingSection}>
                    <RatingChart rating={4.8} />
                    <View style={styles.ratingInfo}>
                        <Text style={styles.ratingTitle}>Excelente Servicio</Text>
                        <Text style={styles.ratingDesc}>Estás en el 10% superior de choferes de tu ruta. ¡Sigue así!</Text>
                        <View style={styles.statsMiniRow}>
                            <View style={styles.statMini}><Text style={styles.statMiniVal}>2.4k</Text><Text style={styles.statMiniLbl}>Viajes</Text></View>
                            <View style={styles.statMini}><Text style={styles.statMiniVal}>1</Text><Text style={styles.statMiniLbl}>Strikes</Text></View>
                            <View style={styles.statMini}><Text style={styles.statMiniVal}>98%</Text><Text style={styles.statMiniLbl}>Cumplimiento</Text></View>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Vehículo Asignado</Text>
                    <View style={styles.vehicleCard}>
                        <View style={styles.vehicleIcon}><Ionicons name="bus" size={32} color={Colors.primary} /></View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.vehicleName}>Toyota Coaster 2018</Text>
                            <Text style={styles.vehiclePlate}>Placa: A1B-234</Text>
                            <Text style={styles.vehicleCompany}>Empresa: ETRASA S.A.</Text>
                        </View>
                        <View style={styles.vehicleStatus}><Text style={styles.vehicleStatusTxt}>SOAT Activo</Text></View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Documentos Legales</Text>
                    {[
                        { title: 'Licencia de Conducir (A-IIa)', status: 'Válido hasta 2028', color: Colors.success, icon: 'card' },
                        { title: 'Revisión Técnica', status: 'Vence en 2 meses', color: Colors.warning, icon: 'build' },
                        { title: 'Carnet de Seguridad Vial', status: 'Válido', color: Colors.success, icon: 'school' }
                    ].map((doc, i) => (
                        <View key={i} style={styles.settingItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Ionicons name={doc.icon as any} size={20} color={Colors.textSecondary} style={{ marginRight: Spacing.md }} />
                                <View>
                                    <Text style={styles.settingText}>{doc.title}</Text>
                                    <Text style={[styles.settingSub, { color: doc.color }]}>{doc.status}</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={Colors.border} />
                        </View>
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
    profileHeader: { alignItems: 'center', paddingVertical: Spacing.lg },
    avatarContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', ...Shadow.md, marginBottom: Spacing.md },
    badge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2 },
    name: { fontSize: FontSize.xxl, fontWeight: '800', color: Colors.textPrimary },
    email: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 4 },
    tagRow: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm },
    statusPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.successSoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full },
    statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.success, marginRight: 6 },
    statusText: { color: Colors.success, fontWeight: '700', fontSize: FontSize.xs },
    verifiedPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full },
    verifiedText: { color: Colors.primary, fontWeight: '700', fontSize: FontSize.xs },
    ratingSection: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.xl, ...Shadow.sm },
    chartWrapper: { width: 120, height: 120, justifyContent: 'center', alignItems: 'center' },
    chartTextWrapper: { position: 'absolute', alignItems: 'center' },
    chartVal: { fontSize: FontSize.xxl, fontWeight: '900', color: Colors.textPrimary },
    ratingInfo: { flex: 1, marginLeft: Spacing.lg },
    ratingTitle: { fontSize: FontSize.md, fontWeight: '800', color: Colors.textPrimary, marginBottom: 2 },
    ratingDesc: { fontSize: FontSize.xs, color: Colors.textSecondary, lineHeight: 16, marginBottom: Spacing.sm },
    statsMiniRow: { flexDirection: 'row', gap: Spacing.md },
    statMini: { alignItems: 'center' },
    statMiniVal: { fontSize: FontSize.md, fontWeight: '800', color: Colors.primary },
    statMiniLbl: { fontSize: 9, color: Colors.textMuted },
    section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
    sectionTitle: { fontSize: FontSize.md, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.md },
    vehicleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, padding: Spacing.md, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: Colors.borderLight, ...Shadow.sm },
    vehicleIcon: { width: 48, height: 48, borderRadius: BorderRadius.sm, backgroundColor: Colors.primarySoft, justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
    vehicleName: { fontSize: FontSize.md, fontWeight: '700', color: Colors.textPrimary },
    vehiclePlate: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2 },
    vehicleCompany: { fontSize: FontSize.sm, color: Colors.textMuted, marginTop: 2 },
    vehicleStatus: { backgroundColor: Colors.successSoft, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
    vehicleStatusTxt: { color: Colors.success, fontSize: 10, fontWeight: '800' },
    settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
    settingText: { fontSize: FontSize.sm, fontWeight: '600', color: Colors.textPrimary },
    settingSub: { fontSize: 11, marginTop: 2 },
});
