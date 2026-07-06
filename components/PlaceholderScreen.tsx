import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, FONTS } from '../constants/theme';

export default function PlaceholderScreen({
  title,
  subtitle,
  showBack = false,
}: {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {showBack && (
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.navy} />
        </TouchableOpacity>
      )}
      <View style={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons name="construct-outline" size={28} color={COLORS.textFaint} />
        </View>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  backButton: { paddingHorizontal: 20, paddingTop: 8 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#EEF1F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 18, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 6, textAlign: 'center' },
  subtitle: { fontSize: 13, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, textAlign: 'center' },
});