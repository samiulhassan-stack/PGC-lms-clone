import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  StatusBar, Animated,
} from 'react-native';

const WelcomeScreen = ({ navigation }: any) => {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 750, useNativeDriver: true }),
    ]).start();
  }, []);

  const features = [
    { icon: '📚', label: 'Courses' },
    { icon: '📝', label: 'Assignments' },
    { icon: '📊', label: 'Results' },
    { icon: '💳', label: 'Fee' },
    { icon: '📚', label: 'Library' },
    { icon: '📅', label: 'Attendance' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A4FA3" />

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>

        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🎓</Text>
          </View>
          <Text style={styles.collegeName}>Punjab College</Text>
          <Text style={styles.appTitle}>Learning Management System</Text>
        </View>

        {/* Tagline */}
        <View style={styles.taglineWrap}>
          <Text style={styles.tagline}>Learn  •  Grow  •  Succeed</Text>
        </View>

        {/* Feature Pills */}
        <View style={styles.featureGrid}>
          {features.map((f, i) => (
            <View key={i} style={styles.featurePill}>
              <Text style={styles.featureIcon}>{f.icon}</Text>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text style={styles.description}>
          Your complete academic portal — manage courses, track attendance, 
          view results, pay fees and stay connected with Punjab College.
        </Text>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.getStartedBtn}
          onPress={() => navigation.navigate('RoleSelection')}
          activeOpacity={0.85}
        >
          <Text style={styles.getStartedText}>Get Started  →</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>Version 1.0.0  •  Punjab College © 2026</Text>
      </Animated.View>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A4FA3' },

  content: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 28,
  },

  logoSection: { alignItems: 'center', marginBottom: 24 },
  logoCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)',
  },
  logoEmoji: { fontSize: 60 },
  collegeName: { fontSize: 30, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  appTitle: { fontSize: 15, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },

  taglineWrap: { marginBottom: 24 },
  tagline: { fontSize: 16, color: '#FFF', opacity: 0.9, letterSpacing: 2, textAlign: 'center' },

  featureGrid: {
    flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center',
    gap: 8, marginBottom: 24,
  },
  featurePill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 7,
  },
  featureIcon: { fontSize: 14 },
  featureLabel: { fontSize: 12, color: '#FFF', fontWeight: '600' },

  description: {
    fontSize: 14, color: 'rgba(255,255,255,0.85)', textAlign: 'center',
    lineHeight: 22, marginBottom: 32,
  },

  getStartedBtn: {
    width: '100%', backgroundColor: '#FFF', paddingVertical: 17,
    borderRadius: 16, alignItems: 'center', justifyContent: 'center',
    elevation: 8, shadowColor: 'rgba(0,0,0,0.3)',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8,
    marginBottom: 24,
  },
  getStartedText: { fontSize: 18, fontWeight: 'bold', color: '#0A4FA3' },

  footer: { fontSize: 12, color: 'rgba(255,255,255,0.55)', textAlign: 'center' },
});