import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';
import { BARANGAYS } from '../../constants/mockData';

export default function RegisterScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('Maria Santos');
  const [phone, setPhone] = useState('09171234567');
  const [email, setEmail] = useState('maria.santos@gmail.com');
  const [address, setAddress] = useState('123 Rizal Street, Poblacion');
  const [password, setPassword] = useState('');
  const [barangay, setBarangay] = useState('Poblacion');
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleCreateAccount = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color="#fff" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Create Account</Text>
            <Text style={styles.headerSubtitle}>Join FireSight · BFP Lian</Text>
          </View>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <View>
            <Text style={styles.label}>Full Name</Text>
            <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholderTextColor={COLORS.textFaint} />
          </View>

          <View>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor={COLORS.textFaint} />
          </View>

          <View>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.textFaint}
            />
          </View>

          <View>
            <Text style={styles.label}>Barangay</Text>
            <TouchableOpacity style={styles.selectInput} onPress={() => setPickerOpen(true)}>
              <Text style={styles.selectText}>{barangay}</Text>
              <Ionicons name="chevron-down" size={16} color={COLORS.textFaint} />
            </TouchableOpacity>
          </View>

          <View>
            <Text style={styles.label}>Home Address</Text>
            <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholderTextColor={COLORS.textFaint} />
          </View>

          <View>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrap}>
              <TextInput
                style={[styles.input, { paddingRight: 48 }]}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="•••••••••"
                placeholderTextColor={COLORS.textFaint}
              />
              <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={18} color={COLORS.textFaint} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity onPress={handleCreateAccount} activeOpacity={0.9}>
            <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Already have an account?{' '}
          <Text style={styles.footerLink} onPress={() => router.back()}>
            Log In
          </Text>
        </Text>
      </View>

      {/* Barangay picker modal */}
      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setPickerOpen(false)}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Select Barangay</Text>
            <FlatList
              data={BARANGAYS}
              keyExtractor={(item) => item.name}
              style={{ maxHeight: 360 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setBarangay(item.name);
                    setPickerOpen(false);
                  }}
                >
                  <Text style={[styles.modalOptionText, barangay === item.name && { color: COLORS.fireRedStart, fontFamily: FONTS.inter.semibold }]}>
                    {item.name}
                  </Text>
                  {barangay === item.name && <Ionicons name="checkmark" size={18} color={COLORS.fireRedStart} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: {
    width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontFamily: FONTS.poppins.bold, color: '#fff' },
  headerSubtitle: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 1 },
  form: { paddingHorizontal: 24, paddingVertical: 20, gap: 14 },
  label: { fontSize: 12, fontFamily: FONTS.inter.semibold, color: COLORS.textMuted, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular,
  },
  selectInput: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  selectText: { fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular },
  passwordWrap: { position: 'relative', justifyContent: 'center' },
  eyeButton: { position: 'absolute', right: 16 },
  primaryButton: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 4 },
  primaryButtonText: { color: '#fff', fontSize: 16, fontFamily: FONTS.poppins.bold },
  footer: { paddingHorizontal: 24, paddingVertical: 16, alignItems: 'center' },
  footerText: { fontSize: 14, color: COLORS.textMuted, fontFamily: FONTS.inter.regular },
  footerLink: { fontFamily: FONTS.inter.bold, color: COLORS.fireRedStart },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: COLORS.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  modalHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: COLORS.border, alignSelf: 'center', marginBottom: 12 },
  modalTitle: { fontSize: 15, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 8 },
  modalOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F1F3F6' },
  modalOptionText: { fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular },
});