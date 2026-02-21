import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

export default function PassengerRatingScreen() {
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [selectedBadges, setSelectedBadges] = useState<string[]>([]);

    const BADGES = [
        { id: 'puntual', label: 'Puntual', icon: 'time', color: Colors.success },
        { id: 'amable', label: 'Amable', icon: 'happy', color: Colors.info },
        { id: 'limpio', label: 'Vehículo Limpio', icon: 'sparkles', color: Colors.primary },
        { id: 'seguro', label: 'Manejo Seguro', icon: 'shield-checkmark', color: Colors.accent },
        { id: 'musica', label: 'Buena Música', icon: 'musical-notes', color: '#E879F9' },
    ];

    const toggleBadge = (id: string) => {
        Haptics.selectionAsync();
        setSelectedBadges(p => p.includes(id) ? p.filter(b => b !== id) : [...p, id]);
    };

    if (submitted) return (
        <SafeAreaView style={styles.container}>
            <View style={styles.successWrap}>
                <View style={styles.successIconCircle}><Ionicons name="star" size={64} color={Colors.warning} /></View>
                <Text style={styles.successTitle}>¡Gracias por tu opinión!</Text>
                <Text style={styles.successSub}>Tu calificación ayuda a mejorar el servicio.</Text>
                <TouchableOpacity style={styles.successBtn} onPress={() => router.replace('/passenger/home' as any)}>
                    <Ionicons name="home" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                    <Text style={styles.successBtnTxt}>Volver al Inicio</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Califica tu Viaje</Text>
                <View style={{ width: 24 }} />
            </View>
            <View style={styles.content}>
                <View style={styles.driverCircle}><Ionicons name="person" size={56} color={Colors.primary} /></View>
                <Text style={styles.driverName}>Carlos Mendoza</Text>
                <View style={styles.verifiedPill}>
                    <Ionicons name="checkmark-circle" size={16} color={Colors.success} style={{ marginRight: 4 }} />
                    <Text style={styles.verifiedTxt}>Chofer Verificado</Text>
                </View>
                <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map(s => (
                        <TouchableOpacity key={s} onPress={() => { setRating(s); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}>
                            <Ionicons name={s <= rating ? "star" : "star-outline"} size={44} color={s <= rating ? Colors.warning : Colors.border} style={{ marginHorizontal: 4 }} />
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={styles.ratingLabel}>
                    {rating === 0 ? 'Toca para calificar' : rating <= 2 ? 'Mala experiencia 😔' : rating <= 3 ? 'Regular 🤔' : rating <= 4 ? '¡Buen viaje! 😊' : '¡Excelente! 🌟'}
                </Text>
                <Text style={styles.badgeTitle}>Dale un badge (opcional)</Text>
                <View style={styles.badgesWrap}>
                    {BADGES.map(b => (
                        <TouchableOpacity key={b.id}
                            style={[styles.badgeChip, selectedBadges.includes(b.id) && { backgroundColor: b.color + '15', borderColor: b.color }]}
                            onPress={() => toggleBadge(b.id)}>
                            <Ionicons name={b.icon as any} size={16} color={selectedBadges.includes(b.id) ? b.color : Colors.textMuted} style={{ marginRight: 4 }} />
                            <Text style={[styles.badgeTxt, selectedBadges.includes(b.id) && { color: b.color }]}>{b.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <TouchableOpacity style={[styles.submitBtn, rating === 0 && { opacity: 0.4 }]}
                    onPress={() => { if (rating > 0) { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); setSubmitted(true); } }}>
                    <Text style={styles.submitTxt}>Enviar Calificación</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    content: { flex: 1, alignItems: 'center', paddingTop: Spacing.xl, paddingHorizontal: Spacing.lg },
    driverCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center', ...Shadow.md },
    driverName: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800', marginTop: Spacing.md },
    verifiedPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.successSoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, marginTop: Spacing.xs, marginBottom: Spacing.xl },
    verifiedTxt: { color: Colors.success, fontSize: FontSize.sm, fontWeight: '600' },
    starsRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: Spacing.sm },
    ratingLabel: { color: Colors.textSecondary, fontSize: FontSize.md, marginBottom: Spacing.xl },
    badgeTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '600', marginBottom: Spacing.md, alignSelf: 'flex-start' },
    badgesWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.xl, alignSelf: 'flex-start' },
    badgeChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderWidth: 1.5, borderColor: Colors.border },
    badgeTxt: { color: Colors.textSecondary, fontSize: FontSize.sm },
    submitBtn: { backgroundColor: Colors.primary, width: '100%', paddingVertical: Spacing.md + 2, borderRadius: BorderRadius.xl, alignItems: 'center', ...Shadow.colored(Colors.primary) },
    submitTxt: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
    successWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
    successIconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.warningSoft, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
    successTitle: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800' },
    successSub: { color: Colors.textSecondary, fontSize: FontSize.md, textAlign: 'center', marginTop: Spacing.sm },
    successBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: BorderRadius.xl, marginTop: Spacing.xl },
    successBtnTxt: { color: Colors.textWhite, fontWeight: '700', fontSize: FontSize.md },
});
