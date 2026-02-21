import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Alert, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { PARADEROS } from '../../constants/mockData';

const { width } = Dimensions.get('window');

export default function DriverHome() {
    const router = useRouter();
    const [paraderos, setParaderos] = useState(PARADEROS);
    const [isOnline, setIsOnline] = useState(true);
    const [passengerCount, setPassengerCount] = useState(0);
    const [earnings, setEarnings] = useState(156.50);
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const panicScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const interval = setInterval(() => {
            setParaderos(prev => prev.map(p => ({ ...p, waitingCount: Math.max(0, p.waitingCount + Math.floor(Math.random() * 5) - 2) })));
            setPassengerCount(prev => prev + Math.floor(Math.random() * 2));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        Animated.loop(Animated.sequence([
            Animated.timing(pulseAnim, { toValue: 1.3, duration: 700, useNativeDriver: true }),
            Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
        ])).start();
    }, []);

    useEffect(() => {
        Animated.loop(Animated.sequence([
            Animated.timing(panicScale, { toValue: 1.05, duration: 1200, useNativeDriver: true }),
            Animated.timing(panicScale, { toValue: 1, duration: 1200, useNativeDriver: true }),
        ])).start();
    }, []);

    const handlePanic = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        Alert.alert('🆘 ALERTA DE EMERGENCIA', '¿Estás seguro de enviar una alerta?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'ENVIAR', style: 'destructive', onPress: () => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    Alert.alert('✅ Alerta Enviada', 'Central y contactos notificados.');
                }
            },
        ]);
    };

    const getBubbleColor = (c: number) => c >= 15 ? Colors.danger : c >= 8 ? Colors.warning : Colors.success;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.headerTitle}>Panel de Chofer</Text>
                <TouchableOpacity style={[styles.statusToggle, isOnline ? styles.online : styles.offline]}
                    onPress={() => { setIsOnline(!isOnline); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
                    <View style={[styles.statusDot, { backgroundColor: isOnline ? Colors.success : Colors.danger }]} />
                    <Text style={styles.statusText}>{isOnline ? 'EN LÍNEA' : 'FUERA'}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.statsBar}>
                <Image source={require('../../assets/logo-transparent.png')} style={styles.driverWatermark} resizeMode="contain" />
                <View style={styles.statItem}><Text style={styles.statVal}>{passengerCount}</Text><Text style={styles.statLbl}>Pasajeros</Text></View>
                <View style={styles.statDiv} />
                <View style={styles.statItem}><Text style={styles.statVal}>S/ {earnings.toFixed(0)}</Text><Text style={styles.statLbl}>Ganancia</Text></View>
                <View style={styles.statDiv} />
                <View style={styles.statItem}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.statVal}>4.8 </Text><Ionicons name="star" size={12} color={Colors.warning} />
                    </View>
                    <Text style={styles.statLbl}>Rating</Text>
                </View>
            </View>

            <View style={styles.mapCard}>
                <View style={[styles.mapInner, { height: 220 }]}>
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
                        {paraderos.map(p => (
                            <Marker key={p.id} coordinate={{ latitude: p.lat, longitude: p.lng }}>
                                <Animated.View style={[styles.markerBody, { transform: [{ scale: p.waitingCount >= 15 ? pulseAnim : 1 }] }]}>
                                    <View style={styles.markerContent}>
                                        <Ionicons name="person" size={12} color="#FFF" style={{ marginRight: 2 }} />
                                        <Text style={styles.pCountMap}>{p.waitingCount}</Text>
                                    </View>
                                    <View style={[styles.markerBubble, { backgroundColor: getBubbleColor(p.waitingCount) }]} />
                                </Animated.View>
                            </Marker>
                        ))}
                    </MapView>
                    <View style={styles.driverPinOverlay}>
                        <Ionicons name="bus" size={32} color={Colors.primary} />
                    </View>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Paraderos Cercanos</Text>
            <ScrollView style={{ flex: 1, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
                {paraderos.map(p => (
                    <View key={p.id} style={styles.paraderoCard}>
                        <View style={[styles.indicator, { backgroundColor: getBubbleColor(p.waitingCount) }]} />
                        <View style={{ flex: 1 }}><Text style={styles.pName}>{p.name}</Text><Text style={styles.pCountList}>{p.waitingCount} esperando</Text></View>
                        <View style={[styles.pBadge, { backgroundColor: getBubbleColor(p.waitingCount) + '15' }]}>
                            <Text style={[styles.pBadgeNum, { color: getBubbleColor(p.waitingCount) }]}>{p.waitingCount}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <Animated.View style={{ transform: [{ scale: panicScale }], paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm }}>
                <TouchableOpacity onPress={handlePanic} activeOpacity={0.8}>
                    <LinearGradient colors={[Colors.danger, '#C92A2A']} style={styles.panicBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                        <Ionicons name="alert-circle" size={24} color={Colors.textWhite} style={{ marginRight: 8 }} />
                        <Text style={styles.panicTxt}>EMERGENCIA</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity
                style={styles.fabScan}
                onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    router.push('/driver/qr-scanner' as any);
                }}
            >
                <Ionicons name="qr-code-outline" size={28} color="#FFF" />
                <Text style={styles.fabScanTxt}>Escanear</Text>
            </TouchableOpacity>


        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    headerTitle: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    statusToggle: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, borderWidth: 1.5 },
    online: { backgroundColor: Colors.successSoft, borderColor: Colors.success },
    offline: { backgroundColor: Colors.dangerSoft, borderColor: Colors.danger },
    statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
    statusText: { color: Colors.textPrimary, fontSize: FontSize.xs, fontWeight: '700' },
    statsBar: { flexDirection: 'row', backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.sm },
    statItem: { flex: 1, alignItems: 'center' },
    driverWatermark: { position: 'absolute', width: 120, height: 120, opacity: 0.05, right: -20, top: -20 },
    statVal: { color: Colors.primary, fontSize: FontSize.lg, fontWeight: '800' },
    statLbl: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
    statDiv: { width: 1, backgroundColor: Colors.border },
    mapCard: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    mapInner: { backgroundColor: '#E8F4EC', borderRadius: BorderRadius.xl, position: 'relative', overflow: 'hidden', borderWidth: 1, borderColor: '#C8E6CE' },
    markerBody: { alignItems: 'center', justifyContent: 'center' },
    markerContent: { flexDirection: 'row', backgroundColor: Colors.surface, paddingHorizontal: 6, paddingVertical: 2, borderRadius: BorderRadius.md, alignItems: 'center', ...Shadow.sm, zIndex: 2 },
    pCountMap: { color: Colors.textPrimary, fontSize: 10, fontWeight: '800' }, // New style for map marker count
    markerBubble: { width: 14, height: 14, borderRadius: 7, marginTop: -4, zIndex: 1, borderWidth: 2, borderColor: '#FFF', ...Shadow.sm },
    driverPinOverlay: { position: 'absolute', top: '50%', left: '50%', marginLeft: -16, marginTop: -32, alignItems: 'center' },
    sectionTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', paddingHorizontal: Spacing.lg, marginBottom: Spacing.xs },
    paraderoCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: Spacing.sm, marginBottom: Spacing.xs, ...Shadow.sm },
    indicator: { width: 4, height: 28, borderRadius: 2, marginRight: Spacing.sm },
    pName: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '600' },
    pCountList: { color: Colors.textMuted, fontSize: FontSize.xs }, // Renamed existing pCount for list
    pBadge: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
    pBadgeNum: { fontSize: FontSize.md, fontWeight: '800' },
    panicBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.danger, paddingVertical: Spacing.sm + 2, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.danger) },
    panicTxt: { color: '#FFF', fontSize: FontSize.md, fontWeight: '800' },
    fabScan: { position: 'absolute', bottom: 30, right: 30, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 30, ...Shadow.colored(Colors.primary) },
    fabScanTxt: { color: '#FFF', fontWeight: '800', fontSize: FontSize.md, marginLeft: 8 },
});
