import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

const TeacherAssignmentsScreen = () => {
  const [selectedTab, setSelectedTab] = useState<'active' | 'past'>('active');

  const assignments = [
    {
      id: '1', title: 'Mobile App UI Design', course: 'React Native Dev', code: 'CS-401',
      class: 'BSCS-6A', dueDate: '2026-07-15', totalMarks: 100,
      submitted: 38, total: 55, status: 'active', color: '#0A4FA3',
    },
    {
      id: '2', title: 'SDLC Documentation', course: 'Software Engineering', code: 'CS-302',
      class: 'BSCS-6B', dueDate: '2026-07-20', totalMarks: 80,
      submitted: 20, total: 45, status: 'active', color: '#4CAF50',
    },
    {
      id: '3', title: 'React Hooks Assignment', course: 'React Native Dev', code: 'CS-401',
      class: 'BSCS-6A', dueDate: '2026-07-01', totalMarks: 50,
      submitted: 55, total: 55, status: 'past', color: '#9C27B0',
    },
  ];

  const filtered = assignments.filter(a => a.status === selectedTab);

  const getDueLabel = (dateStr: string) => {
    const diff = Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
    if (diff < 0)  return { label: 'Overdue',       color: '#F44336' };
    if (diff === 0) return { label: 'Due Today',    color: '#FF9800' };
    if (diff <= 3)  return { label: `${diff}d left`, color: '#FF9800' };
    return            { label: `${diff}d left`,     color: '#4CAF50' };
  };

  const handleCreate = () =>
    Alert.alert('Create Assignment', 'Assignment creation form coming soon!');

  const handleGrade = (title: string) =>
    Alert.alert('Grade Assignment', `Open grading screen for: ${title}`);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Assignments</Text>
          <Text style={styles.subtitle}>{assignments.length} total assignments</Text>
        </View>
        <TouchableOpacity style={styles.createBtn} onPress={handleCreate}>
          <Text style={styles.createBtnText}>＋ New</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {(['active', 'past'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
              {tab === 'active' ? '🟢 Active' : '📁 Past'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map(a => {
          const due = getDueLabel(a.dueDate);
          const submissionPct = Math.round((a.submitted / a.total) * 100);

          return (
            <View key={a.id} style={[styles.card, { borderLeftColor: a.color }]}>
              <View style={styles.cardHeader}>
                <View style={[styles.codeTag, { backgroundColor: a.color + '15' }]}>
                  <Text style={[styles.codeText, { color: a.color }]}>{a.code}</Text>
                </View>
                <Text style={[styles.dueLabel, { color: due.color }]}>{due.label}</Text>
              </View>

              <Text style={styles.assignTitle}>{a.title}</Text>
              <Text style={styles.courseText}>{a.course}  •  {a.class}</Text>

              <View style={styles.infoRow}>
                <View style={styles.infoBox}>
                  <Text style={styles.infoValue}>{a.totalMarks}</Text>
                  <Text style={styles.infoLabel}>Total Marks</Text>
                </View>
                <View style={styles.infoBox}>
                  <Text style={[styles.infoValue, { color: '#4CAF50' }]}>{a.submitted}</Text>
                  <Text style={styles.infoLabel}>Submitted</Text>
                </View>
                <View style={styles.infoBox}>
                  <Text style={[styles.infoValue, { color: '#F44336' }]}>{a.total - a.submitted}</Text>
                  <Text style={styles.infoLabel}>Pending</Text>
                </View>
              </View>

              <View style={styles.progressSection}>
                <Text style={styles.progressLabel}>Submission Rate: {submissionPct}%</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${submissionPct}%`, backgroundColor: a.color }]} />
                </View>
              </View>

              <View style={styles.btnRow}>
                <TouchableOpacity style={[styles.gradeBtn, { backgroundColor: a.color }]}
                  onPress={() => handleGrade(a.title)}>
                  <Text style={styles.gradeBtnText}>📊 Grade</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.viewBtn, { borderColor: a.color }]}>
                  <Text style={[styles.viewBtnText, { color: a.color }]}>👁️ View All</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherAssignmentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },
  createBtn: { backgroundColor: '#0A4FA3', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  createBtnText: { color: '#FFF', fontWeight: '800', fontSize: 14 },

  tabRow: { flexDirection: 'row', marginBottom: 20 },
  tab: {
    flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center',
    backgroundColor: '#FFF', marginRight: 8, borderWidth: 1, borderColor: '#E0E0E0',
  },
  tabActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  tabText: { fontSize: 14, color: '#888', fontWeight: '600' },
  tabTextActive: { color: '#FFF' },

  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 16,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 3, borderLeftWidth: 5,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  codeTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  codeText: { fontSize: 12, fontWeight: '700' },
  dueLabel: { fontSize: 13, fontWeight: '700' },
  assignTitle: { fontSize: 17, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  courseText: { fontSize: 13, color: '#888', marginBottom: 14 },

  infoRow: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#F9F9F9', borderRadius: 12, padding: 12, marginBottom: 14 },
  infoBox: { alignItems: 'center' },
  infoValue: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  infoLabel: { fontSize: 11, color: '#888', marginTop: 2 },

  progressSection: { marginBottom: 14 },
  progressLabel: { fontSize: 12, color: '#666', marginBottom: 6 },
  progressBar: { height: 6, backgroundColor: '#EEE', borderRadius: 3 },
  progressFill: { height: 6, borderRadius: 3 },

  btnRow: { flexDirection: 'row', gap: 10 },
  gradeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  gradeBtnText: { fontSize: 13, color: '#FFF', fontWeight: '700' },
  viewBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', borderWidth: 2, backgroundColor: '#FFF' },
  viewBtnText: { fontSize: 13, fontWeight: '700' },
});