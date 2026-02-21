// Chapa Tu Combi — Design System v2 (Light Mode Premium)
export const Colors = {
    // Base — Clean white/gray foundation
    background: '#F5F7FA',
    surface: '#FFFFFF',
    surfaceLight: '#F0F2F5',
    card: '#FFFFFF',
    cardLight: '#FAFBFC',

    // Primary — Vibrant orange/amber (transporte limeño)
    primary: '#FF6B2C',
    primaryLight: '#FF8A52',
    primaryDark: '#E55A1B',
    primarySoft: '#FFF0E8',

    // Secondary — Cool blue for trust
    secondary: '#4A90D9',
    secondaryLight: '#6DA8E8',
    secondarySoft: '#EBF3FC',

    // Accent — Golden for premium
    accent: '#FFB800',
    accentSoft: '#FFF8E1',

    // Status
    success: '#22C55E',
    successSoft: '#ECFDF5',
    danger: '#EF4444',
    dangerSoft: '#FEF2F2',
    warning: '#F59E0B',
    warningSoft: '#FFFBEB',
    info: '#3B82F6',
    infoSoft: '#EFF6FF',

    // Text
    textPrimary: '#1A1D26',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    textWhite: '#FFFFFF',

    // Borders & Misc
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    divider: '#F0F0F0',
    overlay: 'rgba(0,0,0,0.4)',
    shadow: '#1A1D26',
};

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const FontSize = {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    hero: 40,
};

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 28,
    full: 999,
};

export const Shadow = {
    sm: {
        shadowColor: '#1A1D26',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
        elevation: 2,
    },
    md: {
        shadowColor: '#1A1D26',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    lg: {
        shadowColor: '#1A1D26',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 8,
    },
    colored: (color: string) => ({
        shadowColor: color,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    }),
};
