import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

export default function DriverRatingScreen() {
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [selectedBadges, setSelectedBadges] = useState<string[]>([]);

    const BADGES = [
        { id: 'respetuoso', label: 'Respetuoso', icon: 'hand-left', color: Colors.success },
        { id: 'puntual', label: 'Estaba en el Paradero', icon: 'location', color: Colors.info },
        { id: 'pagoexacto', label: 'Pago Exacto', icon: 'cash', color: Colors.primary },
        { id: 'ordenado', label: 'Ordenado', icon: 'checkmark-done-circle', color: Colors.accent },
    ];

    const toggleBadge = (id: string) => {
        Haptics.selectionAsync();
        setSelectedBadges(p => p.includes(id) ? p.filter(b => b !== id) : [...p, id]);
    };

    if (submitted) return (
        <SafeAreaView style={styles.container}>
            <View style={styles.successContainer}>
                <View style={styles.successIconCircle}>
                    <Ionicons name="ribbon" size={64} color={Colors.warning} />
                </View>
                <Text style={styles.successTitle}>¡Gracias por tu reseña!</Text>
                <Text style={styles.successSub}>Esto ayuda a mantener una comunidad de pasajeros confiable.</Text>
                <TouchableOpacity style={styles.successBtn} onPress={() => router.replace('/driver/home' as any)}>
                    <Ionicons name="home" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                    <Text style={styles.successBtnText}>Volver al Panel</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Calificar Pasajero</Text>
                <View style={{ width: 24 }} />
            </View>
            <View style={styles.content}>
                <View style={styles.avatarCircle}>
                    <Ionicons name="person" size={56} color={Colors.primary} />
                </View>
                <Text style={styles.passengerName}>Pasajero #8492</Text>
                <View style={styles.tripInfo}>
                    <Text style={styles.tripRoute}>Javier Prado → Larco</Text>
                </View>
                <Text style={styles.ratingTitle}>¿Cómo se portó el pasajero?</Text>
                <View style={styles.starsWrapper}>
                    {[1, 2, 3, 4, 5].map(s => (
                        <TouchableOpacity key={s} onPress={() => { setRating(s); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}>
                            <Ionicons name={s <= rating ? "star" : "star-outline"} size={44} color={s <= rating ? Colors.warning : Colors.border} style={{ marginHorizontal: 4 }} />
                        </TouchableOpacity>
                    ))}
                </View>
                <Text style={styles.ratingSubtitle}>
                    {rating === 0 ? 'Toca las estrellas para calificar' : rating <= 2 ? 'Problemático ⚠️' : rating <= 3 ? 'Regular 🤔' : rating <= 4 ? 'Buen pasajero 👍' : '¡Excelente pasajero! 🌟'}
                </Text>
                <Text style={styles.badgeLabel}>Selecciona lo que destacó (opcional)</Text>
                <View style={styles.badgeContainer}>
                    {BADGES.map(b => (
                        <TouchableOpacity key={b.id}
                            style={[styles.badgeItem, selectedBadges.includes(b.id) && { backgroundColor: b.color + '15', borderColor: b.color }]}
                            onPress={() => toggleBadge(b.id)}>
                            <Ionicons name={b.icon as any} size={16} color={selectedBadges.includes(b.id) ? b.color : Colors.textMuted} style={{ marginRight: 6 }} />
                            <Text style={[styles.badgeText, selectedBadges.includes(b.id) && { color: b.color }]}>{b.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <TouchableOpacity style={[styles.submitBtn, rating === 0 && styles.submitDisabled]}
                    onPress={() => { if (rating > 0) { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); setSubmitted(true); } }}>
                    <Text style={styles.submitText}>Enviar Calificación</Text>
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
    avatarCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center', ...Shadow.md },
    passengerName: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800', marginTop: Spacing.md },
    tripInfo: { backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, marginTop: Spacing.xs, marginBottom: Spacing.xl, borderWidth: 1, borderColor: Colors.border },
    tripRoute: { color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '600' },
    ratingTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '600', marginBottom: Spacing.md },
    starsWrapper: { flexDirection: 'row', justifyContent: 'center', marginBottom: Spacing.sm },
    ratingSubtitle: { color: Colors.textSecondary, fontSize: FontSize.md, marginBottom: Spacing.xl },
    badgeLabel: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: '600', marginBottom: Spacing.md, alignSelf: 'flex-start' },
    badgeContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.xl, alignSelf: 'flex-start' },
    badgeItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderWidth: 1.5, borderColor: Colors.border },
    badgeText: { color: Colors.textSecondary, fontSize: FontSize.sm },
    submitBtn: { backgroundColor: Colors.primary, width: '100%', paddingVertical: Spacing.md, borderRadius: BorderRadius.lg, alignItems: 'center', ...Shadow.colored(Colors.primary) },
    submitDisabled: { opacity: 0.4 },
    submitText: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
    successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
    successIconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.warningSoft, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
    successTitle: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800' },
    successSub: { color: Colors.textSecondary, fontSize: FontSize.md, textAlign: 'center', marginTop: Spacing.xs, paddingHorizontal: Spacing.lg, lineHeight: 22 },
    successBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: BorderRadius.lg, marginTop: Spacing.xl },
    successBtnText: { color: Colors.textWhite, fontWeight: '700', fontSize: FontSize.md },
});
