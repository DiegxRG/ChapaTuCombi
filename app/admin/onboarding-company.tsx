import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

const { width } = Dimensions.get('window');

const STEPS = ['Datos de Empresa', 'Asignación de Rutas', 'Flota y Placas', 'Conductores'];

export default function AdminOnboardingCompany() {
    const router = useRouter();
    const [step, setStep] = useState(0);

    // Form State
    const [companyName, setCompanyName] = useState('');
    const [ruc, setRuc] = useState('');
    const [routeOrigin, setRouteOrigin] = useState('');
    const [routeDest, setRouteDest] = useState('');
    const [plate, setPlate] = useState('');
    const [driverName, setDriverName] = useState('');

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setStep(s => s + 1);
        } else {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            alert('¡Empresa registrada con éxito en la plataforma!');
            router.back();
        }
    };

    const handleBack = () => {
        if (step > 0) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setStep(s => s - 1);
        } else {
            router.back();
        }
    };

    const renderStepContent = () => {
        switch (step) {
            case 0:
                return (
                    <View style={styles.formSection}>
                        <Text style={styles.label}>Razón Social</Text>
                        <TextInput style={styles.input} placeholder="Ej. ETRASA S.A." placeholderTextColor={Colors.textMuted} value={companyName} onChangeText={setCompanyName} />
                        <Text style={styles.label}>RUC</Text>
                        <TextInput style={styles.input} placeholder="20123456789" keyboardType="numeric" placeholderTextColor={Colors.textMuted} value={ruc} onChangeText={setRuc} />
                        <Text style={styles.label}>Representante Legal</Text>
                        <TextInput style={styles.input} placeholder="Nombre completo" placeholderTextColor={Colors.textMuted} />
                    </View>
                );
            case 1:
                return (
                    <View style={styles.formSection}>
                        <Text style={styles.desc}>Define la ruta principal que operará esta empresa.</Text>
                        <View style={styles.row}>
                            <View style={styles.flex1}>
                                <Text style={styles.label}>Origen</Text>
                                <TextInput style={styles.input} placeholder="Ej. Ate" placeholderTextColor={Colors.textMuted} value={routeOrigin} onChangeText={setRouteOrigin} />
                            </View>
                            <View style={{ width: Spacing.md }} />
                            <View style={styles.flex1}>
                                <Text style={styles.label}>Destino</Text>
                                <TextInput style={styles.input} placeholder="Ej. Callao" placeholderTextColor={Colors.textMuted} value={routeDest} onChangeText={setRouteDest} />
                            </View>
                        </View>
                        <Text style={styles.label}>Color de Ruta (Identificador visual)</Text>
                        <View style={styles.colorPicker}>
                            {['#3B82F6', '#EF4444', '#10B981', '#EAB308', '#8B5CF6'].map(c => (
                                <TouchableOpacity key={c} style={[styles.colorCircle, { backgroundColor: c }]} />
                            ))}
                        </View>
                    </View>
                );
            case 2:
                return (
                    <View style={styles.formSection}>
                        <Text style={styles.label}>Placa del Vehículo</Text>
                        <TextInput style={styles.input} placeholder="A1B-234" autoCapitalize="characters" placeholderTextColor={Colors.textMuted} value={plate} onChangeText={setPlate} />

                        <View style={styles.uploadBox}>
                            <Ionicons name="document-text-outline" size={32} color={Colors.primary} />
                            <Text style={styles.uploadTxt}>Subir Tarjeta de Propiedad (PDF/JPG)</Text>
                        </View>

                        <View style={styles.uploadBox}>
                            <Ionicons name="shield-checkmark-outline" size={32} color={Colors.success} />
                            <Text style={styles.uploadTxt}>Subir SOAT Vigente (PDF/JPG)</Text>
                        </View>
                    </View>
                );
            case 3:
                return (
                    <View style={styles.formSection}>
                        <Text style={styles.label}>Nombre del Chofer Asignado</Text>
                        <TextInput style={styles.input} placeholder="Nombre completo" placeholderTextColor={Colors.textMuted} value={driverName} onChangeText={setDriverName} />

                        <Text style={styles.label}>Número de Licencia (Categoría A-IIa o superior)</Text>
                        <TextInput style={styles.input} placeholder="Q12345678" autoCapitalize="characters" placeholderTextColor={Colors.textMuted} />

                        <View style={styles.uploadBox}>
                            <Ionicons name="camera-outline" size={32} color={Colors.primary} />
                            <Text style={styles.uploadTxt}>Tomar Foto del Chofer para Reconocimiento</Text>
                        </View>
                        <Text style={styles.warningTxt}>* La IA validará la identidad del chofer al iniciar su turno usando esta fotografía.</Text>
                    </View>
                );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Registro de Flota</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.progressContainer}>
                {STEPS.map((s, i) => (
                    <React.Fragment key={i}>
                        <View style={[styles.stepDot, i <= step && styles.stepDotActive]}>
                            {i < step ? <Ionicons name="checkmark" size={14} color="#FFF" /> : <Text style={[styles.stepNum, i <= step && { color: '#FFF' }]}>{i + 1}</Text>}
                        </View>
                        {i < STEPS.length - 1 && <View style={[styles.stepLine, i < step && styles.stepLineActive]} />}
                    </React.Fragment>
                ))}
            </View>
            <Text style={styles.stepTitle}>{STEPS[step]}</Text>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {renderStepContent()}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.btnPrimary} onPress={handleNext}>
                    <Text style={styles.btnPrimaryTxt}>{step === STEPS.length - 1 ? 'Completar Registro' : 'Siguiente'}</Text>
                    <Ionicons name={step === STEPS.length - 1 ? "checkmark-circle" : "arrow-forward"} size={20} color="#FFF" style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
    backBtn: { padding: Spacing.xs },
    title: { fontSize: FontSize.lg, fontWeight: '800', color: Colors.textPrimary },
    progressContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl, marginVertical: Spacing.md },
    stepDot: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
    stepDotActive: { backgroundColor: Colors.primary },
    stepNum: { fontSize: FontSize.sm, fontWeight: '700', color: Colors.textMuted },
    stepLine: { flex: 1, height: 2, backgroundColor: Colors.border, marginHorizontal: 4 },
    stepLineActive: { backgroundColor: Colors.primary },
    stepTitle: { textAlign: 'center', fontSize: FontSize.xl, fontWeight: '800', color: Colors.primary, marginBottom: Spacing.lg },
    content: { flex: 1, paddingHorizontal: Spacing.lg },
    formSection: { backgroundColor: Colors.surface, padding: Spacing.lg, borderRadius: BorderRadius.xl, ...Shadow.sm, marginBottom: Spacing.xxl },
    label: { fontSize: FontSize.sm, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.xs, marginTop: Spacing.md },
    desc: { fontSize: FontSize.sm, color: Colors.textSecondary, marginBottom: Spacing.md },
    input: { backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.md, paddingVertical: 12, fontSize: FontSize.md, color: Colors.textPrimary },
    row: { flexDirection: 'row' },
    flex1: { flex: 1 },
    colorPicker: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.sm },
    colorCircle: { width: 40, height: 40, borderRadius: 20, ...Shadow.sm },
    uploadBox: { borderStyle: 'dashed', borderWidth: 2, borderColor: Colors.primary + '50', borderRadius: BorderRadius.lg, padding: Spacing.lg, alignItems: 'center', marginTop: Spacing.xl, backgroundColor: Colors.primarySoft },
    uploadTxt: { fontSize: FontSize.sm, fontWeight: '600', color: Colors.primary, marginTop: Spacing.sm, textAlign: 'center' },
    warningTxt: { fontSize: FontSize.xs, color: Colors.textSecondary, fontStyle: 'italic', marginTop: Spacing.md, textAlign: 'center' },
    footer: { padding: Spacing.lg, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.borderLight },
    btnPrimary: { flexDirection: 'row', backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: BorderRadius.xl, alignItems: 'center', justifyContent: 'center', ...Shadow.colored(Colors.primary) },
    btnPrimaryTxt: { color: '#FFF', fontSize: FontSize.md, fontWeight: '700' },
});
