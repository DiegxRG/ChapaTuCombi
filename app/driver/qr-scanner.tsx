import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Animated } from 'react-native';
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';

export default function QRScanner() {
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const scaleAnim = new Animated.Value(0);

    useEffect(() => {
        if (!permission) {
            requestPermission();
        }
    }, [permission]);

    const handleBarcodeScanned = ({ type, data }: { type: string; data: string }) => {
        if (!scanned) {
            setScanned(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 5,
                useNativeDriver: true
            }).start();

            setTimeout(() => {
                Alert.alert(
                    'Pasaje Validado ✅',
                    `Boleto escaneado con éxito.\nCódigo: ${data.substring(0, 8)}...`,
                    [{ text: 'Siguiente Pasajero', onPress: () => { setScanned(false); scaleAnim.setValue(0); } }]
                );
            }, 500);
        }
    };

    if (!permission) {
        return <View style={styles.center}><Text>Solicitando permiso de cámara...</Text></View>;
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.center}>
                <Ionicons name="camera-outline" size={64} color={Colors.textMuted} style={{ marginBottom: Spacing.md }} />
                <Text style={styles.title}>Cámara Desactivada</Text>
                <Text style={styles.desc}>Necesitamos acceso a la cámara para escanear los boletos de los pasajeros.</Text>
                <TouchableOpacity style={styles.btn} onPress={requestPermission}>
                    <Text style={styles.btnTxt}>Otorgar Permiso</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={() => router.back()}>
                    <Text style={[styles.btnTxt, { color: Colors.textSecondary }]}>Cancelar</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="close" size={28} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Escanear Boleto</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.cameraContainer}>
                <CameraView
                    style={StyleSheet.absoluteFillObject}
                    facing="back"
                    onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                    barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                />

                {/* Overlay with cutout */}
                <View style={styles.overlay}>
                    <View style={styles.unfocusedContainer} />
                    <View style={styles.middleContainer}>
                        <View style={styles.unfocusedContainer} />
                        <View style={styles.focusedContainer}>
                            <View style={styles.scanFrame}>
                                <View style={[styles.frameCorner, styles.tl]} />
                                <View style={[styles.frameCorner, styles.tr]} />
                                <View style={[styles.frameCorner, styles.bl]} />
                                <View style={[styles.frameCorner, styles.br]} />

                                {scanned && (
                                    <Animated.View style={[styles.successOverlay, { transform: [{ scale: scaleAnim }] }]}>
                                        <Ionicons name="checkmark-circle" size={80} color={Colors.success} />
                                    </Animated.View>
                                )}
                            </View>
                        </View>
                        <View style={styles.unfocusedContainer} />
                    </View>
                    <View style={styles.unfocusedContainer}>
                        <Text style={styles.instruction}>Enfoque el código QR en el centro del recuadro para validar el pasaje</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const opacity = 'rgba(0, 0, 0, 0.7)';
const styles = StyleSheet.create({
    center: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
    title: { fontSize: FontSize.lg, fontWeight: '800', color: Colors.textPrimary, marginBottom: Spacing.sm },
    desc: { fontSize: FontSize.md, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xl },
    btn: { backgroundColor: Colors.primary, paddingVertical: 14, paddingHorizontal: Spacing.xl, borderRadius: BorderRadius.md, marginBottom: Spacing.sm, width: '100%', alignItems: 'center' },
    btnGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.border },
    btnTxt: { color: '#FFF', fontSize: FontSize.md, fontWeight: '700' },

    container: { flex: 1, backgroundColor: '#000' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, zIndex: 10 },
    backBtn: { padding: Spacing.xs },
    headerTitle: { color: '#FFF', fontSize: FontSize.lg, fontWeight: '700' },

    cameraContainer: { flex: 1, position: 'relative' },
    overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
    unfocusedContainer: { flex: 1, backgroundColor: opacity, justifyContent: 'center', alignItems: 'center' },
    middleContainer: { flexDirection: 'row', height: 280 },
    focusedContainer: { width: 280, height: 280 },
    scanFrame: { flex: 1, position: 'relative', justifyContent: 'center', alignItems: 'center' },
    frameCorner: { position: 'absolute', width: 40, height: 40, borderColor: Colors.primary, borderWidth: 4 },
    tl: { top: 0, left: 0, borderBottomWidth: 0, borderRightWidth: 0, borderTopLeftRadius: 16 },
    tr: { top: 0, right: 0, borderBottomWidth: 0, borderLeftWidth: 0, borderTopRightRadius: 16 },
    bl: { bottom: 0, left: 0, borderTopWidth: 0, borderRightWidth: 0, borderBottomLeftRadius: 16 },
    br: { bottom: 0, right: 0, borderTopWidth: 0, borderLeftWidth: 0, borderBottomRightRadius: 16 },
    instruction: { color: '#FFF', fontSize: FontSize.sm, fontWeight: '600', textAlign: 'center', paddingHorizontal: Spacing.xl, marginTop: Spacing.lg },
    successOverlay: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', ...Shadow.colored(Colors.success) }
});
