import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { COMBIS } from '../../constants/mockData';

const { width } = Dimensions.get('window');

export default function TrackingScreen() {
    const router = useRouter();
    const { combiId } = useLocalSearchParams<{ combiId: string }>();
    const combi = COMBIS.find(c => c.id === combiId) || COMBIS[0];

    const [eta, setEta] = useState(combi.eta);
    const [progress, setProgress] = useState(0);
    const [notification, setNotification] = useState('');
    const [notifIcon, setNotifIcon] = useState('bus');
    const combiPosition = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const notifOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => { Animated.loop(Animated.timing(combiPosition, { toValue: 1, duration: 8000, useNativeDriver: true })).start(); }, []);
    useEffect(() => { Animated.loop(Animated.sequence([Animated.timing(pulseAnim, { toValue: 1.3, duration: 600, useNativeDriver: true }), Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true })])).start(); }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setEta(prev => {
                if (prev <= 0) return 0;
                const newEta = +(prev - 0.1).toFixed(1);
                setProgress(1 - (newEta / combi.eta));
                return newEta;
            });
        }, 600);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const msgs = [
            { t: 'Tu combi está en camino...', i: 'bus' },
            { t: 'Pasando por Av. Arequipa', i: 'location' },
            { t: 'Tráfico ligero en la ruta', i: 'warning' },
            { t: 'A 2 cuadras de tu paradero', i: 'navigate' },
            { t: '¡Tu combi está llegando!', i: 'checkmark-circle' },
        ];
        let idx = 0;
        const interval = setInterval(() => {
            const msg = msgs[idx % msgs.length];
            setNotification(msg.t);
            setNotifIcon(msg.i);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            Animated.sequence([
                Animated.timing(notifOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
                Animated.delay(2500),
                Animated.timing(notifOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
            ]).start();
            idx++;
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const translateX = combiPosition.interpolate({ inputRange: [0, 1], outputRange: [-20, width - 80] });

    const handlePay = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.push({ pathname: '/passenger/ticket', params: { combiId: combi.id, fare: combi.fare.toString() } });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textSecondary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Seguimiento en Vivo</Text>
                <View style={styles.livePill}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>LIVE</Text>
                </View>
            </View>

            <Animated.View style={[styles.notifBar, { opacity: notifOpacity }]}>
                <Ionicons name={notifIcon as any} size={16} color={Colors.info} style={{ marginRight: Spacing.xs }} />
                <Text style={styles.notifText}>{notification}</Text>
            </Animated.View>

            <View style={styles.mapCard}>
                <View style={styles.mapInner}>
                    {[0, 1, 2].map(i => <View key={`h${i}`} style={[styles.gridH, { top: 30 + i * 50 }]} />)}
                    <View style={styles.routeTrack}><View style={[styles.routeProgress, { width: `${progress * 100}%` as any }]} /></View>

                    <Animated.View style={[styles.destPin, { transform: [{ scale: pulseAnim }] }]}>
                        <Ionicons name="location" size={32} color={Colors.primary} />
                    </Animated.View>

                    <Animated.View style={[styles.combiFloat, { transform: [{ translateX }] }]}>
                        <View style={{ backgroundColor: combi.routeColor, padding: 6, borderRadius: 16, ...Shadow.sm }}>
                            <Ionicons name="bus" size={24} color="#FFF" />
                        </View>
                        <View style={styles.plateBadge}><Text style={styles.plateText}>{combi.plate}</Text></View>
                    </Animated.View>

                    <View style={styles.flagPin}><Ionicons name="flag" size={24} color={Colors.textSecondary} /></View>
                </View>
            </View>

            <View style={styles.etaCard}>
                <View style={styles.etaMain}>
                    <Text style={styles.etaNumber}>{Math.ceil(eta)}</Text>
                    <Text style={styles.etaUnit}> min</Text>
                </View>
                <Text style={styles.etaSub}>para que llegue tu combi</Text>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${Math.min(progress * 100, 100)}%` as any }]} />
                </View>
            </View>

            <View style={styles.driverCard}>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.surfaceLight, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
                    <Ionicons name="person" size={24} color={Colors.textSecondary} />
                </View>
                <View style={styles.driverInfo}>
                    <Text style={styles.driverName}>
                        {combi.driverName} {combi.verified && <Ionicons name="checkmark-circle" size={14} color={Colors.success} />}
                    </Text>
                    <Text style={styles.driverMeta}>{combi.plate} • <Ionicons name="star" size={12} color={Colors.warning} /> {combi.rating} • {combi.routeName.split(' - ')[0]}</Text>
                    <Text style={styles.driverCap}><Ionicons name="people" size={12} color={Colors.textSecondary} /> {combi.currentPassengers}/{combi.capacity} pasajeros</Text>
                </View>
                <View style={styles.fareBox}>
                    <Text style={styles.fareLabel}>Pasaje</Text>
                    <Text style={styles.fareAmount}>S/ {combi.fare.toFixed(2)}</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.payBtn} onPress={handlePay} activeOpacity={0.85}>
                <Ionicons name="card" size={20} color={Colors.textWhite} style={{ marginRight: Spacing.sm }} />
                <Text style={styles.payText}>Pagar y Obtener Boleto</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    backBtn: { paddingVertical: Spacing.xs },
    headerTitle: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    livePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.dangerSoft, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.full },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.danger, marginRight: 4 },
    liveText: { color: Colors.danger, fontSize: FontSize.xs, fontWeight: '700' },
    notifBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: Spacing.lg, backgroundColor: Colors.infoSoft, borderWidth: 1, borderColor: Colors.info + '30', borderRadius: BorderRadius.lg, padding: Spacing.sm, marginBottom: Spacing.sm },
    notifText: { color: Colors.info, fontSize: FontSize.sm },
    mapCard: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
    mapInner: { height: 180, backgroundColor: '#E8F4EC', borderRadius: BorderRadius.xl, overflow: 'hidden', position: 'relative', borderWidth: 1, borderColor: '#C8E6CE' },
    gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#D0E8D6' },
    routeTrack: { position: 'absolute', left: 30, right: 30, top: '50%', height: 4, backgroundColor: Colors.border, borderRadius: 2 },
    routeProgress: { height: 4, backgroundColor: Colors.primary, borderRadius: 2 },
    destPin: { position: 'absolute', right: 28, top: '38%' },
    combiFloat: { position: 'absolute', top: '34%', left: 0, alignItems: 'center' },
    plateBadge: { backgroundColor: Colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: -4 },
    plateText: { color: Colors.textWhite, fontSize: 8, fontWeight: '700' },
    flagPin: { position: 'absolute', left: 28, top: '42%' },
    etaCard: { backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, borderRadius: BorderRadius.xl, padding: Spacing.lg, alignItems: 'center', marginBottom: Spacing.md, ...Shadow.md },
    etaMain: { flexDirection: 'row', alignItems: 'baseline' },
    etaNumber: { fontSize: 52, fontWeight: '900', color: Colors.primary },
    etaUnit: { fontSize: FontSize.xl, color: Colors.textSecondary },
    etaSub: { color: Colors.textMuted, fontSize: FontSize.sm, marginBottom: Spacing.md },
    progressBar: { width: '100%', height: 6, backgroundColor: Colors.borderLight, borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: 6, backgroundColor: Colors.primary, borderRadius: 3 },
    driverCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.md, ...Shadow.sm },
    driverInfo: { flex: 1 },
    driverName: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700' },
    driverMeta: { color: Colors.textMuted, fontSize: FontSize.sm, marginTop: 2 },
    driverCap: { color: Colors.textSecondary, fontSize: FontSize.sm, marginTop: 2 },
    fareBox: { alignItems: 'center', backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.lg },
    fareLabel: { color: Colors.textMuted, fontSize: FontSize.xs },
    fareAmount: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '900' },
    payBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.primary, marginHorizontal: Spacing.lg, paddingVertical: Spacing.md + 2, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.primary) },
    payText: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
});
