import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { PARADEROS } from '../../constants/mockData';

const { width } = Dimensions.get('window');

export default function AdminHeatmap() {
    const router = useRouter();
    const [paraderos, setParaderos] = useState(PARADEROS);
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const i = setInterval(() => {
            setParaderos(prev => prev.map(p => ({ ...p, waitingCount: Math.max(0, p.waitingCount + Math.floor(Math.random() * 7) - 3) })));
        }, 4000);
        return () => clearInterval(i);
    }, []);

    useEffect(() => {
        Animated.loop(Animated.sequence([
            Animated.timing(pulseAnim, { toValue: 1.25, duration: 800, useNativeDriver: true }),
            Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        ])).start();
    }, []);

    const getIntensityColor = (c: number) => c >= 25 ? Colors.danger : c >= 15 ? Colors.warning : Colors.success;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Demanda en Vivo</Text>
                <Ionicons name="filter" size={24} color={Colors.textSecondary} />
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statBox}>
                    <Text style={styles.statVal}>{paraderos.reduce((s, p) => s + p.waitingCount, 0)}</Text>
                    <Text style={styles.statLbl}>Pasajeros Esperando</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: Colors.danger }]}>2.5x</Text>
                    <Text style={styles.statLbl}>Tarifa Dinámica Máx</Text>
                </View>
            </View>

            <View style={styles.mapArea}>
                <MapView
                    style={StyleSheet.absoluteFillObject}
                    provider={PROVIDER_DEFAULT}
                    initialRegion={{
                        latitude: -12.100,
                        longitude: -77.030,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    }}
                >
                    {paraderos.map((p, i) => (
                        <Marker key={p.id} coordinate={{ latitude: p.lat, longitude: p.lng }}>
                            <Animated.View style={[styles.heatSpot, p.waitingCount >= 25 && { transform: [{ scale: pulseAnim }], zIndex: 10 }]}>
                                <View style={[styles.glowRing, { backgroundColor: getIntensityColor(p.waitingCount) + '40', transform: [{ scale: p.waitingCount / 10 }] }]} />
                                <View style={[styles.spotCore, { backgroundColor: getIntensityColor(p.waitingCount) }]}>
                                    <Text style={styles.spotCount}>{p.waitingCount}</Text>
                                </View>
                            </Animated.View>
                        </Marker>
                    ))}
                </MapView>
            </View>

            <View style={styles.legendCard}>
                <Text style={styles.legendTitle}>Leyenda de Demanda</Text>
                <View style={styles.legendRow}>
                    <View style={styles.legendItem}><View style={[styles.lDot, { backgroundColor: Colors.danger }]} /><Text style={styles.lTxt}>Alta (25+)</Text></View>
                    <View style={styles.legendItem}><View style={[styles.lDot, { backgroundColor: Colors.warning }]} /><Text style={styles.lTxt}>Media (15-24)</Text></View>
                    <View style={styles.legendItem}><View style={[styles.lDot, { backgroundColor: Colors.success }]} /><Text style={styles.lTxt}>Baja (0-14)</Text></View>
                </View>
            </View>

            <View style={styles.actionCard}>
                <Text style={styles.actionTitle}>Acción Sugerida (IA)</Text>
                <Text style={styles.actionDesc}>Desvía 3 unidades de la ruta B hacia la ruta A (Javier Prado) para cubrir la demanda crítica.</Text>
                <TouchableOpacity style={styles.actionBtn} onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); alert('Notificación enviada a la flota B'); }}>
                    <Ionicons name="send" size={18} color={Colors.textWhite} style={{ marginRight: 8 }} />
                    <Text style={styles.actionTxt}>Enviar Notificación a Flota</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    statsRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.sm },
    statBox: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', ...Shadow.sm },
    statVal: { color: Colors.primary, fontSize: FontSize.xxl, fontWeight: '900' },
    statLbl: { color: Colors.textSecondary, fontSize: FontSize.xs, marginTop: 2 },
    mapArea: { flex: 1, backgroundColor: '#1A2A22', marginHorizontal: Spacing.lg, borderRadius: BorderRadius.xxl, overflow: 'hidden', position: 'relative', borderWidth: 1, borderColor: '#2E4C3B' },
    gridLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#2E4C3B80' },
    gridLineV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: '#2E4C3B80' },
    heatSpot: { position: 'absolute', alignItems: 'center', justifyContent: 'center', width: 80, height: 80 },
    glowRing: { position: 'absolute', width: 40, height: 40, borderRadius: 20 },
    spotCore: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', ...Shadow.md, borderWidth: 2, borderColor: '#FFF' },
    spotCount: { color: '#FFF', fontSize: FontSize.sm, fontWeight: '800' },
    spotName: { color: '#E8F4EC', fontSize: 10, marginTop: 4, textAlign: 'center', backgroundColor: '#00000080', paddingHorizontal: 4, borderRadius: 4 },
    legendCard: { marginHorizontal: Spacing.lg, marginTop: Spacing.md, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, ...Shadow.sm },
    legendTitle: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '700', marginBottom: Spacing.sm },
    legendRow: { flexDirection: 'row', justifyContent: 'space-between' },
    legendItem: { flexDirection: 'row', alignItems: 'center' },
    lDot: { width: 12, height: 12, borderRadius: 6, marginRight: 6 },
    lTxt: { color: Colors.textSecondary, fontSize: FontSize.xs },
    actionCard: { margin: Spacing.lg, backgroundColor: Colors.primarySoft, borderRadius: BorderRadius.xl, padding: Spacing.md, borderWidth: 1, borderColor: Colors.primary + '30' },
    actionTitle: { color: Colors.primary, fontSize: FontSize.md, fontWeight: '800', marginBottom: Spacing.xs },
    actionDesc: { color: Colors.textPrimary, fontSize: FontSize.sm, lineHeight: 20, marginBottom: Spacing.md },
    actionBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.primary, paddingVertical: Spacing.md, borderRadius: BorderRadius.lg, alignItems: 'center', ...Shadow.colored(Colors.primary) },
    actionTxt: { color: Colors.textWhite, fontSize: FontSize.md, fontWeight: '700' },
});
