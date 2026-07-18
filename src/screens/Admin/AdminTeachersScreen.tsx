import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, TextInput,
} from 'react-native';

const ALL_TEACHERS = [
  { id: '1',  name: 'Dr. Ali Ahmad',     empId: 'PGC-T-001', dept: 'Computer Science',  qual: 'PhD CS',          exp: 12, courses: 4, students: 120, status: 'active',   rating: 4.8 },
  { id: '2',  name: 'Prof. Hamza Sheikh', empId: 'PGC-T-002', dept: 'Computer Science',  qual: 'MS Databases',    exp: 8,  courses: 3, students: 95,  status: 'active',   rating: 4.5 },
  { id: '3',  name: 'Ms. Sana Iqbal',    empId: 'PGC-T-003', dept: 'Business Admin',    qual: 'MBA',             exp: 5,  courses: 3, students: 80,  status: 'active',   rating: 4.2 },
  { id: '4',  name: 'Dr. Kamran Baig',   empId: 'PGC-T-004', dept: 'Pre-Medical',        qual: 'PhD Biology',     exp: 15, courses: 2, students: 60,  status: 'active',   rating: 4.7 },
  { id: '5',  name: 'Mr. Tariq Mehmood', empId: 'PGC-T-005', dept: 'Commerce',           qual: 'MCom',            exp: 6,  courses: 2, students: 70,  status: 'inactive', rating: 3.9 },
  { id: '6',  name: 'Dr. Rabia Noor',    empId: 'PGC-T-006', dept: 'Pre-Engineering',    qual: 'PhD Mathematics', exp: 10, courses: 3, students: 85,  status: 'active',   rating: 4.6 },
];

const DEPTS = ['All', 'Computer Science', 'Business Admin', 'Pre-Engineering', 'Pre-Medical', 'Commerce'];
const avatarColors = ['#0A4FA3','#4CAF50','#9C27B0','#FF9800','#F44336','#2196F3'];

const AdminTeachersScreen = () => {
  const [search,    setSearch]    = useState('');
  const [selDept,   setSelDept]   = useState('All');
  const [selStatus, setSelStatus] = useState('all');

  const filtered = ALL_TEACHERS.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
                        t.empId.toLowerCase().includes(search.toLowerCase());
    const matchDept   = selDept === 'All' || t.dept === selDept;
    const matchStatus = selStatus === 'all' || t.status === selStatus;
    return matchSearch && matchDept && matchStatus;
  });

  const active   = ALL_TEACHERS.filter(t => t.status === 'active').length;
  const avgRating = (ALL_TEACHERS.reduce((s, t) => s + t.rating, 0) / ALL_TEACHERS.length).toFixed(1);

  const getInitials = (name: string) => name.split(' ').slice(-2).map(n => n[0]).join('').toUpperCase();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Teachers</Text>
          <Text style={styles.subtitle}>{ALL_TEACHERS.length} faculty members</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => Alert.alert('Add Teacher', 'Teacher registration form coming soon!')}
        >
          <Text style={styles.addBtnText}>＋ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { lbl: 'Total',   val: ALL_TEACHERS.length, icon: '👨‍🏫', color: '#0A4FA3' },
          { lbl: 'Active',  val: active,               icon: '✅',   color: '#4CAF50' },
          { lbl: 'Avg Rating', val: avgRating,          icon: '⭐',   color: '#FF9800' },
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
          placeholder="Search by name or employee ID..."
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
        {['all', 'active', 'inactive'].map(s => (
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

      <Text style={styles.resultCount}>{filtered.length} teachers found</Text>

      {/* Teacher Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map((teacher, idx) => (
          <View key={teacher.id} style={styles.teacherCard}>
            {/* Avatar + Name */}
            <View style={styles.cardTop}>
              <View style={[styles.avatar, { backgroundColor: avatarColors[idx % avatarColors.length] }]}>
                <Text style={styles.avatarText}>{getInitials(teacher.name)}</Text>
              </View>
              <View style={styles.nameSection}>
                <Text style={styles.teacherName}>{teacher.name}</Text>
                <Text style={styles.empId}>{teacher.empId}</Text>
                <Text style={styles.qual}>{teacher.qual}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: teacher.status === 'active' ? '#E8F5E8' : '#F5F5F5' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: teacher.status === 'active' ? '#4CAF50' : '#999' }
                ]}>
                  {teacher.status === 'active' ? '✅ Active' : '⏸ Inactive'}
                </Text>
              </View>
            </View>

            {/* Dept + Exp */}
            <View style={styles.deptRow}>
              <Text style={styles.deptText}>🏫 {teacher.dept}</Text>
              <Text style={styles.expText}>⏱ {teacher.exp} yrs exp</Text>
            </View>

            {/* Metrics */}
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricVal}>{teacher.courses}</Text>
                <Text style={styles.metricLbl}>Courses</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricVal}>{teacher.students}</Text>
                <Text style={styles.metricLbl}>Students</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={[styles.metricVal, { color: '#FF9800' }]}>⭐ {teacher.rating}</Text>
                <Text style={styles.metricLbl}>Rating</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.viewBtn}
                onPress={() => Alert.alert(teacher.name, `View ${teacher.name}'s complete profile`)}
              >
                <Text style={styles.viewBtnText}>👁 View Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => Alert.alert('Edit', `Edit details for ${teacher.name}`)}
              >
                <Text style={styles.editBtnText}>✏️ Edit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default AdminTeachersScreen;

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

  teacherCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  nameSection: { flex: 1 },
  teacherName: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 2 },
  empId: { fontSize: 12, color: '#888', marginBottom: 1 },
  qual: { fontSize: 12, color: '#0A4FA3', fontWeight: '500' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '700' },

  deptRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  deptText: { fontSize: 13, color: '#555' },
  expText: { fontSize: 13, color: '#888' },

  metricsRow: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#F9F9F9', borderRadius: 12, padding: 12, marginBottom: 12 },
  metricBox: { alignItems: 'center' },
  metricVal: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 2 },
  metricLbl: { fontSize: 11, color: '#888' },

  actionRow: { flexDirection: 'row', gap: 10 },
  viewBtn: { flex: 1, backgroundColor: '#0A4FA3', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  viewBtnText: { fontSize: 13, color: '#FFF', fontWeight: '700' },
  editBtn: { flex: 1, backgroundColor: '#FFF', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1.5, borderColor: '#0A4FA3' },
  editBtnText: { fontSize: 13, color: '#0A4FA3', fontWeight: '700' },
});