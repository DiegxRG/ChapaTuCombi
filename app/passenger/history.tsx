import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { TRIP_HISTORY } from '../../constants/mockData';

export default function HistoryScreen() {
    const router = useRouter();
    const getStatusColor = (s: string) => s === 'completed' ? Colors.success : s === 'cancelled' ? Colors.danger : Colors.primary;
    const getStatusLabel = (s: string) => s === 'completed' ? 'Completado' : s === 'cancelled' ? 'Cancelado' : 'En curso';
    const completed = TRIP_HISTORY.filter(t => t.status === 'completed');

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Historial de Viajes</Text>
                <View style={{ width: 24 }} />
            </View>
            <View style={styles.summaryRow}>
                <View style={styles.summaryCard}>
                    <Text style={styles.sumVal}>{completed.length}</Text>
                    <Text style={styles.sumLbl}>Viajes</Text>
                </View>
                <View style={styles.summaryCard}>
                    <Text style={styles.sumVal}>S/ {completed.reduce((s, t) => s + t.fare, 0).toFixed(2)}</Text>
                    <Text style={styles.sumLbl}>Total pagado</Text>
                </View>
                <View style={styles.summaryCard}>
                    <Text style={styles.sumVal}>{(completed.filter(t => t.rating > 0).reduce((s, t) => s + t.rating, 0) / completed.filter(t => t.rating > 0).length).toFixed(1)} <Ionicons name="star" size={16} color={Colors.warning} /></Text>
                    <Text style={styles.sumLbl}>Rating prom.</Text>
                </View>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>
                {TRIP_HISTORY.map((trip, idx) => (
                    <View key={trip.id} style={[styles.tripCard, idx === 0 && { marginTop: Spacing.sm }]}>
                        <View style={styles.tripHeader}>
                            <Text style={styles.tripDate}>{trip.date}</Text>
                            <View style={[styles.statusPill, { backgroundColor: getStatusColor(trip.status) + '15' }]}>
                                <Text style={[styles.statusText, { color: getStatusColor(trip.status) }]}>{getStatusLabel(trip.status)}</Text>
                            </View>
                        </View>
                        <View style={styles.routeSection}>
                            <View style={styles.routeDots}>
                                <View style={[styles.dot, { backgroundColor: Colors.success }]} />
                                <View style={styles.dotLine} />
                                <View style={[styles.dot, { backgroundColor: Colors.danger }]} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.routeOrigin}>{trip.origin}</Text>
                                <Text style={styles.routeDest}>{trip.destination}</Text>
                            </View>
                        </View>
                        <View style={styles.tripFooter}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Ionicons name="bus" size={16} color={Colors.textMuted} style={{ marginRight: 6 }} />
                                <Text style={styles.tripDriver}>{trip.driverName} ({trip.plate})</Text>
                            </View>
                            <Text style={styles.tripFare}>S/ {trip.fare.toFixed(2)}</Text>
                        </View>
                        {trip.rating > 0 && (
                            <View style={styles.ratingRow}>
                                <Text style={styles.ratingText}>Tu calificación: </Text>
                                {[1, 2, 3, 4, 5].map(s => <Ionicons key={s} name={s <= trip.rating ? "star" : "star-outline"} size={14} color={s <= trip.rating ? Colors.warning : Colors.border} />)}
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    summaryRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, marginVertical: Spacing.md, gap: Spacing.sm },
    summaryCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', borderWidth: 1, borderColor: Colors.borderLight, ...Shadow.sm },
    sumVal: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '900' },
    sumLbl: { color: Colors.textSecondary, fontSize: FontSize.xs, marginTop: 4, fontWeight: '600' },
    tripCard: { backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, marginBottom: Spacing.md, borderRadius: BorderRadius.xl, padding: Spacing.lg, borderWidth: 1, borderColor: Colors.borderLight, ...Shadow.sm },
    tripHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
    tripDate: { color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '600' },
    statusPill: { paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.sm },
    statusText: { fontSize: FontSize.xs, fontWeight: '700', textTransform: 'uppercase' },
    routeSection: { flexDirection: 'row', marginBottom: Spacing.md, backgroundColor: Colors.surfaceLight, padding: Spacing.md, borderRadius: BorderRadius.lg },
    routeDots: { alignItems: 'center', marginRight: Spacing.md, paddingTop: 4 },
    dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: Colors.surface },
    dotLine: { width: 2, height: 20, backgroundColor: Colors.border, marginVertical: 2 },
    routeOrigin: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700' },
    routeDest: { color: Colors.textSecondary, fontSize: FontSize.sm, marginTop: 8 },
    tripFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.borderLight },
    tripDriver: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '600' },
    tripFare: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '900' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.sm, paddingTop: Spacing.sm, borderTopWidth: 1, borderTopColor: Colors.borderLight, borderStyle: 'dashed' as any },
    ratingText: { color: Colors.textMuted, fontSize: FontSize.xs, marginRight: 4 }
});
