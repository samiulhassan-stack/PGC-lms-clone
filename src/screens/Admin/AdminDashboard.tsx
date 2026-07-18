import React, { useState } from 'react';
import {
  ScrollView, View, Text, StyleSheet,
  TouchableOpacity, Alert, RefreshControl,
} from 'react-native';

const AdminDashboard = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const stats = [
    { icon: '👨‍🎓', label: 'Students',       value: '2,480', change: '+12 this month', color: '#0A4FA3', nav: 'AdminStudents' },
    { icon: '👨‍🏫', label: 'Teachers',        value: '124',   change: '+3 this month',  color: '#4CAF50', nav: 'AdminTeachers' },
    { icon: '📚',   label: 'Active Courses', value: '86',    change: '+5 this sem',    color: '#9C27B0', nav: null },
    { icon: '🏫',   label: 'Departments',    value: '8',     change: 'No change',      color: '#FF9800', nav: null },
  ];

  const quickActions = [
    { icon: '👨‍🎓', label: 'Students',    color: '#E8F1FF', nav: 'AdminStudents' },
    { icon: '👨‍🏫', label: 'Teachers',    color: '#E8F5E8', nav: 'AdminTeachers' },
    { icon: '📊',   label: 'Reports',     color: '#E1F5FE', nav: 'AdminReports'  },
    { icon: '📢',   label: 'Notices',     color: '#FFF3E0', nav: null             },
    { icon: '📅',   label: 'Exam Schedule',color: '#F3E5F5', nav: null            },
    { icon: '⚙️',   label: 'Settings',    color: '#FCE4EC', nav: 'AdminSettings' },
  ];

  const recentActivities = [
    { icon: '👨‍🎓', text: '12 new students enrolled — BSCS 2026',          time: 'Today, 10:30 AM',  color: '#0A4FA3' },
    { icon: '📢',   text: 'Mid-term schedule published by Academic Office', time: 'Today, 9:00 AM',   color: '#FF9800' },
    { icon: '👨‍🏫', text: 'Prof. Hassan joined as Lecturer — CS Dept',      time: 'Yesterday, 4 PM',  color: '#4CAF50' },
    { icon: '📚',   text: 'New course "AI Fundamentals" added',              time: '2 days ago',       color: '#9C27B0' },
    { icon: '💳',   text: 'Fee portal for Spring 2026 opened',               time: '3 days ago',       color: '#F44336' },
  ];

  const departments = [
    { name: 'Computer Science', students: 480, teachers: 22, color: '#0A4FA3' },
    { name: 'Business Admin',   students: 620, teachers: 28, color: '#4CAF50' },
    { name: 'Pre-Engineering',  students: 340, teachers: 18, color: '#FF9800' },
    { name: 'Pre-Medical',      students: 290, teachers: 15, color: '#F44336' },
    { name: 'Commerce',         students: 410, teachers: 20, color: '#9C27B0' },
  ];

  const totalStudents = departments.reduce((s, d) => s + d.students, 0);
  const feeCollection = { target: 5000000, collected: 3750000 };
  const feePct = Math.round((feeCollection.collected / feeCollection.target) * 100);

  const navigate = (screen: string | null) => {
    if (!screen) { Alert.alert('Coming Soon', 'This feature will be available soon!'); return; }
    navigation.navigate(screen);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning 👋</Text>
          <Text style={styles.adminName}>Admin Panel</Text>
          <Text style={styles.adminSub}>Punjab College Management System</Text>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('AdminSettings')}
          activeOpacity={0.85}
        >
          <Text style={styles.avatarText}>AD</Text>
          <View style={styles.onlineDot} />
        </TouchableOpacity>
      </View>

      {/* ── Stats Grid ── */}
      <View style={styles.statsGrid}>
        {stats.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.statCard, { borderTopColor: s.color }]}
            onPress={() => navigate(s.nav)}
            activeOpacity={0.8}
          >
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
            <View style={[styles.changeBadge, { backgroundColor: s.color + '15' }]}>
              <Text style={[styles.changeText, { color: s.color }]}>{s.change}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Quick Actions ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Management</Text>
      </View>
      <View style={styles.quickGrid}>
        {quickActions.map((a, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.quickCard, { backgroundColor: a.color }]}
            onPress={() => navigate(a.nav)}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>{a.icon}</Text>
            <Text style={styles.quickLabel}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Fee Collection ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Fee Collection — Spring 2026</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AdminReports')}>
          <Text style={styles.seeAll}>Full Report</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.feeCard}>
        <View style={styles.feeRow}>
          <View>
            <Text style={styles.feeLabel}>Collected</Text>
            <Text style={styles.feeCollected}>Rs. 3.75M</Text>
          </View>
          <View style={[styles.feePctCircle]}>
            <Text style={styles.feePctVal}>{feePct}%</Text>
            <Text style={styles.feePctSub}>achieved</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.feeLabel}>Target</Text>
            <Text style={styles.feeTarget}>Rs. 5.0M</Text>
          </View>
        </View>
        <View style={styles.feeBar}>
          <View style={[styles.feeBarFill, { width: `${feePct}%` }]} />
        </View>
        <Text style={styles.feePending}>Pending: Rs. 1.25M</Text>
      </View>

      {/* ── Departments ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Departments Overview</Text>
      </View>
      <View style={styles.deptCard}>
        {departments.map((dept, i) => {
          const pct = Math.round((dept.students / totalStudents) * 100);
          return (
            <View key={i} style={[styles.deptRow, i < departments.length - 1 && styles.deptBorder]}>
              <View style={[styles.deptDot, { backgroundColor: dept.color }]} />
              <View style={styles.deptInfo}>
                <Text style={styles.deptName}>{dept.name}</Text>
                <View style={styles.deptBarWrap}>
                  <View style={[styles.deptBar, { width: `${pct}%`, backgroundColor: dept.color }]} />
                </View>
              </View>
              <View style={styles.deptNums}>
                <Text style={styles.deptStudents}>👨‍🎓 {dept.students}</Text>
                <Text style={styles.deptTeachers}>👨‍🏫 {dept.teachers}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* ── Recent Activity ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
      </View>
      <View style={styles.activityCard}>
        {recentActivities.map((a, i) => (
          <View key={i} style={[styles.actRow, i < recentActivities.length - 1 && styles.actBorder]}>
            <View style={[styles.actIcon, { backgroundColor: a.color + '20' }]}>
              <Text style={styles.actIconText}>{a.icon}</Text>
            </View>
            <View style={styles.actContent}>
              <Text style={styles.actText}>{a.text}</Text>
              <Text style={styles.actTime}>{a.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default AdminDashboard;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 20 },
  greeting: { fontSize: 15, color: '#666', marginBottom: 4 },
  adminName: { fontSize: 26, fontWeight: 'bold', color: '#7B1FA2', marginBottom: 2 },
  adminSub: { fontSize: 12, color: '#999' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#7B1FA2', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#F3E5F5' },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: '#4CAF50', borderWidth: 2, borderColor: '#FFF' },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  statCard: { width: '47%', backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 16, alignItems: 'center', borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3 },
  statIcon: { fontSize: 28, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#666', marginBottom: 8 },
  changeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  changeText: { fontSize: 11, fontWeight: '600' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, marginTop: 4 },
  sectionTitle: { fontSize: 19, fontWeight: 'bold', color: '#222' },
  seeAll: { fontSize: 13, color: '#7B1FA2', fontWeight: '600' },

  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  quickCard: { width: '30%', borderRadius: 16, padding: 16, alignItems: 'center', marginBottom: 16, elevation: 1 },
  quickIcon: { fontSize: 28, marginBottom: 8 },
  quickLabel: { fontSize: 12, color: '#333', fontWeight: '600', textAlign: 'center' },

  feeCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 3 },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  feeLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
  feeCollected: { fontSize: 20, fontWeight: 'bold', color: '#0A4FA3' },
  feePctCircle: { backgroundColor: '#F3E5F5', borderRadius: 40, width: 68, height: 68, alignItems: 'center', justifyContent: 'center' },
  feePctVal: { fontSize: 20, fontWeight: 'bold', color: '#7B1FA2' },
  feePctSub: { fontSize: 10, color: '#7B1FA2' },
  feeTarget: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  feeBar: { height: 8, backgroundColor: '#EEE', borderRadius: 4, marginBottom: 8 },
  feeBarFill: { height: 8, backgroundColor: '#0A4FA3', borderRadius: 4 },
  feePending: { fontSize: 13, color: '#F44336', fontWeight: '500' },

  deptCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 3 },
  deptRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  deptBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  deptDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  deptInfo: { flex: 1, marginRight: 12 },
  deptName: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  deptBarWrap: { height: 4, backgroundColor: '#EEE', borderRadius: 2 },
  deptBar: { height: 4, borderRadius: 2 },
  deptNums: { alignItems: 'flex-end' },
  deptStudents: { fontSize: 12, color: '#555', marginBottom: 2 },
  deptTeachers: { fontSize: 12, color: '#555' },

  activityCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 3 },
  actRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  actBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  actIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  actIconText: { fontSize: 20 },
  actContent: { flex: 1 },
  actText: { fontSize: 13, color: '#333', marginBottom: 2 },
  actTime: { fontSize: 11, color: '#999' },
});