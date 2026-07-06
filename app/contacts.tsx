import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../constants/theme';
import { CONTACTS } from '../constants/mockData';

function callNumber(dial: string) {
  const url = `tel:${dial}`;
  Linking.canOpenURL(url).then((supported) => {
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert('Unable to place call', 'Calling isn\u2019t supported on this device.');
    }
  });
}

export default function ContactsScreen() {
  const [primary, ...rest] = CONTACTS;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={20} color="#fff" />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>Emergency Contacts</Text>
              <Text style={styles.headerSubtitle}>Tap any card to call immediately</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => callNumber(primary.dial)} activeOpacity={0.9}>
          <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.priorityCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.priorityLabel}>EMERGENCY — FIRE</Text>
              <Text style={styles.priorityName}>{primary.label}</Text>
              <Text style={styles.priorityNumber}>{primary.number}</Text>
              <Text style={styles.prioritySub}>{primary.sub}</Text>
            </View>
            <View style={styles.priorityCallButton}>
              <Ionicons name="call" size={26} color="#fff" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {rest.map((c) => (
          <TouchableOpacity key={c.label} style={styles.contactCard} onPress={() => callNumber(c.dial)} activeOpacity={0.85}>
            <View style={[styles.contactIconBox, { backgroundColor: `${c.color}15` }]}>
              <Ionicons name={c.icon as any} size={24} color={c.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={[styles.contactNumber, { color: c.color }]}>{c.number}</Text>
              <Text style={styles.contactSub}>{c.sub}</Text>
            </View>
            <View style={[styles.contactCallButton, { backgroundColor: `${c.color}15` }]}>
              <Ionicons name="call" size={18} color={c.color} />
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.noteCard}>
          <View style={styles.noteHeader}>
            <Ionicons name="information-circle" size={14} color="#457B9D" />
            <Text style={styles.noteLabel}>Note</Text>
          </View>
          <Text style={styles.noteText}>
            For life-threatening emergencies, always call BFP or 911 first before filing an app report.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  backButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontFamily: FONTS.poppins.bold, color: '#fff' },
  headerSubtitle: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 1 },
  scrollContent: { padding: 20, gap: 12, paddingBottom: 40 },
  priorityCard: { borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  priorityLabel: { fontSize: 11, fontFamily: FONTS.inter.bold, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
  priorityName: { fontSize: 18, fontFamily: FONTS.poppins.black, color: '#fff' },
  priorityNumber: { fontSize: 22, fontFamily: FONTS.poppins.black, color: '#fff', marginTop: 2 },
  prioritySub: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  priorityCallButton: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  contactCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 18,
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)',
  },
  contactIconBox: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  contactLabel: { fontSize: 13, fontFamily: FONTS.poppins.bold, color: COLORS.navy },
  contactNumber: { fontSize: 16, fontFamily: FONTS.poppins.black, marginTop: 1 },
  contactSub: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textFaint, marginTop: 1 },
  contactCallButton: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  noteCard: { padding: 14, borderRadius: 16, backgroundColor: '#EEF4FF', borderWidth: 1, borderColor: '#BFDBFE' },
  noteHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  noteLabel: { fontSize: 12, fontFamily: FONTS.inter.bold, color: '#1E40AF' },
  noteText: { fontSize: 12, fontFamily: FONTS.inter.regular, color: '#1E40AF', lineHeight: 17 },
});