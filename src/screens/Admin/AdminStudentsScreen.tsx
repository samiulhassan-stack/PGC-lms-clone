import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, TextInput,
} from 'react-native';

const ALL_STUDENTS = [
  { id: '1',  name: 'Hassan Ali',       roll: 'PGC-CS-001', dept: 'Computer Science',  semester: 6, cgpa: 3.78, status: 'active' },
  { id: '2',  name: 'Fatima Khan',      roll: 'PGC-CS-002', dept: 'Computer Science',  semester: 6, cgpa: 3.92, status: 'active' },
  { id: '3',  name: 'Ahmed Raza',       roll: 'PGC-BA-001', dept: 'Business Admin',    semester: 4, cgpa: 2.95, status: 'active' },
  { id: '4',  name: 'Sara Malik',       roll: 'PGC-CS-003', dept: 'Computer Science',  semester: 4, cgpa: 3.45, status: 'active' },
  { id: '5',  name: 'Omar Farooq',      roll: 'PGC-PE-001', dept: 'Pre-Engineering',   semester: 2, cgpa: 2.10, status: 'suspended' },
  { id: '6',  name: 'Ayesha Tariq',     roll: 'PGC-CS-004', dept: 'Computer Science',  semester: 8, cgpa: 3.60, status: 'active' },
  { id: '7',  name: 'Bilal Chaudhry',   roll: 'PGC-BA-002', dept: 'Business Admin',    semester: 6, cgpa: 3.20, status: 'active' },
  { id: '8',  name: 'Nadia Hussain',    roll: 'PGC-PM-001', dept: 'Pre-Medical',       semester: 2, cgpa: 3.80, status: 'active' },
  { id: '9',  name: 'Zain Abbas',       roll: 'PGC-CS-005', dept: 'Computer Science',  semester: 2, cgpa: 2.50, status: 'active' },
  { id: '10', name: 'Mariam Sheikh',    roll: 'PGC-CO-001', dept: 'Commerce',          semester: 4, cgpa: 3.10, status: 'active' },
];

const DEPTS = ['All', 'Computer Science', 'Business Admin', 'Pre-Engineering', 'Pre-Medical', 'Commerce'];

