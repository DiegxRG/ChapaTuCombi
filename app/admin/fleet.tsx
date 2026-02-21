import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { FLEET_DRIVERS, FleetDriver } from '../../constants/mockData';

export default function AdminFleet() {
    const router = useRouter();
    const [drivers, setDrivers] = useState<FleetDriver[]>(FLEET_DRIVERS);
    const [filter, setFilter] = useState<'all' | 'active' | 'suspended'>('all');
    const [selectedDriver, setSelectedDriver] = useState<FleetDriver | null>(null);

    const filtered = drivers.filter(d => filter === 'all' ? true : filter === 'active' ? d.status === 'active' : d.status !== 'active');

    const handleSuspend = (id: string) => {
        Alert.alert('Suspender Chofer', '¿Estás seguro de suspender temporalmente a este chofer?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Suspender', style: 'destructive', onPress: () => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    setDrivers(prev => prev.map(d => d.id === id ? { ...d, status: 'suspended-temp' } : d));
                    setSelectedDriver(null);
                }
            }
        ]);
    };

    const handleReactivate = (id: string) => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setDrivers(prev => prev.map(d => d.id === id ? { ...d, status: 'active', strikes: 0 } : d));
        setSelectedDriver(null);
    };

    const getStatusColor = (s: string) => s === 'active' ? Colors.success : s === 'suspended-temp' ? Colors.warning : Colors.danger;
    const getStatusLabel = (s: string) => s === 'active' ? 'Activo' : s === 'suspended-temp' ? 'Suspensión 24h' : 'Suspendido Permanente';

    return (
        <SafeAreaView style={styles.container}>
            {selectedDriver ? (
                <View style={styles.detailView}>
                    <TouchableOpacity onPress={() => setSelectedDriver(null)} style={styles.closeBtn}>
                        <Ionicons name="close" size={28} color={Colors.textSecondary} />
                    </TouchableOpacity>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.detHeader}>
                            <View style={styles.detAvatar}><Ionicons name="person" size={48} color={Colors.primary} /></View>
                            <Text style={styles.detName}>{selectedDriver.name}</Text>
                            <View style={[styles.statusPill, { backgroundColor: getStatusColor(selectedDriver.status) + '15' }]}>
                                <View style={[styles.statusDot, { backgroundColor: getStatusColor(selectedDriver.status) }]} />
                                <Text style={[styles.statusTxt, { color: getStatusColor(selectedDriver.status) }]}>{getStatusLabel(selectedDriver.status)}</Text>
                            </View>
                        </View>

                        <View style={styles.strikesSection}>
                            <Text style={styles.sectionLbl}>Strikes de IA</Text>
                            <View style={styles.strikesRow}>
                                {[1, 2, 3, 4, 5].map(s => (
                                    <View key={s} style={[styles.strikeDot, s <= selectedDriver.strikes ? { backgroundColor: Colors.danger } : {}]} />
                                ))}
                            </View>
                            <Text style={styles.strikesSub}>{selectedDriver.strikes}/5 faltas acumuladas</Text>
                        </View>

                        {selectedDriver.status !== 'active' && (
                            <View style={styles.appealBox}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Ionicons name="document-text" size={20} color={Colors.primary} style={{ marginRight: 8 }} />
                                    <Text style={styles.appealTitle}>Apelación Pendiente</Text>
                                </View>
                                <Text style={styles.appealDesc}>"El exceso de velocidad registrado fue porque llevaba a una pasajera de emergencia médica al hospital. Adjunto foto del parte médico."</Text>
                                <TouchableOpacity style={styles.viewDocBtn}>
                                    <Text style={styles.viewDocTxt}>📄 Ver Evidencia (PDF)</Text>
                                </TouchableOpacity>
                                <View style={styles.appealActions}>
                                    <TouchableOpacity style={styles.rejBtn}><Text style={styles.rejTxt}>Rechazar</Text></TouchableOpacity>
                                    <TouchableOpacity style={styles.accBtn} onPress={() => handleReactivate(selectedDriver.id)}><Text style={styles.accTxt}>Aceptar y Reactivar</Text></TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <View style={styles.statsGrid}>
                            <View style={styles.sCard}><Text style={styles.sVal}>{selectedDriver.rating}</Text><Text style={styles.sLbl}>Rating</Text></View>
                            <View style={styles.sCard}><Text style={styles.sVal}>{selectedDriver.tripsToday}</Text><Text style={styles.sLbl}>Viajes Hoy</Text></View>
                            <View style={styles.sCard}><Text style={styles.sVal}>S/ {selectedDriver.earningsToday}</Text><Text style={styles.sLbl}>Generado</Text></View>
                        </View>

                        <Text style={styles.sectionLbl}>Acciones Administrativas</Text>
                        {selectedDriver.status === 'active' ? (
                            <TouchableOpacity style={styles.suspendBtn} onPress={() => handleSuspend(selectedDriver.id)}>
                                <Ionicons name="warning" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                                <Text style={styles.suspendTxt}>Suspender Temporalmente (24h)</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity style={styles.reactivateBtn} onPress={() => handleReactivate(selectedDriver.id)}>
                                <Ionicons name="checkmark-circle" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                                <Text style={styles.reactivateTxt}>Reactivar Manualmente</Text>
                            </TouchableOpacity>
                        )}
                        <View style={{ height: Spacing.xxl }} />
                    </ScrollView>
                </View>
            ) : (
                <>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                        <Text style={styles.title}>Flota de Choferes</Text>
                        <Ionicons name="search" size={24} color={Colors.textSecondary} />
                    </View>
                    <View style={styles.filters}>
                        {['all', 'active', 'suspended'].map(f => (
                            <TouchableOpacity key={f} onPress={() => { setFilter(f as any); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                                style={[styles.filterBtn, filter === f && styles.filterBtnActive]}>
                                <Text style={[styles.filterTxt, filter === f && styles.filterTxtActive]}>
                                    {f === 'all' ? 'Todos' : f === 'active' ? 'Activos' : 'Suspendidos'}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <ScrollView style={{ flex: 1, paddingHorizontal: Spacing.lg }}>
                        {filtered.map(driver => (
                            <TouchableOpacity key={driver.id} style={styles.driverCard} onPress={() => { setSelectedDriver(driver); Haptics.selectionAsync(); }}>
                                <View style={styles.dAvatar}><Ionicons name="person" size={24} color={Colors.primary} /></View>
                                <View style={styles.dInfo}>
                                    <Text style={styles.dName}>{driver.name}</Text>
                                    <Text style={styles.dMeta}>{driver.routeName} | {driver.plate}</Text>
                                </View>
                                <View style={styles.dRight}>
                                    <View style={[styles.statusPillSmall, { backgroundColor: getStatusColor(driver.status) + '15' }]}>
                                        <View style={[styles.statusDot, { backgroundColor: getStatusColor(driver.status) }]} />
                                    </View>
                                    <Text style={styles.dRating}><Ionicons name="star" size={10} color={Colors.warning} /> {driver.rating}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                        <View style={{ height: Spacing.xxl }} />
                    </ScrollView>
                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    filters: { flexDirection: 'row', paddingHorizontal: Spacing.lg, marginBottom: Spacing.md, gap: Spacing.sm },
    filterBtn: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.border },
    filterBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    filterTxt: { color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '600' },
    filterTxtActive: { color: Colors.textWhite },
    driverCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.borderLight, ...Shadow.sm },
    dAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
    dInfo: { flex: 1 },
    dName: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700' },
    dMeta: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
    dRight: { alignItems: 'flex-end', justifyContent: 'center' },
    statusPillSmall: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
    dRating: { color: Colors.textSecondary, fontSize: 10, fontWeight: '800' },

    // Detail View
    detailView: { flex: 1, paddingHorizontal: Spacing.lg },
    closeBtn: { alignSelf: 'flex-end', paddingVertical: Spacing.sm },
    detHeader: { alignItems: 'center', marginTop: Spacing.md, marginBottom: Spacing.xl },
    detAvatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center', ...Shadow.md },
    detName: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800', marginTop: Spacing.md },
    statusPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, marginTop: Spacing.sm },
    statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
    statusTxt: { fontSize: FontSize.sm, fontWeight: '800' },
    strikesSection: { backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.lg, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
    sectionLbl: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', marginBottom: Spacing.sm },
    strikesRow: { flexDirection: 'row', gap: 8, marginBottom: Spacing.sm },
    strikeDot: { flex: 1, height: 12, borderRadius: 6, backgroundColor: Colors.borderLight },
    strikesSub: { color: Colors.textMuted, fontSize: FontSize.sm },
    appealBox: { backgroundColor: Colors.primarySoft, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.lg, borderWidth: 1, borderColor: Colors.primary + '30' },
    appealTitle: { color: Colors.primary, fontSize: FontSize.md, fontWeight: '800' },
    appealDesc: { color: Colors.textPrimary, fontSize: FontSize.sm, fontStyle: 'italic', lineHeight: 20, marginTop: Spacing.xs, marginBottom: Spacing.md },
    viewDocBtn: { alignSelf: 'flex-start', backgroundColor: '#FFF', paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, borderRadius: BorderRadius.md, marginBottom: Spacing.md },
    viewDocTxt: { color: Colors.textSecondary, fontSize: FontSize.xs, fontWeight: '600' },
    appealActions: { flexDirection: 'row', gap: Spacing.sm },
    rejBtn: { flex: 1, paddingVertical: Spacing.sm, alignItems: 'center', borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: Colors.border },
    rejTxt: { color: Colors.textSecondary, fontWeight: '700' },
    accBtn: { flex: 1, backgroundColor: Colors.primary, paddingVertical: Spacing.sm, alignItems: 'center', borderRadius: BorderRadius.lg },
    accTxt: { color: Colors.textWhite, fontWeight: '700' },
    statsGrid: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl },
    sCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', ...Shadow.sm, borderWidth: 1, borderColor: Colors.borderLight },
    sVal: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '800' },
    sLbl: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 4 },
    suspendBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.danger, paddingVertical: Spacing.md, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.danger) },
    suspendTxt: { color: Colors.textWhite, fontSize: FontSize.md, fontWeight: '700' },
    reactivateBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.success, paddingVertical: Spacing.md, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.success) },
    reactivateTxt: { color: Colors.textWhite, fontSize: FontSize.md, fontWeight: '700' },
});
