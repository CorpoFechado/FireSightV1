import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';

const STATS = [
  { n: '4', label: 'Reports', color: COLORS.fireRedStart },
  { n: '2', label: 'Verified', color: COLORS.success },
  { n: '1', label: 'Pending', color: COLORS.warning },
];

const SETTINGS_ROWS = [
  { icon: 'shield-checkmark', label: 'BFP Barangay', value: 'Poblacion, Lian' },
  { icon: 'location', label: 'Home Address', value: '123 Rizal St.' },
  { icon: 'settings', label: 'App Settings', value: '' },
] as const;

function ToggleSwitch({ value, onToggle }: { value: boolean; onToggle: () => void }) {
  return (
    <TouchableOpacity
      style={[styles.toggleTrack, { backgroundColor: value ? COLORS.fireRedStart : '#E2E8F0' }]}
      onPress={onToggle}
      activeOpacity={0.8}
    >
      <View style={[styles.toggleThumb, { left: value ? 26 : 2 }]} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const [notifFire, setNotifFire] = useState(true);
  const [notifAdvisories, setNotifAdvisories] = useState(true);
  const [notifNews, setNotifNews] = useState(false);

  const NOTIF_ROWS = [
    { label: 'Fire Alerts & Active Incidents', sub: 'Critical emergency notifications', value: notifFire, onToggle: () => setNotifFire((v) => !v) },
    { label: 'Weather & Risk Advisories', sub: 'Heat index and wind warnings', value: notifAdvisories, onToggle: () => setNotifAdvisories((v) => !v) },
    { label: 'BFP Announcements & News', sub: 'Community updates from BFP', value: notifNews, onToggle: () => setNotifNews((v) => !v) },
  ];

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <LinearGradient colors={GRADIENTS.fire} style={styles.avatar}>
              <Text style={styles.avatarText}>MS</Text>
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>Maria Santos</Text>
              <Text style={styles.subtext}>Poblacion, Lian, Batangas</Text>
              <Text style={styles.subtextFaint}>maria.santos@gmail.com</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="pencil" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={[styles.statNum, { color: s.color }]}>{s.n}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notification Preferences</Text>
          {NOTIF_ROWS.map((row, i) => (
            <View key={row.label} style={[styles.notifRow, i < NOTIF_ROWS.length - 1 && styles.notifRowBorder]}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.notifLabel}>{row.label}</Text>
                <Text style={styles.notifSub}>{row.sub}</Text>
              </View>
              <ToggleSwitch value={row.value} onToggle={row.onToggle} />
            </View>
          ))}
        </View>

        <View style={styles.settingsCard}>
          {SETTINGS_ROWS.map((row, i) => (
            <TouchableOpacity
              key={row.label}
              style={[styles.settingsRow, i < SETTINGS_ROWS.length - 1 && styles.settingsRowBorder]}
            >
              <View style={styles.settingsIconBox}>
                <Ionicons name={row.icon} size={18} color="#457B9D" />
              </View>
              <Text style={styles.settingsLabel}>{row.label}</Text>
              <View style={styles.settingsRight}>
                {row.value ? <Text style={styles.settingsValue}>{row.value}</Text> : null}
                <Ionicons name="chevron-forward" size={16} color={COLORS.textFaint} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.fireRedStart} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>FireSight v1.0.0 · BFP Lian, Batangas</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  avatar: { width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontFamily: FONTS.poppins.black },
  name: { fontSize: 18, fontFamily: FONTS.poppins.bold, color: '#fff' },
  subtext: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  subtextFaint: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.45)', marginTop: 1 },
  editButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  scrollContent: { padding: 20, gap: 16, paddingBottom: 40 },
  statsRow: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, padding: 12, borderRadius: 16, alignItems: 'center', backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)' },
  statNum: { fontSize: 24, fontFamily: FONTS.poppins.black },
  statLabel: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 2 },
  card: { padding: 16, borderRadius: 18, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)' },
  cardTitle: { fontSize: 14, fontFamily: FONTS.poppins.bold, color: COLORS.navy, marginBottom: 4 },
  notifRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  notifRowBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(29,53,87,0.06)' },
  notifLabel: { fontSize: 13, fontFamily: FONTS.inter.medium, color: COLORS.navy },
  notifSub: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 2 },
  toggleTrack: { width: 48, height: 26, borderRadius: 13, justifyContent: 'center' },
  toggleThumb: { position: 'absolute', width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
  settingsCard: { borderRadius: 18, overflow: 'hidden', backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)' },
  settingsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  settingsRowBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(29,53,87,0.06)' },
  settingsIconBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#F0F4FF', alignItems: 'center', justifyContent: 'center' },
  settingsLabel: { flex: 1, fontSize: 13, fontFamily: FONTS.inter.medium, color: COLORS.navy },
  settingsRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  settingsValue: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
  logoutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16,
    borderRadius: 16, backgroundColor: '#FFF1F2', borderWidth: 1, borderColor: '#FECDD3',
  },
  logoutText: { fontSize: 14, fontFamily: FONTS.inter.semibold, color: COLORS.fireRedStart },
  versionText: { textAlign: 'center', fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
});