import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

const PAYMENT_METHODS = [
    { id: 'yape', label: 'Yape', image: require('../../assets/yape.png'), color: '#7B2D8E' },
    { id: 'plin', label: 'Plin', image: require('../../assets/plin.png'), color: '#00B4D8' },
    { id: 'card', label: 'Tarjeta', icon: 'card', color: Colors.info },
    { id: 'cash', label: 'Efectivo', icon: 'cash', color: Colors.success },
];

export default function WalletScreen() {
    const router = useRouter();
    const [balance, setBalance] = useState(25.50);
    const [selectedMethod, setSelectedMethod] = useState('yape');

    const handleRecharge = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setBalance(prev => prev + 10);
        Alert.alert('✅ Recarga exitosa', 'Se añadieron S/ 10.00 a tu billetera');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Mi Billetera</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.cardContainer}>
                    <LinearGradient colors={[Colors.primary, Colors.primaryDark]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.balanceCard}>
                        <Image source={require('../../assets/logo-transparent.png')} style={styles.watermark} resizeMode="contain" />
                        <View style={styles.cardHeader}>
                            <Text style={styles.balLabel}>Saldo disponible</Text>
                            <Ionicons name="card" size={24} color={Colors.textWhite} opacity={0.8} />
                        </View>
                        <Text style={styles.balAmount}>S/ {balance.toFixed(2)}</Text>
                        <TouchableOpacity style={styles.rechargeBtn} onPress={handleRecharge} activeOpacity={0.8}>
                            <Ionicons name="add" size={20} color={Colors.primary} />
                            <Text style={styles.rechargeTxt}>Recargar rápida S/ 10</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>
                <Text style={styles.section}>Métodos de Pago</Text>
                <View style={styles.methodsRow}>
                    {PAYMENT_METHODS.map(m => (
                        <TouchableOpacity key={m.id}
                            style={[styles.methodCard, selectedMethod === m.id && { borderColor: m.color, borderWidth: 2, backgroundColor: m.color + '05' }]}
                            onPress={() => { setSelectedMethod(m.id); Haptics.selectionAsync(); }}>
                            {m.image ? (
                                <Image source={m.image} style={{ width: 32, height: 32, marginBottom: Spacing.xs }} resizeMode="contain" />
                            ) : (
                                <Ionicons name={m.icon as any} size={30} color={m.color} style={{ marginBottom: Spacing.xs }} />
                            )}
                            <Text style={[styles.methodLabel, selectedMethod === m.id && { color: m.color }]}>{m.label}</Text>
                            {selectedMethod === m.id && <View style={[styles.methodDot, { backgroundColor: m.color }]} />}
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={styles.section}>Movimientos Recientes</Text>
                {[
                    { type: 'Pasaje', amount: -1.50, date: 'Hoy, 09:15', route: 'Javier Prado → Larco' },
                    { type: 'Recarga', amount: 10.00, date: 'Hoy, 08:00', route: 'Yape' },
                    { type: 'Pasaje', amount: -2.00, date: 'Ayer, 18:30', route: 'Angamos → San Isidro' },
                    { type: 'Pasaje', amount: -1.80, date: 'Ayer, 08:00', route: 'San Martín → Benavides' },
                    { type: 'Recarga', amount: 20.00, date: '18 Feb, 10:00', route: 'Plin' },
                ].map((tx, i) => (
                    <View key={i} style={styles.txRow}>
                        <View style={[styles.txIconWrap, { backgroundColor: tx.amount > 0 ? Colors.successSoft : Colors.dangerSoft }]}>
                            <Ionicons name={tx.amount > 0 ? "arrow-down" : "arrow-up"} size={20} color={tx.amount > 0 ? Colors.success : Colors.danger} />
                        </View>
                        <View style={styles.txInfo}>
                            <Text style={styles.txType}>{tx.type}</Text>
                            <Text style={styles.txRoute}>{tx.route}</Text>
                            <Text style={styles.txDate}>{tx.date}</Text>
                        </View>
                        <Text style={[styles.txAmount, { color: tx.amount > 0 ? Colors.success : Colors.textPrimary }]}>
                            {tx.amount > 0 ? '+' : ''}S/ {Math.abs(tx.amount).toFixed(2)}
                        </Text>
                    </View>
                ))}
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
    balanceCard: {
        borderRadius: BorderRadius.xxl, padding: Spacing.xl, overflow: 'hidden', position: 'relative'
    },
    watermark: { position: 'absolute', width: 200, height: 200, opacity: 0.08, right: -40, top: -40, transform: [{ rotate: '-15deg' }] },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
    balLabel: { color: Colors.textWhite, fontSize: FontSize.md, opacity: 0.9 },
    balAmount: { color: Colors.textWhite, fontSize: 48, fontWeight: '900', marginBottom: Spacing.lg, textShadowColor: 'rgba(0,0,0,0.1)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
    rechargeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surface, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.sm + 4, borderRadius: BorderRadius.full },
    rechargeTxt: { color: Colors.primary, fontWeight: '800', fontSize: FontSize.md, marginLeft: 4 },
    section: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '800', paddingHorizontal: Spacing.lg, marginTop: Spacing.sm, marginBottom: Spacing.sm },
    methodsRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.md },
    methodCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, paddingVertical: Spacing.md, alignItems: 'center', borderWidth: 1.5, borderColor: Colors.border, ...Shadow.sm },
    methodLabel: { color: Colors.textPrimary, fontSize: FontSize.xs, fontWeight: '700' },
    methodDot: { width: 8, height: 8, borderRadius: 4, marginTop: Spacing.xs },
    txRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, marginHorizontal: Spacing.lg, marginBottom: Spacing.sm, borderRadius: BorderRadius.lg, padding: Spacing.md, ...Shadow.sm },
    txIconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
    txInfo: { flex: 1 },
    txType: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '600' },
    txRoute: { color: Colors.textSecondary, fontSize: FontSize.sm },
    txDate: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
    txAmount: { fontSize: FontSize.md, fontWeight: '700' },
});
