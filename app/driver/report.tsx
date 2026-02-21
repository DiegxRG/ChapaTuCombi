import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { DRIVER_REPORT_TYPES } from '../../constants/mockData';

export default function DriverReportScreen() {
    const router = useRouter();
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [details, setDetails] = useState('');
    const [submitted, setSubmitted] = useState(false);

    if (submitted) return (
        <SafeAreaView style={styles.container}>
            <View style={styles.successWrap}>
                <View style={styles.successIconCircle}>
                    <Ionicons name="checkmark-circle" size={64} color={Colors.primary} />
                </View>
                <Text style={styles.successTitle}>Reporte Enviado</Text>
                <Text style={styles.successSub}>La central está revisando el incidente.</Text>
                <TouchableOpacity style={styles.successBtn} onPress={() => router.back()}>
                    <Ionicons name="home" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                    <Text style={styles.successBtnTxt}>Volver al Panel</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={Colors.textSecondary} /></TouchableOpacity>
                <Text style={styles.title}>Reportar Incidente</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.section}>Motivo del Reporte</Text>
                <Text style={styles.sectionSub}>Selecciona la opción que mejor describa el problema</Text>
                {DRIVER_REPORT_TYPES.map(type => (
                    <TouchableOpacity key={type.id}
                        style={[styles.typeCard, selectedType === type.id && styles.typeSelected]}
                        onPress={() => { setSelectedType(type.id); Haptics.selectionAsync(); }}>
                        <Ionicons name={type.icon as any} size={24} color={selectedType === type.id ? Colors.danger : Colors.textMuted} />
                        <Text style={[styles.typeLbl, selectedType === type.id && { color: Colors.danger, fontWeight: '700' }]}>{type.label}</Text>
                        {selectedType === type.id && <Ionicons name="checkmark" size={24} color={Colors.danger} />}
                    </TouchableOpacity>
                ))}
                <Text style={styles.section}>Detalles Adicionales</Text>
                <TextInput style={styles.textArea} placeholder="Ej. El pasajero de casaca azul no quiso pagar..." placeholderTextColor={Colors.textMuted}
                    multiline numberOfLines={4} value={details} onChangeText={setDetails} textAlignVertical="top" />
                <View style={styles.warnBox}>
                    <Ionicons name="alert-circle" size={20} color={Colors.warning} style={{ marginRight: 8 }} />
                    <Text style={styles.warnText}>Este reporte afectará la calificación del pasajero si estaba registrado. Las falsas alarmas repetidas penalizarán tu cuenta.</Text>
                </View>
                <TouchableOpacity style={styles.submitBtn} onPress={() => {
                    if (!selectedType) { Alert.alert('Selecciona un motivo'); return; }
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); setSubmitted(true);
                }}>
                    <Ionicons name="paper-plane" size={20} color={Colors.textWhite} style={{ marginRight: 8 }} />
                    <Text style={styles.submitTxt}>Enviar Reporte a Central</Text>
                </TouchableOpacity>
                <View style={{ height: Spacing.xxl }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
    title: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700' },
    content: { paddingHorizontal: Spacing.lg },
    section: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '700', marginTop: Spacing.lg, marginBottom: Spacing.xs },
    sectionSub: { color: Colors.textMuted, fontSize: FontSize.sm, marginBottom: Spacing.md },
    typeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1.5, borderColor: Colors.border, ...Shadow.sm },
    typeSelected: { borderColor: Colors.danger, backgroundColor: Colors.dangerSoft },
    typeLbl: { flex: 1, color: Colors.textPrimary, fontSize: FontSize.md, marginLeft: Spacing.md },
    textArea: { backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, color: Colors.textPrimary, fontSize: FontSize.md, minHeight: 100, borderWidth: 1, borderColor: Colors.border },
    warnBox: { flexDirection: 'row', backgroundColor: Colors.warningSoft, borderRadius: BorderRadius.lg, padding: Spacing.md, marginTop: Spacing.lg, borderWidth: 1, borderColor: Colors.warning + '30' },
    warnText: { flex: 1, color: Colors.warning, fontSize: FontSize.sm, lineHeight: 20 },
    submitBtn: { flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.danger, paddingVertical: Spacing.md + 2, borderRadius: BorderRadius.xl, alignItems: 'center', marginTop: Spacing.lg, ...Shadow.colored(Colors.danger) },
    submitTxt: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
    successWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
    successIconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
    successTitle: { color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '800' },
    successSub: { color: Colors.textSecondary, fontSize: FontSize.md, textAlign: 'center', lineHeight: 22, marginTop: Spacing.sm },
    successBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: BorderRadius.xl, marginTop: Spacing.xl },
    successBtnTxt: { color: Colors.textWhite, fontWeight: '700', fontSize: FontSize.md },
});
