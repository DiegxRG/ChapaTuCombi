import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect, Line } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { INCIDENTS } from '../../constants/mockData';

const { width } = Dimensions.get('window');
const CHART_W = width - Spacing.lg * 2 - 32;

export default function AdminDashboard() {
    const router = useRouter();
    const [incidents, setIncidents] = useState(INCIDENTS.slice(0, 3));
    const hourlyTrips = [45, 80, 150, 120, 90, 60, 110, 180, 210, 160];
    const maxT = Math.max(...hourlyTrips);

    useEffect(() => { const i = setInterval(() => { setIncidents(p => [...p]); }, 5000); return () => clearInterval(i); }, []);

    const getStatusColor = (s: string) => s === 'pending' ? Colors.warning : s === 'escalated' ? Colors.danger : Colors.success;
    const getStatusLabel = (s: string) => s === 'pending' ? 'Pendiente' : s === 'escalated' ? 'Escalado' : 'Resuelto';

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={require('../../assets/logo-transparent.png')} style={styles.headerLogo} resizeMode="contain" />
                    <View>
                        <Text style={styles.headerTitle}>Centro de Control</Text>
                        <Text style={styles.headerSub}>Admin Central • En Vivo</Text>
                    </View>
                </View>
                <Ionicons name="settings" size={24} color={Colors.textSecondary} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.quickNavRow}>
                    <TouchableOpacity style={styles.quickNavBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/admin/heatmap' as any); }}>
                        <Ionicons name="map" size={28} color={Colors.primary} style={{ marginBottom: 4 }} />
                        <Text style={styles.quickNavTxt}>Mapa de Calor</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickNavBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/admin/fleet' as any); }}>
                        <Ionicons name="bus" size={28} color={Colors.primary} style={{ marginBottom: 4 }} />
                        <Text style={styles.quickNavTxt}>Gestión Flota</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickNavBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/admin/onboarding-company' as any); }}>
                        <Ionicons name="business" size={28} color={Colors.primary} style={{ marginBottom: 4 }} />
                        <Text style={styles.quickNavTxt}>Registrar</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.kpiGrid}>
                    {[
                        ['bus', Colors.success, '142', 'Combis Activas'],
                        ['people', Colors.info, '3,842', 'Pax Hoy'],
                        ['warning', Colors.danger, '8', 'Alertas IA'],
                        ['alert-circle', Colors.warning, '12', 'Incidentes']
                    ].map(([icon, color, val, lbl], i) => (
                        <View key={i} style={styles.kpiCard}>
                            <View style={[styles.kpiIcon, { backgroundColor: (color as string) + '20' }]}>
                                <Ionicons name={icon as any} size={20} color={color as string} />
                            </View>
                            <Text style={styles.kpiVal}>{val as string}</Text>
                            <Text style={styles.kpiLbl}>{lbl as string}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.chartCard}>
                    <Text style={styles.chartTitle}>Flujo de Viajes (Hoy)</Text>
                    <Svg width={CHART_W} height={120}>
                        {[0, 0.5, 1].map((r, i) => <Line key={i} x1={0} y1={120 * (1 - r)} x2={CHART_W} y2={120 * (1 - r)} stroke={Colors.border} strokeWidth={1} strokeDasharray="4,4" />)}
                        {hourlyTrips.map((t, i) => {
                            const h = (t / maxT) * 100; const bw = (CHART_W / hourlyTrips.length) - 4;
                            return <Rect key={i} x={i * (bw + 4) + 2} y={120 - h} width={bw} height={h} rx={4} fill={Colors.primary} opacity={i === hourlyTrips.length - 1 ? 1 : 0.6} />
                        })}
                    </Svg>
                </View>

                <View style={styles.feedHeader}><Text style={styles.sectionTitle}>Incidentes Recientes</Text><TouchableOpacity><Text style={styles.viewAll}>Ver Todos</Text></TouchableOpacity></View>
                <View style={{ paddingHorizontal: Spacing.lg }}>
                    {incidents.map(inc => (
                        <View key={inc.id} style={styles.incCard}>
                            <View style={styles.incTop}>
                                <View style={[styles.incStatus, { backgroundColor: getStatusColor(inc.status) + '20' }]}>
                                    <Text style={[styles.incStatusTxt, { color: getStatusColor(inc.status) }]}>{getStatusLabel(inc.status)}</Text>
                                </View>
                                <Text style={styles.incDate}>{inc.date}</Text>
                            </View>
                            <Text style={styles.incType}>{inc.type}</Text>
                            <Text style={styles.incDesc} numberOfLines={2}>{inc.description}</Text>
                            <View style={styles.incFooter}>
                                <Text style={styles.incReporter}><Ionicons name="person" size={12} color={Colors.textSecondary} /> {inc.reporterName} ({inc.reporterRole === 'driver' ? 'Chofer' : 'Pasajero'})</Text>
                            </View>
                        </View>
                    ))}
                </View>
                <View style={{ height: Spacing.xxl }} />
            </ScrollView>


        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
    headerLogo: { width: 44, height: 20, marginRight: Spacing.sm },
    headerTitle: { color: Colors.textPrimary, fontSize: FontSize.xl, fontWeight: '800' },
    headerSub: { color: Colors.textSecondary, fontSize: FontSize.sm },
    quickNavRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.md, marginBottom: Spacing.lg },
    quickNavBtn: { flex: 1, backgroundColor: Colors.primarySoft, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', borderWidth: 1, borderColor: Colors.primary + '30' },
    quickNavTxt: { color: Colors.primary, fontSize: FontSize.sm, fontWeight: '700', marginTop: 4 },
    kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.lg },
    kpiCard: { width: (width - Spacing.lg * 2 - Spacing.sm) / 2, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, ...Shadow.sm },
    kpiIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs },
    kpiVal: { color: Colors.textPrimary, fontSize: FontSize.xl, fontWeight: '800' },
    kpiLbl: { color: Colors.textSecondary, fontSize: FontSize.xs },
    chartCard: { marginHorizontal: Spacing.lg, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.lg, ...Shadow.sm },
    chartTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', marginBottom: Spacing.md },
    feedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    sectionTitle: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    viewAll: { color: Colors.primary, fontSize: FontSize.sm, fontWeight: '600' },
    incCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, borderLeftWidth: 4, borderLeftColor: Colors.danger, ...Shadow.sm },
    incTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
    incStatus: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
    incStatusTxt: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
    incDate: { color: Colors.textMuted, fontSize: FontSize.xs },
    incType: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', marginBottom: 2 },
    incDesc: { color: Colors.textSecondary, fontSize: FontSize.sm, lineHeight: 18, marginBottom: 8 },
    incFooter: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: Colors.borderLight, paddingTop: Spacing.xs },
    incReporter: { color: Colors.textMuted, fontSize: FontSize.xs },
});
