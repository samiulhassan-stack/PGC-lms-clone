import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

const TeacherStudentsScreen = () => {
  const [selectedClass, setSelectedClass] = useState('BSCS-6A');
  const [searchText, setSearchText] = useState('');

  const classes = ['BSCS-6A', 'BSCS-6B', 'BSCS-8A', 'BSCS-5A'];

  const students: { [key: string]: any[] } = {
    'BSCS-6A': [
      { id: '1', name: 'Hassan Ali',     roll: 'PGC-CS-001', cgpa: 3.78, attendance: 92, status: 'good' },
      { id: '2', name: 'Fatima Khan',    roll: 'PGC-CS-002', cgpa: 3.92, attendance: 95, status: 'good' },
      { id: '3', name: 'Ahmed Raza',     roll: 'PGC-CS-003', cgpa: 2.95, attendance: 68, status: 'warning' },
      { id: '4', name: 'Sara Malik',     roll: 'PGC-CS-004', cgpa: 3.45, attendance: 82, status: 'good' },
      { id: '5', name: 'Omar Farooq',    roll: 'PGC-CS-005', cgpa: 2.10, attendance: 55, status: 'critical' },
    ],
    'BSCS-6B': [
      { id: '6', name: 'Ayesha Tariq',   roll: 'PGC-CS-006', cgpa: 3.60, attendance: 88, status: 'good' },
      { id: '7', name: 'Bilal Chaudhry', roll: 'PGC-CS-007', cgpa: 3.20, attendance: 75, status: 'good' },
    ],
    'BSCS-8A': [
      { id: '8', name: 'Nadia Hussain',  roll: 'PGC-CS-008', cgpa: 3.80, attendance: 90, status: 'good' },
    ],
    'BSCS-5A': [
      { id: '9', name: 'Zain Abbas',     roll: 'PGC-CS-009', cgpa: 2.50, attendance: 60, status: 'warning' },
    ],
  };

  const list = students[selectedClass] || [];

  const getStatusColor = (s: string) =>
    s === 'good' ? '#4CAF50' : s === 'warning' ? '#FF9800' : '#F44336';

  const getStatusLabel = (s: string) =>
    s === 'good' ? 'Good' : s === 'warning' ? 'At Risk' : 'Critical';

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const avatarColors = ['#0A4FA3', '#4CAF50', '#9C27B0', '#FF9800', '#F44336', '#2196F3'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Students</Text>
        <Text style={styles.subtitle}>
          {list.length} students in {selectedClass}
        </Text>
      </View>

      {/* Class Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {classes.map(cls => (
          <TouchableOpacity
            key={cls}
            style={[styles.chip, selectedClass === cls && styles.chipActive]}
            onPress={() => setSelectedClass(cls)}
          >
            <Text style={[styles.chipText, selectedClass === cls && styles.chipTextActive]}>
              {cls}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        {[
          { label: 'Good',     color: '#4CAF50', count: list.filter(s => s.status === 'good').length },
          { label: 'At Risk',  color: '#FF9800', count: list.filter(s => s.status === 'warning').length },
          { label: 'Critical', color: '#F44336', count: list.filter(s => s.status === 'critical').length },
        ].map((stat, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: stat.color }]}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.count}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>Search students...</Text>
      </View>

      {/* Student Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {list.map((student, i) => (
          <View key={student.id} style={styles.studentCard}>
            <View style={[styles.avatar, { backgroundColor: avatarColors[i % avatarColors.length] }]}>
              <Text style={styles.avatarText}>{getInitials(student.name)}</Text>
            </View>

            <View style={styles.studentInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.studentName}>{student.name}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(student.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(student.status) }]}>
                    {getStatusLabel(student.status)}
                  </Text>
                </View>
              </View>

              <Text style={styles.rollText}>{student.roll}</Text>

              <View style={styles.metricsRow}>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>⭐ {student.cgpa}</Text>
                  <Text style={styles.metricLabel}>CGPA</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metric}>
                  <Text style={[
                    styles.metricValue,
                    { color: student.attendance < 75 ? '#F44336' : '#4CAF50' }
                  ]}>
                    📅 {student.attendance}%
                  </Text>
                  <Text style={styles.metricLabel}>Attendance</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => Alert.alert('Student Detail', `View details for ${student.name}`)}
            >
              <Text style={styles.viewBtnText}>›</Text>
            </TouchableOpacity>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherStudentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  chipScroll: { marginBottom: 16 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  chipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  chipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  chipTextActive: { color: '#FFF', fontWeight: '700' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  statCard: {
    flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14,
    alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  statValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#888' },

  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12,
    marginBottom: 16, borderWidth: 1, borderColor: '#E0E0E0',
  },
  searchIcon: { fontSize: 16, marginRight: 8, opacity: 0.6 },
  searchPlaceholder: { fontSize: 15, color: '#999' },

  studentCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 16, padding: 16, marginBottom: 12,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  avatar: {
    width: 48, height: 48, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  avatarText: { fontSize: 16, color: '#FFF', fontWeight: 'bold' },
  studentInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  studentName: { fontSize: 15, fontWeight: '700', color: '#333' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '700' },
  rollText: { fontSize: 12, color: '#999', marginBottom: 8 },
  metricsRow: { flexDirection: 'row', alignItems: 'center' },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metricValue: { fontSize: 13, fontWeight: '600', color: '#333' },
  metricLabel: { fontSize: 11, color: '#999' },
  metricDivider: { width: 1, height: 16, backgroundColor: '#EEE', marginHorizontal: 10 },
  viewBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F1FF',
    alignItems: 'center', justifyContent: 'center', marginLeft: 8,
  },
  viewBtnText: { fontSize: 22, color: '#0A4FA3', fontWeight: '700' },
});