const AdminStudentsScreen = () => {
  const [search,   setSearch]   = useState('');
  const [selDept,  setSelDept]  = useState('All');
  const [selStatus,setSelStatus]= useState('all');

  const filtered = ALL_STUDENTS.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                        s.roll.toLowerCase().includes(search.toLowerCase());
    const matchDept   = selDept === 'All' || s.dept === selDept;
    const matchStatus = selStatus === 'all' || s.status === selStatus;
    return matchSearch && matchDept && matchStatus;
  });

  const active    = ALL_STUDENTS.filter(s => s.status === 'active').length;
  const suspended = ALL_STUDENTS.filter(s => s.status === 'suspended').length;

  const avatarColors = ['#0A4FA3','#4CAF50','#9C27B0','#FF9800','#F44336','#2196F3','#00BCD4'];

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleAction = (student: typeof ALL_STUDENTS[0], action: string) => {
    Alert.alert(action, `${action} for ${student.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Confirm', onPress: () => Alert.alert('Done', `${action} completed!`) },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Students</Text>
          <Text style={styles.subtitle}>{ALL_STUDENTS.length} total students</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => Alert.alert('Add Student', 'Student registration form coming soon!')}
        >
          <Text style={styles.addBtnText}>＋ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { lbl: 'Total',     val: ALL_STUDENTS.length, icon: '👨‍🎓', color: '#0A4FA3' },
          { lbl: 'Active',    val: active,               icon: '✅',   color: '#4CAF50' },
          { lbl: 'Suspended', val: suspended,             icon: '⛔',   color: '#F44336' },
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: s.color }]}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statVal, { color: s.color }]}>{s.val}</Text>
            <Text style={styles.statLbl}>{s.lbl}</Text>
          </View>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or roll number..."
          placeholderTextColor="#BDBDBD"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Status Filter */}
      <View style={styles.statusRow}>
        {['all', 'active', 'suspended'].map(s => (
          <TouchableOpacity
            key={s}
            style={[styles.statusChip, selStatus === s && styles.statusChipActive]}
            onPress={() => setSelStatus(s)}
          >
            <Text style={[styles.statusChipText, selStatus === s && styles.statusChipTextActive]}>
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dept Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.deptScroll}>
        {DEPTS.map(d => (
          <TouchableOpacity
            key={d}
            style={[styles.deptChip, selDept === d && styles.deptChipActive]}
            onPress={() => setSelDept(d)}
          >
            <Text style={[styles.deptChipText, selDept === d && styles.deptChipTextActive]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Count */}
      <Text style={styles.resultCount}>{filtered.length} students found</Text>

      {/* Student List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map((student, idx) => (
          <View key={student.id} style={styles.studentCard}>
            <View style={[styles.avatar, { backgroundColor: avatarColors[idx % avatarColors.length] }]}>
              <Text style={styles.avatarText}>{getInitials(student.name)}</Text>
            </View>

            <View style={styles.studentInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.studentName}>{student.name}</Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: student.status === 'active' ? '#E8F5E8' : '#FEECEC' }
                ]}>
                  <Text style={[
                    styles.statusBadgeText,
                    { color: student.status === 'active' ? '#4CAF50' : '#F44336' }
                  ]}>
                    {student.status === 'active' ? '✅ Active' : '⛔ Suspended'}
                  </Text>
                </View>
              </View>
              <Text style={styles.rollText}>{student.roll}</Text>
              <Text style={styles.deptText}>{student.dept}  •  Sem {student.semester}</Text>
              <View style={styles.metricsRow}>
                <Text style={styles.metricText}>⭐ {student.cgpa} CGPA</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.moreBtn}
              onPress={() => Alert.alert(
                student.name,
                'Select action:',
                [
                  { text: 'View Profile', onPress: () => handleAction(student, 'View Profile') },
                  { text: 'Edit Details', onPress: () => handleAction(student, 'Edit Details') },
                  { text: student.status === 'active' ? 'Suspend' : 'Activate',
                    onPress: () => handleAction(student, student.status === 'active' ? 'Suspend' : 'Activate'),
                    style: student.status === 'active' ? 'destructive' : 'default' },
                  { text: 'Cancel', style: 'cancel' },
                ]
              )}
            >
              <Text style={styles.moreBtnText}>⋮</Text>
            </TouchableOpacity>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default AdminStudentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#7B1FA2', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },
  addBtn: { backgroundColor: '#7B1FA2', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  addBtnText: { color: '#FFF', fontWeight: '800', fontSize: 14 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14, alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statVal: { fontSize: 22, fontWeight: 'bold', marginBottom: 2 },
  statLbl: { fontSize: 11, color: '#888' },

  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 12, paddingHorizontal: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E0E0E0' },
  searchIcon: { fontSize: 16, marginRight: 8, opacity: 0.5 },
  searchInput: { flex: 1, fontSize: 15, color: '#333', paddingVertical: 13 },
  clearIcon: { fontSize: 16, color: '#999', paddingLeft: 8 },

  statusRow: { flexDirection: 'row', marginBottom: 10, gap: 8 },
  statusChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD' },
  statusChipActive: { backgroundColor: '#7B1FA2', borderColor: '#7B1FA2' },
  statusChipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  statusChipTextActive: { color: '#FFF', fontWeight: '700' },

  deptScroll: { marginBottom: 10 },
  deptChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, marginRight: 8, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD' },
  deptChipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  deptChipText: { fontSize: 12, color: '#666', fontWeight: '500' },
  deptChipTextActive: { color: '#FFF', fontWeight: '700' },

  resultCount: { fontSize: 13, color: '#888', marginBottom: 12 },

  studentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 16, padding: 14, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { fontSize: 15, fontWeight: 'bold', color: '#FFF' },
  studentInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  studentName: { fontSize: 15, fontWeight: '700', color: '#333', flex: 1, marginRight: 8 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusBadgeText: { fontSize: 11, fontWeight: '700' },
  rollText: { fontSize: 12, color: '#888', marginBottom: 2 },
  deptText: { fontSize: 12, color: '#666', marginBottom: 4 },
  metricsRow: { flexDirection: 'row' },
  metricText: { fontSize: 13, color: '#555', fontWeight: '600' },
  moreBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  moreBtnText: { fontSize: 20, color: '#555', lineHeight: 22 },
});