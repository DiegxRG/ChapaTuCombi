import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect, Line } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { DRIVER_EARNINGS } from '../../constants/mockData';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - Spacing.lg * 2 - 32;
const CHART_HEIGHT = 140;

// Custom Animated Counter Hook
const useAnimatedNumber = (endValue: number, duration: number = 1500) => {
    const [value, setValue] = React.useState(0);

    React.useEffect(() => {
        let startTime: number | null = null;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Ease out quart easing formula for organic slowdown
            const easeOut = 1 - Math.pow(1 - progress, 4);
            setValue(endValue * easeOut);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [endValue]);

    return value;
};

export default function EarningsScreen() {
    const router = useRouter();
    const totalToday = DRIVER_EARNINGS.reduce((s, e) => s + e.amount, 0);
    const animatedTotal = useAnimatedNumber(totalToday);
    const maxAmount = Math.max(...DRIVER_EARNINGS.map(e => e.amount));
    const barWidth = CHART_WIDTH / DRIVER_EARNINGS.length - 4;
    const weeklyData = [
        { day: 'Lun', amount: 210 }, { day: 'Mar', amount: 185 }, { day: 'Mié', amount: 240 },
        { day: 'Jue', amount: 195 }, { day: 'Vie', amount: 280 }, { day: 'Sáb', amount: 320 }, { day: 'Dom', amount: 156 },
    ];
    const weeklyMax = Math.max(...weeklyData.map(d => d.amount));
    const weeklyTotal = weeklyData.reduce((s, d) => s + d.amount, 0);
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Mis Ganancias</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.cardContainer}>
                    <LinearGradient colors={[Colors.primary, Colors.primaryDark]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.bigCard}>
                        <Image source={require('../../assets/logo-transparent.png')} style={styles.watermark} resizeMode="contain" />
                        <Text style={styles.bigLbl}>Ganancias de Hoy</Text>
                        <Text style={styles.bigVal}>S/ {animatedTotal.toFixed(2)}</Text>
                        <View style={styles.compRow}>
                            <View style={styles.upPill}>
                                <Ionicons name="arrow-up" size={14} color={Colors.success} />
                                <Text style={styles.compUp}>22%</Text>
                            </View>
                            <Text style={styles.compTxt}> vs. promedio de flota</Text>
                        </View>
                    </LinearGradient>
                </View>
                <View style={styles.chartCard}>
                    <Text style={styles.chartTitle}>Ganancias por Hora</Text>
                    <View style={{ alignItems: 'center' }}>
                        <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
                            {[0, 0.25, 0.5, 0.75, 1].map((r, i) => <Line key={i} x1={0} y1={CHART_HEIGHT * (1 - r)} x2={CHART_WIDTH} y2={CHART_HEIGHT * (1 - r)} stroke={Colors.border} strokeWidth={1} strokeDasharray="4,4" />)}
                            {DRIVER_EARNINGS.map((e, i) => { const h = (e.amount / maxAmount) * (CHART_HEIGHT - 20); return <Rect key={i} x={i * (barWidth + 4) + 2} y={CHART_HEIGHT - h} width={barWidth} height={h} rx={4} fill={e.amount === maxAmount ? Colors.primary : Colors.primary + '50'} />; })}
                        </Svg>
                    </View>
                </View>
                <View style={styles.chartCard}>
                    <Text style={styles.chartTitle}>Esta Semana — S/ {weeklyTotal}</Text>
                    <View style={styles.weekRow}>
                        {weeklyData.map((d, i) => {
                            const isToday = i === weeklyData.length - 1; return (
                                <View key={i} style={{ alignItems: 'center', flex: 1 }}>
                                    <Text style={{ color: isToday ? Colors.primary : Colors.textMuted, fontSize: 10 }}>{d.amount}</Text>
                                    <View style={styles.weekTrack}><View style={[styles.weekFill, { height: (d.amount / weeklyMax) * 80, backgroundColor: isToday ? Colors.primary : Colors.primary + '30' }]} /></View>
                                    <Text style={{ color: isToday ? Colors.primary : Colors.textMuted, fontSize: FontSize.xs, fontWeight: isToday ? '700' : '400' }}>{d.day}</Text>
                                </View>
                            );
                        })}
                    </View>
                </View>
                <View style={styles.statsGrid}>
                    {[
                        ['flag', Colors.info, '24', 'Paradas hoy'],
                        ['people', Colors.success, '87', 'Pasajeros'],
                        ['water', '#EAB308', 'S/ 35', 'Combustible'],
                        ['trending-up', Colors.primary, '+22%', 'vs. Flota']
                    ].map(([icon, color, val, lbl], i) => (
                        <View key={i} style={styles.statCard}>
                            <View style={[styles.iconWrap, { backgroundColor: (color as string) + '15' }]}>
                                <Ionicons name={icon as any} size={24} color={color as string} />
                            </View>
                            <Text style={styles.scVal}>{val as string}</Text>
                            <Text style={styles.scLbl}>{lbl as string}</Text>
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
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    cardContainer: { margin: Spacing.lg, borderRadius: BorderRadius.xxl, ...Shadow.colored(Colors.primary), elevation: 8 },
    bigCard: { borderRadius: BorderRadius.xxl, padding: Spacing.xl, alignItems: 'center', overflow: 'hidden', position: 'relative' },
    watermark: { position: 'absolute', width: 200, height: 200, opacity: 0.1, right: -40, top: -40, transform: [{ rotate: '-15deg' }] },
    bigLbl: { color: Colors.textWhite, fontSize: FontSize.md, opacity: 0.9 },
    bigVal: { color: Colors.textWhite, fontSize: 48, fontWeight: '900', marginVertical: Spacing.sm, textShadowColor: 'rgba(0,0,0,0.1)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
    compRow: { flexDirection: 'row', alignItems: 'center', marginTop: Spacing.xs },
    upPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 12 },
    compUp: { color: Colors.success, fontWeight: '800', fontSize: FontSize.xs, marginLeft: 2 },
    compTxt: { color: Colors.textWhite, fontSize: FontSize.sm, opacity: 0.9, fontWeight: '500' },
    chartCard: { marginHorizontal: Spacing.lg, marginBottom: Spacing.md, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, ...Shadow.sm },
    chartTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', marginBottom: Spacing.md },
    weekRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' },
    weekTrack: { width: 18, height: 80, backgroundColor: Colors.borderLight, borderRadius: 9, overflow: 'hidden', justifyContent: 'flex-end', marginVertical: 4 },
    weekFill: { width: '100%', borderRadius: 9 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.lg, gap: Spacing.sm },
    statCard: { width: (width - Spacing.lg * 2 - Spacing.sm) / 2 - 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, alignItems: 'center', ...Shadow.sm },
    iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
    scVal: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '800' },
    scLbl: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
});
