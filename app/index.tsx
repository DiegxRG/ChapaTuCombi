import React, { useRef, useState } from 'react';
import {
    View, Text, StyleSheet, Dimensions, FlatList, TouchableOpacity, Animated, Image
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius, Shadow } from '../constants/theme';
import { ONBOARDING_SLIDES } from '../constants/mockData';

const { width } = Dimensions.get('window');

const BreathingHalo = () => {
    const anim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(anim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(anim, {
                    toValue: 0,
                    duration: 1500,
                    useNativeDriver: true,
                })
            ])
        ).start();
    }, [anim]);

    const scale1 = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] });
    const scale2 = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
    const scale3 = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });

    return (
        <View style={styles.haloWrap}>
            <Animated.View style={[styles.haloL3, { transform: [{ scale: scale3 }] }]} />
            <Animated.View style={[styles.haloL2, { transform: [{ scale: scale2 }] }]} />
            <Animated.View style={[styles.haloL1, { transform: [{ scale: scale1 }] }]} />
            <Image source={require('../assets/logo-transparent.png')} style={styles.haloLogo} resizeMode="contain" />
        </View>
    );
};

export default function OnboardingScreen() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef<FlatList>(null);

    const handleNext = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        if (currentIndex < ONBOARDING_SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
            setCurrentIndex(currentIndex + 1);
        } else {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.replace('/role-select');
        }
    };

    const handleSkip = () => { router.replace('/role-select'); };

    const renderSlide = ({ item, index }: { item: typeof ONBOARDING_SLIDES[0], index: number }) => (
        <View style={styles.slide}>
            {index === 0 ? (
                <BreathingHalo />
            ) : (
                <View style={styles.iconContainer}>
                    <Ionicons name={item.icon as any} size={64} color={Colors.primary} />
                </View>
            )}
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.subtitlePill}>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.description}>{item.description}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Saltar</Text>
            </TouchableOpacity>

            <FlatList
                ref={flatListRef} data={ONBOARDING_SLIDES} renderItem={renderSlide}
                horizontal pagingEnabled showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
                onMomentumScrollEnd={(e) => { const idx = Math.round(e.nativeEvent.contentOffset.x / width); setCurrentIndex(idx); }}
            />

            <View style={styles.dotsContainer}>
                {ONBOARDING_SLIDES.map((_, index) => {
                    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
                    const dotWidth = scrollX.interpolate({ inputRange, outputRange: [8, 28, 8], extrapolate: 'clamp' });
                    const opacity = scrollX.interpolate({ inputRange, outputRange: [0.25, 1, 0.25], extrapolate: 'clamp' });
                    return <Animated.View key={index} style={[styles.dot, { width: dotWidth, opacity }]} />;
                })}
            </View>
            <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.85}>
                <Text style={styles.nextText}>{currentIndex === ONBOARDING_SLIDES.length - 1 ? '¡Empezar!' : 'Siguiente'}</Text>
                <Ionicons name={currentIndex === ONBOARDING_SLIDES.length - 1 ? "rocket" : "arrow-forward"} size={20} color={Colors.textWhite} style={{ marginLeft: 8 }} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background, paddingTop: 50 },
    skipButton: { position: 'absolute', top: 60, right: Spacing.lg, zIndex: 10, padding: Spacing.sm },
    skipText: { color: Colors.textMuted, fontSize: FontSize.md, fontWeight: '500' },
    slide: { width, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl, paddingTop: 20 },
    haloWrap: { width: 300, height: 300, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg, marginTop: -30 },
    haloL3: { position: 'absolute', width: 330, height: 330, borderRadius: 165, backgroundColor: Colors.primary + '10' },
    haloL2: { position: 'absolute', width: 290, height: 290, borderRadius: 145, backgroundColor: Colors.primary + '20' },
    haloL1: { position: 'absolute', width: 250, height: 250, borderRadius: 125, backgroundColor: Colors.primary + '30' },
    haloLogo: { width: 280, height: 280, zIndex: 10 },
    iconContainer: {
        width: 140, height: 140, borderRadius: 70, backgroundColor: Colors.primarySoft,
        alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xl, marginTop: Spacing.xl, ...Shadow.md,
    },
    title: { fontSize: FontSize.xxxl, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', marginBottom: Spacing.sm },
    subtitlePill: { backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs, borderRadius: BorderRadius.full, marginBottom: Spacing.md },
    subtitle: { fontSize: FontSize.md, color: Colors.primary, fontWeight: '600' },
    description: { fontSize: FontSize.md, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, maxWidth: 300 },
    dotsContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.lg },
    dot: { height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginHorizontal: 4 },
    nextButton: {
        flexDirection: 'row', justifyContent: 'center', backgroundColor: Colors.primary, marginHorizontal: Spacing.xl,
        marginBottom: 50, paddingVertical: Spacing.md + 2, borderRadius: BorderRadius.xl, alignItems: 'center',
        ...Shadow.colored(Colors.primary),
    },
    nextText: { color: Colors.textWhite, fontSize: FontSize.lg, fontWeight: '700' },
});
