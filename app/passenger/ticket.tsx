import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { COMBIS } from '../../constants/mockData';

function SimpleQR({ data, size = 150 }: { data: string; size?: number }) {
    const cellSize = size / 15;
    const cells: { x: number; y: number }[] = [];
    for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
            const isCorner = (i < 4 && j < 4) || (i < 4 && j > 10) || (i > 10 && j < 4);
            const charCode = data.charCodeAt((i * 15 + j) % data.length) || 42;
            if (isCorner || (charCode % 3 !== 0 && (i + j) % 2 === 0)) cells.push({ x: j * cellSize, y: i * cellSize });
        }
    }
    return (
        <View style={{ backgroundColor: '#FFF', padding: 12, borderRadius: BorderRadius.lg }}>
            <Svg width={size} height={size}>
                {cells.map((c, i) => <Rect key={i} x={c.x} y={c.y} width={cellSize} height={cellSize} fill="#1A1D26" />)}
            </Svg>
        </View>
    );
}

export default function TicketScreen() {
    const router = useRouter();
    const { combiId, fare } = useLocalSearchParams<{ combiId: string; fare: string }>();
    const combi = COMBIS.find(c => c.id === combiId) || COMBIS[0];
    const finalFare = fare ? parseFloat(fare) : combi.fare;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Tu Boleto</Text>
                <View style={{ width: 24 }} />
            </View>
            <View style={styles.ticket}>
                <View style={styles.ticketTop}>
                    <View style={styles.iconCircle}>
                        <Image source={require('../../assets/logo-transparent.png')} style={styles.ticketLogo} resizeMode="contain" />
                    </View>
                    <Text style={styles.brand}>Chapa Tu Combi</Text>
                    <Text style={styles.ticketSub}>Boleto Electrónico</Text>
                </View>
                <View style={styles.dashed}>
                    <View style={styles.circleL} />
                    {Array(20).fill(0).map((_, i) => <View key={i} style={styles.dashDot} />)}
                    <View style={styles.circleR} />
                </View>
                <View style={styles.details}>
                    {[
                        ['Origen', 'Paradero Javier Prado'], ['Destino', 'Paradero Larco'],
                        ['Fecha', dateStr], ['Hora', timeStr],
                        ['Chofer', combi.driverName],
                        ['Placa', combi.plate], ['Empresa', combi.empresa],
                    ].map(([lbl, val], i) => (
                        <View key={i} style={styles.detailRow}>
                            <Text style={styles.detailLbl}>{lbl}</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={styles.detailVal}>{val}</Text>
                                {lbl === 'Chofer' && combi.verified && <Ionicons name="checkmark-circle" size={14} color={Colors.success} style={{ marginLeft: 4 }} />}
                            </View>
                        </View>
                    ))}
                </View>
                <View style={styles.fareSection}>
                    <Text style={styles.fareLbl}>Monto Pagado</Text>
                    <Text style={styles.fareVal}>S/ {finalFare.toFixed(2)}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                        <Ionicons name="phone-portrait" size={14} color="#7B2D8E" style={{ marginRight: 4 }} />
                        <Text style={styles.fareMethod}>Yape</Text>
                    </View>
                </View>
                <View style={styles.qrSection}>
                    <SimpleQR data={`${combi.plate}-${timeStr}-${finalFare}`} />
                    <Text style={styles.qrHint}><Ionicons name="scan" size={12} /> Escanea al abordar la combi</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.doneBtn}
                onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); router.push('/passenger/rating' as any); }}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                <Text style={styles.doneTxt}>Listo — Calificar Chofer</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    ticket: { margin: Spacing.lg, backgroundColor: Colors.surface, borderRadius: BorderRadius.xxl, overflow: 'hidden', ...Shadow.lg },
    ticketTop: { alignItems: 'center', paddingVertical: Spacing.lg, backgroundColor: Colors.primarySoft },
    iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm, ...Shadow.sm },
    ticketLogo: { width: 60, height: 30 },
    brand: { color: Colors.primary, fontSize: FontSize.xl, fontWeight: '900' },
    ticketSub: { color: Colors.textMuted, fontSize: FontSize.sm },
    dashed: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: -1, zIndex: 1 },
    dashDot: { width: 8, height: 2, backgroundColor: Colors.border, marginHorizontal: 2 },
    circleL: { width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.background, position: 'absolute', left: -10 },
    circleR: { width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.background, position: 'absolute', right: -10 },
    details: { padding: Spacing.lg },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.xs, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
    detailLbl: { color: Colors.textMuted, fontSize: FontSize.sm },
    detailVal: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '600', textAlign: 'right', maxWidth: '55%' as any },
    fareSection: { alignItems: 'center', paddingVertical: Spacing.md, backgroundColor: Colors.primarySoft },
    fareLbl: { color: Colors.textSecondary, fontSize: FontSize.sm },
    fareVal: { color: Colors.primary, fontSize: FontSize.xxxl, fontWeight: '900' },
    fareMethod: { color: Colors.textMuted, fontSize: FontSize.sm },
    qrSection: { alignItems: 'center', paddingVertical: Spacing.lg },
    qrHint: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: Spacing.sm },
    doneBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.success, marginHorizontal: Spacing.lg, paddingVertical: Spacing.md + 2, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.success) },
    doneTxt: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
});
