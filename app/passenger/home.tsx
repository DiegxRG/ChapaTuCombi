import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../../constants/theme';
import { COMBIS, PARADEROS } from '../../constants/mockData';

const { width } = Dimensions.get('window');

export default function PassengerHome() {
    const router = useRouter();
    const [destination, setDestination] = useState('');
    const [showResults, setShowResults] = useState(false);
    const [isRushHour, setIsRushHour] = useState(false);
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => { const h = new Date().getHours(); setIsRushHour((h >= 7 && h <= 9) || (h >= 17 && h <= 20)); }, []);
    useEffect(() => { Animated.loop(Animated.sequence([Animated.timing(pulseAnim, { toValue: 1.15, duration: 900, useNativeDriver: true }), Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true })])).start(); }, []);

    const handleSearch = () => {
        if (destination.trim()) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setShowResults(true); Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
        }
    };

    const handleSelectCombi = (combiId: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push({ pathname: '/passenger/tracking', params: { combiId } });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>¡Hola, pasajero! <Ionicons name="hand-right" size={16} color={Colors.textSecondary} /></Text>
                    <Text style={styles.question}>¿A dónde vas?</Text>
                </View>
                <View style={styles.livePill}>
                    <Animated.View style={[styles.liveDot, { transform: [{ scale: pulseAnim }] }]} />
                    <Text style={styles.liveText}>EN VIVO</Text>
                </View>
            </View>

            <View style={styles.searchSection}>
                <View style={styles.searchBar}>
                    <Ionicons name="location" size={20} color={Colors.textMuted} style={{ marginRight: Spacing.sm }} />
                    <TextInput style={styles.searchInput} placeholder="Escribe tu destino..." placeholderTextColor={Colors.textMuted} value={destination} onChangeText={setDestination} onSubmitEditing={handleSearch} />
                    <TouchableOpacity style={styles.searchBtn} onPress={handleSearch} activeOpacity={0.8}>
                        <Text style={styles.searchBtnText}>Buscar</Text>
                    </TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickRow}>
                    {PARADEROS.slice(0, 5).map((p) => (
                        <TouchableOpacity key={p.id} style={styles.quickChip} onPress={() => { setDestination(p.name); setShowResults(true); Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start(); }}>
                            <Text style={styles.quickChipText}>{p.name.replace('Paradero ', '')}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.mapCard}>
                <View style={styles.mapInner}>
                    <MapView
                        style={StyleSheet.absoluteFillObject}
                        provider={PROVIDER_DEFAULT}
                        initialRegion={{
                            latitude: -12.100,
                            longitude: -77.030,
                            latitudeDelta: 0.05,
                            longitudeDelta: 0.05,
                        }}
                    >
                        {PARADEROS.map(p => (
                            <Marker key={p.id} coordinate={{ latitude: p.lat, longitude: p.lng }}>
                                <View style={styles.mapMarker}>
                                    <Ionicons name="bus" size={12} color="#FFF" />
                                </View>
                            </Marker>
                        ))}
                    </MapView>
                    <View style={styles.userPinOverlay}>
                        <Ionicons name="location" size={32} color={Colors.primary} />
                    </View>
                    {isRushHour && <View style={styles.rushBadge}><Ionicons name="flash" size={12} color={Colors.danger} /><Text style={styles.rushText}>Hora Punta</Text></View>}
                </View>
            </View>

            {showResults ? (
                <Animated.View style={[styles.resultsSection, { opacity: fadeAnim }]}>
                    <Text style={styles.resultsTitle}>Combis disponibles {isRushHour && <Ionicons name="flash" size={20} color={Colors.danger} />}</Text>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {COMBIS.map((combi) => (
                            <TouchableOpacity key={combi.id} style={styles.combiCard} onPress={() => handleSelectCombi(combi.id)} activeOpacity={0.7}>
                                <View style={styles.combiCardLeft}>
                                    <View style={[styles.routeTag, { backgroundColor: combi.routeColor }]}><Text style={styles.routeTagText}>{combi.routeName.split(' - ')[0]}</Text></View>
                                    <Text style={styles.combiDriver}>
                                        <Ionicons name="person-circle" size={16} color={Colors.textSecondary} /> {combi.driverName} {combi.verified && <Ionicons name="checkmark-circle" size={14} color={Colors.success} />}
                                    </Text>
                                    <Text style={styles.combiMeta}>{combi.plate} • <Ionicons name="star" size={12} color={Colors.warning} /> {combi.rating} • <Ionicons name="people" size={12} color={Colors.textSecondary} /> {combi.currentPassengers}/{combi.capacity}</Text>
                                </View>
                                <View style={styles.combiCardRight}>
                                    <Text style={styles.combiEtaBig}>{combi.eta}</Text>
                                    <Text style={styles.combiEtaLabel}>min</Text>
                                    <Text style={[styles.combiFare, isRushHour && { color: Colors.danger }]}>S/ {(isRushHour ? combi.fare * 1.3 : combi.fare).toFixed(2)}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                        <View style={{ height: Spacing.xxl }} />
                    </ScrollView>
                </Animated.View>
            ) : (
                <View style={styles.hintSection}>
                    <Ionicons name="search" size={64} color={Colors.border} style={{ marginBottom: Spacing.md }} />
                    <Text style={styles.hintText}>Ingresa un destino para ver las combis disponibles</Text>
                </View>
            )}


        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm, paddingBottom: Spacing.xs },
    greeting: { color: Colors.textSecondary, fontSize: FontSize.lg, fontWeight: '600' },
    question: { color: Colors.textPrimary, fontSize: 32, fontWeight: '900', marginTop: 4 },
    livePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.successSoft, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full },
    liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.success, marginRight: 4 },
    liveText: { color: Colors.success, fontSize: FontSize.xs, fontWeight: '700' },
    searchSection: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: Colors.border, paddingLeft: Spacing.md, ...Shadow.sm },
    searchInput: { flex: 1, color: Colors.textPrimary, fontSize: FontSize.md, paddingVertical: 14 },
    searchBtn: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.lg, paddingVertical: 14, borderTopRightRadius: BorderRadius.xl, borderBottomRightRadius: BorderRadius.xl },
    searchBtnText: { color: Colors.textWhite, fontWeight: '700', fontSize: FontSize.md },
    quickRow: { marginTop: Spacing.sm },
    quickChip: { backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, marginRight: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
    quickChipText: { color: Colors.textSecondary, fontSize: FontSize.sm },
    mapCard: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
    mapInner: { height: 170, backgroundColor: '#E8F4EC', borderRadius: BorderRadius.xl, overflow: 'hidden', position: 'relative', borderWidth: 1, borderColor: '#C8E6CE' },
    mapMarker: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF', ...Shadow.sm },
    userPinOverlay: { position: 'absolute', top: '50%', left: '50%', marginLeft: -16, marginTop: -32, alignItems: 'center' },
    rushBadge: { flexDirection: 'row', alignItems: 'center', position: 'absolute', top: 10, left: 10, backgroundColor: Colors.dangerSoft, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.danger + '40' },
    rushText: { color: Colors.danger, fontSize: FontSize.xs, fontWeight: '700', marginLeft: 4 },
    resultsSection: { flex: 1, paddingHorizontal: Spacing.lg },
    resultsTitle: { color: Colors.textPrimary, fontSize: FontSize.lg, fontWeight: '700', marginBottom: Spacing.sm },
    combiCard: { flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: BorderRadius.xl, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
    combiCardLeft: { flex: 1 },
    routeTag: { alignSelf: 'flex-start', paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: BorderRadius.sm, marginBottom: Spacing.xs },
    routeTagText: { color: '#FFF', fontSize: FontSize.xs, fontWeight: '700' },
    combiDriver: { color: Colors.textPrimary, fontSize: FontSize.md, fontWeight: '600', marginBottom: 2 },
    combiMeta: { color: Colors.textMuted, fontSize: FontSize.sm },
    combiCardRight: { alignItems: 'center', justifyContent: 'center', paddingLeft: Spacing.md },
    combiEtaBig: { color: Colors.primary, fontSize: FontSize.xxxl, fontWeight: '900', lineHeight: 36 },
    combiEtaLabel: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: -2 },
    combiFare: { color: Colors.success, fontSize: FontSize.md, fontWeight: '700', marginTop: Spacing.xs },
    hintSection: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
    hintText: { color: Colors.textMuted, fontSize: FontSize.md, textAlign: 'center' },
});
