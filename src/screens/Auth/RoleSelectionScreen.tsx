import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

const ROLES = [
  {
    key: 'Student',
    icon: '🎓',
    title: 'Student',
    description: 'Access courses, assignments, results & more',
    color: '#0A4FA3',
    bg: '#E8F1FF',
  },
  {
    key: 'Teacher',
    icon: '👨‍🏫',
    title: 'Teacher',
    description: 'Manage classes, attendance & grades',
    color: '#4CAF50',
    bg: '#E8F5E8',
  },
  {
    key: 'Admin',
    icon: '👨‍💼',
    title: 'Admin',
    description: 'Oversee operations & manage all users',
    color: '#9C27B0',
    bg: '#F3E5F5',
  },
];

const RoleSelectionScreen = ({ navigation }: any) => (
  <View style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />

    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Who are you signing in as?</Text>
    </View>

    {/* Role Cards */}
    <View style={styles.cards}>
      {ROLES.map(role => (
        <TouchableOpacity
          key={role.key}
          style={[styles.roleCard, { borderLeftColor: role.color }]}
          onPress={() => navigation.navigate('Login', { role: role.key })}
          activeOpacity={0.8}
        >
          <View style={[styles.iconCircle, { backgroundColor: role.bg }]}>
            <Text style={styles.roleIcon}>{role.icon}</Text>
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>{role.title}</Text>
            <Text style={styles.roleDesc}>{role.description}</Text>
          </View>
          <Text style={[styles.arrow, { color: role.color }]}>→</Text>
        </TouchableOpacity>
      ))}
    </View>

    {/* Back */}
    <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
      <Text style={styles.backText}>← Back to Home</Text>
    </TouchableOpacity>
  </View>
);

export default RoleSelectionScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 24 },

  header: { marginTop: 80, marginBottom: 40, alignItems: 'center' },
  title: { fontSize: 30, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666' },

  cards: { flex: 1, justifyContent: 'center', gap: 16 },
  roleCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 18, padding: 20, borderLeftWidth: 5,
    elevation: 3, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  iconCircle: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  roleIcon: { fontSize: 28 },
  roleInfo: { flex: 1 },
  roleTitle: { fontSize: 20, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  roleDesc: { fontSize: 13, color: '#777' },
  arrow: { fontSize: 24, fontWeight: 'bold', marginLeft: 8 },

  backBtn: { paddingVertical: 20, alignItems: 'center', marginBottom: 16 },
  backText: { fontSize: 16, color: '#0A4FA3', fontWeight: '600' },
});