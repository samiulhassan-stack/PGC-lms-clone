import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

const TeacherResultsScreen = () => {
  const [selectedCourse, setSelectedCourse] = useState('CS-401');
  const [selectedExam, setSelectedExam]     = useState('Mid-Term');

  const courses = ['CS-401', 'CS-302', 'CS-450', 'CS-350'];
  const examTypes = ['Quiz-1', 'Mid-Term', 'Final', 'Assignment'];

  const results = [
    { id: '1', name: 'Hassan Ali',     roll: 'PGC-CS-001', marks: 85, grade: 'A',  gpa: 3.7 },
    { id: '2', name: 'Fatima Khan',    roll: 'PGC-CS-002', marks: 92, grade: 'A+', gpa: 4.0 },
    { id: '3', name: 'Ahmed Raza',     roll: 'PGC-CS-003', marks: 60, grade: 'B-', gpa: 2.3 },
    { id: '4', name: 'Sara Malik',     roll: 'PGC-CS-004', marks: 75, grade: 'A-', gpa: 3.3 },
    { id: '5', name: 'Omar Farooq',    roll: 'PGC-CS-005', marks: 45, grade: 'F',  gpa: 0.0 },
    { id: '6', name: 'Ayesha Tariq',   roll: 'PGC-CS-006', marks: 78, grade: 'B+', gpa: 3.0 },
  ];

  const totalMarks = 100;
  const avg = Math.round(results.reduce((sum, r) => sum + r.marks, 0) / results.length);
  const highest = Math.max(...results.map(r => r.marks));
  const lowest  = Math.min(...results.map(r => r.marks));
  const passing = results.filter(r => r.marks >= 50).length;

  const getGradeColor = (grade: string) => {
    if (['A+', 'A'].includes(grade))       return '#4CAF50';
    if (['A-', 'B+', 'B'].includes(grade)) return '#2196F3';
    if (['B-', 'C+', 'C'].includes(grade)) return '#FF9800';
    return '#F44336';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Post Results</Text>
          <Text style={styles.subtitle}>Manage exam results</Text>
        </View>
        <TouchableOpacity
          style={styles.publishBtn}
          onPress={() => Alert.alert('Publish', 'Results published to students!')}
        >
          <Text style={styles.publishBtnText}>📤 Publish</Text>
        </TouchableOpacity>
      </View>

      {/* Course Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {courses.map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.chip, selectedCourse === c && styles.chipActive]}
            onPress={() => setSelectedCourse(c)}
          >
            <Text style={[styles.chipText, selectedCourse === c && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Exam Type Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {examTypes.map(e => (
          <TouchableOpacity
            key={e}
            style={[styles.examChip, selectedExam === e && styles.examChipActive]}
            onPress={() => setSelectedExam(e)}
          >
            <Text style={[styles.examChipText, selectedExam === e && styles.examChipTextActive]}>{e}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>{selectedCourse} • {selectedExam} Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#0A4FA3' }]}>{avg}%</Text>
            <Text style={styles.summaryLabel}>Average</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#4CAF50' }]}>{highest}</Text>
            <Text style={styles.summaryLabel}>Highest</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#F44336' }]}>{lowest}</Text>
            <Text style={styles.summaryLabel}>Lowest</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#4CAF50' }]}>
              {passing}/{results.length}
            </Text>
            <Text style={styles.summaryLabel}>Passing</Text>
          </View>
        </View>
      </View>

      {/* Grade Distribution */}
      <View style={styles.distributionCard}>
        <Text style={styles.distTitle}>Grade Distribution</Text>
        {['A+', 'A', 'B+', 'B', 'C', 'F'].map(grade => {
          const count = results.filter(r => r.grade === grade).length;
          const pct = Math.round((count / results.length) * 100);
          return (
            <View key={grade} style={styles.distRow}>
              <Text style={[styles.distGrade, { color: getGradeColor(grade) }]}>{grade}</Text>
              <View style={styles.distBarBg}>
                <View style={[styles.distBarFill, { width: `${pct}%`, backgroundColor: getGradeColor(grade) }]} />
              </View>
              <Text style={styles.distCount}>{count}</Text>
            </View>
          );
        })}
      </View>

      {/* Student Results */}
      <Text style={styles.listTitle}>Student Results</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {results.map((r, i) => (
          <View key={r.id} style={styles.resultRow}>
            <Text style={styles.rankNum}>#{i + 1}</Text>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{r.name}</Text>
              <Text style={styles.rollText}>{r.roll}</Text>
            </View>
            <View style={styles.marksSection}>
              <Text style={styles.marksText}>{r.marks}/{totalMarks}</Text>
              <Text style={styles.gpaText}>GPA {r.gpa}</Text>
            </View>
            <View style={[styles.gradeBadge, { backgroundColor: getGradeColor(r.grade) }]}>
              <Text style={styles.gradeText}>{r.grade}</Text>
            </View>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherResultsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },
  publishBtn: { backgroundColor: '#4CAF50', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  publishBtnText: { color: '#FFF', fontWeight: '800', fontSize: 13 },

  chipScroll: { marginBottom: 10 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  chipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  chipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  chipTextActive: { color: '#FFF', fontWeight: '700' },

  examChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  examChipActive: { backgroundColor: '#E8F1FF', borderColor: '#0A4FA3' },
  examChipText: { fontSize: 13, color: '#666' },
  examChipTextActive: { color: '#0A4FA3', fontWeight: '700' },

  summaryCard: {
    backgroundColor: '#0A4FA3', borderRadius: 16, padding: 20,
    marginVertical: 14, elevation: 4,
    shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  summaryTitle: { color: '#FFF', fontSize: 14, marginBottom: 14, opacity: 0.9 },
  summaryGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center' },
  summaryValue: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  summaryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },

  distributionCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 16,
    marginBottom: 14, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  distTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  distRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  distGrade: { width: 28, fontSize: 13, fontWeight: '700' },
  distBarBg: { flex: 1, height: 8, backgroundColor: '#EEE', borderRadius: 4, marginHorizontal: 10 },
  distBarFill: { height: 8, borderRadius: 4 },
  distCount: { fontSize: 13, color: '#555', fontWeight: '600', width: 20, textAlign: 'right' },

  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 12 },
  resultRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 2,
  },
  rankNum: { fontSize: 14, fontWeight: '800', color: '#BDBDBD', width: 30 },
  studentInfo: { flex: 1, marginHorizontal: 8 },
  studentName: { fontSize: 15, fontWeight: '600', color: '#333' },
  rollText: { fontSize: 12, color: '#999' },
  marksSection: { alignItems: 'flex-end', marginRight: 10 },
  marksText: { fontSize: 14, fontWeight: '700', color: '#333' },
  gpaText: { fontSize: 11, color: '#888', marginTop: 2 },
  gradeBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  gradeText: { fontSize: 13, color: '#FFF', fontWeight: 'bold' },
});