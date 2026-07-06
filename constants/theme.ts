export const COLORS = {
  fireRedStart: '#E63946',
  fireOrangeEnd: '#F77F00',
  navy: '#1D3557',
  navyDark: '#12253D',
  success: '#2A9D8F',
  warning: '#F4A261',
  bg: '#F8F9FA',
  card: '#FFFFFF',
  textMuted: '#6B7A8D',
  textFaint: '#94A3B8',
  border: 'rgba(29,53,87,0.12)',
};

export const GRADIENTS = {
  fire: [COLORS.fireRedStart, COLORS.fireOrangeEnd] as const,
  navyHeader: [COLORS.navy, COLORS.navyDark] as const,
};

export const FONTS = {
  poppins: {
    regular: 'Poppins_400Regular',
    medium: 'Poppins_500Medium',
    semibold: 'Poppins_600SemiBold',
    bold: 'Poppins_700Bold',
    extrabold: 'Poppins_800ExtraBold',
    black: 'Poppins_900Black',
  },
  inter: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
};