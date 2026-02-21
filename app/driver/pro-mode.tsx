import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { AI_ALERTS } from '../../constants/mockData';

export default function ProModeScreen() {
    const router = useRouter();
    const [alerts, setAlerts] = useState(AI_ALERTS.slice(0, 3));
    const [voiceActive, setVoiceActive] = useState(false);
    const [voiceText, setVoiceText] = useState('');
    const [voiceIdx, setVoiceIdx] = useState(0);
    const glowAnim = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        let idx = 3;
        const i = setInterval(() => {
            const nextAlert = AI_ALERTS[idx];
            if (nextAlert) {
                setAlerts(prev => [nextAlert, ...prev]);
            }
            idx++;
            if (idx >= AI_ALERTS.length) idx = 0;
        }, 5000);
        return () => clearInterval(i);
    }, []);
    useEffect(() => {
        Animated.loop(Animated.sequence([
            Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
            Animated.timing(glowAnim, { toValue: 0.4, duration: 1500, useNativeDriver: true }),
        ])).start();
    }, []);

    useEffect(() => {
        if (!voiceActive) {
            Speech.stop();
            return;
        }
        const msgs = ['Atención Carlos, tu próximo paradero tiene 12 personas esperando.', 'Se ha detectado tráfico pesado a 2 kilómetros. Sugiero tomar el desvío por la Avenida del Aire.', 'Lluvia moderada prevista en 20 minutos. Aumento de demanda inminente.'];
        const msg = msgs[voiceIdx % msgs.length];

        Speech.speak(msg, { language: 'es-ES', rate: 1.0, pitch: 1.05 });

        let charIdx = 0;
        const i = setInterval(() => {
            if (charIdx <= msg.length) {
                setVoiceText(msg.substring(0, charIdx));
                charIdx++;
            } else {
                clearInterval(i);
                setTimeout(() => { setVoiceIdx(p => p + 1); setVoiceText(''); }, 3500);
            }
        }, 50);

        return () => {
            clearInterval(i);
            Speech.stop();
        };
    }, [voiceActive, voiceIdx]);

    const getPriorityColor = (p: string) => p === 'high' ? Colors.danger : p === 'medium' ? Colors.warning : Colors.info;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} style={{ marginRight: Spacing.md }} /></TouchableOpacity>
                <Animated.View style={[styles.proBadge, { opacity: glowAnim }]}>
                    <Ionicons name="hardware-chip" size={14} color={Colors.primary} style={{ marginRight: 4 }} />
                    <Text style={styles.proText}>MODO PRO</Text>
                </Animated.View>
                <Text style={styles.aiLbl}>IA Datero</Text>
            </View>

            <View style={styles.voiceSection}>
                <TouchableOpacity style={[styles.voiceBtn, voiceActive && styles.voiceBtnActive]}
                    onPress={() => { setVoiceActive(!voiceActive); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
                    <Ionicons name={voiceActive ? "volume-high" : "volume-mute"} size={28} color={voiceActive ? Colors.primary : Colors.textMuted} style={{ marginRight: Spacing.sm }} />
                    <Text style={[styles.voiceBtnTxt, voiceActive && { color: Colors.primary }]}>{voiceActive ? 'Asistente Activo' : 'Activar Asistente de Voz'}</Text>
                </TouchableOpacity>
                {voiceActive && voiceText ? (
                    <View style={styles.voiceBubble}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                            <Ionicons name="chatbubbles" size={12} color={Colors.primary} style={{ marginRight: 4 }} />
                            <Text style={styles.voiceLbl}>IA Datero dice:</Text>
                        </View>
                        <Text style={styles.voiceContent}>"{voiceText}"</Text>
                        <View style={styles.waveRow}>{[1, 2, 3, 4, 5, 6, 7].map((_, i) => <Animated.View key={i} style={[styles.wave, { height: 6 + Math.random() * 16, opacity: glowAnim }]} />)}</View>
                    </View>
                ) : null}
            </View>

            <View style={styles.predictRow}>
                {[
                    ['rainy', Colors.info, 'Lluvia en 20\'', '+40% demanda'],
                    ['bus', Colors.warning, '3 unidades', 'detrás a 8 min'],
                    ['podium', Colors.success, '#2 de 12', 'tu ranking']
                ].map(([icon, color, val, lbl], i) => (
                    <View key={i} style={styles.predictCard}>
                        <View style={[styles.iconWrap, { backgroundColor: (color as string) + '20' }]}>
                            <Ionicons name={icon as any} size={24} color={color as string} />
                        </View>
                        <Text style={styles.pVal}>{val as string}</Text>
                        <Text style={styles.pLbl}>{lbl as string}</Text>
                    </View>
                ))}
            </View>

            <Text style={styles.feedTitle}>Alertas en Tiempo Real</Text>
            <ScrollView style={{ flex: 1, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
                {alerts.filter(Boolean).map((a, idx) => (
                    <View key={`${a.id}-${idx}`} style={styles.alertCard}>
                        <View style={[styles.alertPri, { backgroundColor: getPriorityColor(a.priority) }]} />
                        <View style={{ flex: 1, padding: Spacing.md }}>
                            <Text style={styles.alertMsg}>{a.message}</Text>
                            <View style={styles.alertMeta}>
                                <Text style={[styles.alertBadge, { color: getPriorityColor(a.priority) }]}>{a.priority === 'high' ? 'URGENTE' : a.priority === 'medium' ? 'MEDIO' : 'INFO'}</Text>
                                <Text style={styles.alertTime}>Hace {idx * 2 + 1} min</Text>
                            </View>
                        </View>
                    </View>
                ))}
                <View style={{ height: Spacing.xxl }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    proBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, borderWidth: 1.5, borderColor: Colors.primary },
    proText: { color: Colors.primary, fontSize: FontSize.sm, fontWeight: '800' },
    aiLbl: { color: Colors.textMuted, fontSize: FontSize.sm, marginLeft: Spacing.sm },
    voiceSection: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    voiceBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.border, ...Shadow.sm },
    voiceBtnActive: { borderColor: Colors.primary, backgroundColor: Colors.primarySoft },
    voiceBtnTxt: { color: Colors.textMuted, fontSize: FontSize.md, fontWeight: '600' },
    voiceBubble: { backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginTop: Spacing.sm, borderLeftWidth: 3, borderLeftColor: Colors.primary, ...Shadow.sm },
    voiceLbl: { color: Colors.primary, fontSize: FontSize.xs, fontWeight: '700' },
    voiceContent: { color: Colors.textPrimary, fontSize: FontSize.md, fontStyle: 'italic', lineHeight: 22 },
    waveRow: { flexDirection: 'row', gap: 3, marginTop: Spacing.sm, justifyContent: 'center' },
    wave: { width: 4, backgroundColor: Colors.primary, borderRadius: 2 },
    predictRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.md },
    predictCard: { flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.sm, alignItems: 'center', ...Shadow.sm },
    iconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs },
    pVal: { color: Colors.textPrimary, fontSize: FontSize.xs, fontWeight: '700', marginTop: 2, textAlign: 'center' },
    pLbl: { color: Colors.textMuted, fontSize: 9, textAlign: 'center' },
    feedTitle: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    alertCard: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm, overflow: 'hidden', ...Shadow.sm },
    alertPri: { width: 4 },
    alertMsg: { color: Colors.textPrimary, fontSize: FontSize.sm, lineHeight: 20 },
    alertMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.xs },
    alertBadge: { fontSize: FontSize.xs, fontWeight: '700' },
    alertTime: { color: Colors.textMuted, fontSize: FontSize.xs },
});
