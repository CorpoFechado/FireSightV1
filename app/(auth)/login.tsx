import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState('maria.santos@gmail.com');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.logoArea}>
          <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.logoBox}>
            <Ionicons name="flame" size={32} color="#fff" />
          </LinearGradient>
          <Text style={styles.appName}>
            Fire<Text style={{ color: COLORS.fireRedStart }}>Sight</Text>
          </Text>
          <Text style={styles.subLabel}>BFP Lian, Batangas</Text>
        </View>

        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.subheading}>Log in to your account to continue.</Text>

          <View>
            <Text style={styles.label}>Phone Number or Email</Text>
            <TextInput
              style={styles.input}
              value={emailOrPhone}
              onChangeText={setEmailOrPhone}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholderTextColor={COLORS.textFaint}
            />
          </View>

          <View>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrap}>
              <TextInput
                style={[styles.input, { paddingRight: 48 }]}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholder="••••••••"
                placeholderTextColor={COLORS.textFaint}
              />
              <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={18} color={COLORS.textFaint} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 6 }}>
              <Text style={styles.forgotPassword}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.primaryButtonText}>Log In</Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleLogin}>
            <Text style={styles.secondaryButtonText}>Continue with Phone Number (OTP)</Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don&apos;t have an account?{' '}
            <Text style={styles.footerLink} onPress={() => router.push('/(auth)/register')}>
              Sign Up
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  logoArea: { alignItems: 'center', paddingTop: 24, paddingBottom: 20, paddingHorizontal: 24 },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  appName: { fontSize: 24, fontFamily: FONTS.poppins.black, color: COLORS.navy },
  subLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: 4, fontFamily: FONTS.inter.regular },
  form: { paddingHorizontal: 24, paddingBottom: 12, gap: 16 },
  heading: { fontSize: 20, fontFamily: FONTS.poppins.bold, color: COLORS.navy, marginBottom: 2 },
  subheading: { fontSize: 14, color: COLORS.textMuted, marginBottom: 8, fontFamily: FONTS.inter.regular },
  label: { fontSize: 12, fontFamily: FONTS.inter.semibold, color: COLORS.textMuted, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.navy,
    fontFamily: FONTS.inter.regular,
  },
  passwordWrap: { position: 'relative', justifyContent: 'center' },
  eyeButton: { position: 'absolute', right: 16 },
  forgotPassword: { fontSize: 12, fontFamily: FONTS.inter.semibold, color: COLORS.fireRedStart },
  primaryButton: {
    backgroundColor: COLORS.navy,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  primaryButtonText: { color: '#fff', fontSize: 16, fontFamily: FONTS.poppins.bold },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { fontSize: 12, color: COLORS.textFaint, fontFamily: FONTS.inter.regular },
  secondaryButton: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: 'rgba(29,53,87,0.15)',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: { fontSize: 14, fontFamily: FONTS.inter.semibold, color: COLORS.navy },
  footer: { paddingHorizontal: 24, paddingVertical: 20, alignItems: 'center' },
  footerText: { fontSize: 14, color: COLORS.textMuted, fontFamily: FONTS.inter.regular },
  footerLink: { fontFamily: FONTS.inter.bold, color: COLORS.fireRedStart },
});