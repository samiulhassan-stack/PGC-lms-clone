import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, StatusBar, Alert,
} from 'react-native';

const DEMO: Record<string, { email: string; pass: string }> = {
  Student: { email: 'student@pgc.edu.pk', pass: 'demo123' },
  Teacher: { email: 'teacher@pgc.edu.pk', pass: 'demo123' },
  Admin:   { email: 'admin@pgc.edu.pk',   pass: 'demo123' },
};

const ROLE_COLOR: Record<string, string> = {
  Student: '#0A4FA3',
  Teacher: '#4CAF50',
  Admin:   '#9C27B0',
};

const ROLE_ICON: Record<string, string> = {
  Student: '🎓',
  Teacher: '👨‍🏫',
  Admin:   '👨‍💼',
};

const LoginScreen = ({ navigation, route }: any) => {
  const role = route?.params?.role ?? 'Student';
  const color = ROLE_COLOR[role] ?? '#0A4FA3';
  const demo  = DEMO[role];

  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [showPass,     setShowPass]     = useState(false);
  const [rememberMe,   setRememberMe]   = useState(false);
  const [loading,      setLoading]      = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (role === 'Teacher') navigation.navigate('TeacherApp');
      else if (role === 'Admin') navigation.navigate('AdminApp');
      else navigation.navigate('StudentApp');
    }, 900);
  };

  const fillDemo = () => {
    setEmail(demo.email);
    setPassword(demo.pass);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={[styles.logoCircle, { backgroundColor: color + '15', borderColor: color + '40' }]}>
            <Text style={styles.logoIcon}>{ROLE_ICON[role]}</Text>
          </View>
          <Text style={[styles.roleName, { color }]}>{role} Portal</Text>
          <Text style={styles.collegeTitle}>Punjab College LMS</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Email */}
          <Text style={styles.fieldLabel}>Email Address</Text>
          <View style={styles.inputWrap}>
            <Text style={styles.inputIcon}>📧</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#BDBDBD"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password */}
          <Text style={styles.fieldLabel}>Password</Text>
          <View style={styles.inputWrap}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#BDBDBD"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setShowPass(p => !p)} activeOpacity={0.7}>
              <Text style={styles.showHide}>{showPass ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          {/* Remember / Forgot */}
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.rememberRow}
              onPress={() => setRememberMe(p => !p)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, rememberMe && { backgroundColor: color, borderColor: color }]}>
                {rememberMe && <Text style={styles.checkMark}>✓</Text>}
              </View>
              <Text style={styles.rememberText}>Remember Me</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} onPress={() => Alert.alert('Forgot Password', 'Contact admin to reset your password.')}>
              <Text style={[styles.forgotText, { color }]}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={[styles.signInBtn, { backgroundColor: color }, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.signInText}>{loading ? 'Signing in…' : `Sign In as ${role}`}</Text>
          </TouchableOpacity>

          {/* Demo Credentials */}
          <View style={[styles.demoBox, { borderLeftColor: color }]}>
            <View style={styles.demoHeader}>
              <Text style={styles.demoTitle}>Demo Credentials  ({role})</Text>
              <TouchableOpacity onPress={fillDemo} activeOpacity={0.8}>
                <Text style={[styles.demoFill, { color }]}>Autofill →</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.demoText}>📧 {demo.email}</Text>
            <Text style={styles.demoText}>🔒 {demo.pass}</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity activeOpacity={0.8} onPress={() => Alert.alert('Contact', 'Contact admin: admin@pgc.edu.pk')}>
            <Text style={[styles.footerLink, { color }]}>Contact Admin</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  scroll: { flexGrow: 1, paddingHorizontal: 24 },

  backBtn: { marginTop: 52, marginBottom: 8, width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  backText: { fontSize: 22, color: '#333' },

  logoSection: { alignItems: 'center', marginBottom: 32 },
  logoCircle: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 2 },
  logoIcon: { fontSize: 42 },
  roleName: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  collegeTitle: { fontSize: 14, color: '#888' },

  form: { marginBottom: 24 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: '#444', marginBottom: 8 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 14, borderWidth: 1, borderColor: '#E0E0E0', paddingHorizontal: 14, marginBottom: 16 },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#333', paddingVertical: 14 },
  showHide: { fontSize: 20, paddingLeft: 8 },

  optionsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  rememberRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 20, height: 20, borderRadius: 5, borderWidth: 2, borderColor: '#BDBDBD', marginRight: 8, alignItems: 'center', justifyContent: 'center' },
  checkMark: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  rememberText: { fontSize: 14, color: '#555' },
  forgotText: { fontSize: 14, fontWeight: '600' },

  signInBtn: { borderRadius: 16, paddingVertical: 17, alignItems: 'center', elevation: 4, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 6, marginBottom: 20 },
  btnDisabled: { opacity: 0.65 },
  signInText: { fontSize: 17, fontWeight: 'bold', color: '#FFF' },

  demoBox: { backgroundColor: '#F9F9F9', borderRadius: 14, padding: 14, borderLeftWidth: 4 },
  demoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  demoTitle: { fontSize: 13, fontWeight: '700', color: '#555' },
  demoFill: { fontSize: 13, fontWeight: '700' },
  demoText: { fontSize: 13, color: '#666', marginBottom: 2 },

  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 24 },
  footerText: { fontSize: 14, color: '#888' },
  footerLink: { fontSize: 14, fontWeight: '700' },
});