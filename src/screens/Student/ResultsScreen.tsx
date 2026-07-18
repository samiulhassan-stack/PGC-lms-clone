import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const RESULTS = [
  { id: '1', course: 'React Native Development', code: 'CS-401', type: 'Mid-Term',   total: 100, obtained: 85, date: '2026-06-15' },
  { id: '2', course: 'Database Systems',          code: 'CS-301', type: 'Mid-Term',   total: 100, obtained: 92, date: '2026-06-16' },
  { id: '3', course: 'Software Engineering',       code: 'CS-302', type: 'Mid-Term',   total: 100, obtained: 78, date: '2026-06-17' },
  { id: '4', course: 'Data Structures',            code: 'CS-201', type: 'Mid-Term',   total: 100, obtained: 88, date: '2026-06-18' },
  { id: '5', course: 'React Native Development',  code: 'CS-401', type: 'Quiz-1',     total: 20,  obtained: 18, date: '2026-05-10' },
  { id: '6', course: 'Database Systems',           code: 'CS-301', type: 'Assignment', total: 80,  obtained: 72, date: '2026-07-01' },
];

const getGrade = (pct: number) => {
  if (pct >= 85) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 75) return 'A-';
  if (pct >= 70) return 'B+';
  if (pct >= 65) return 'B';
  if (pct >= 60) return 'B-';
  if (pct >= 55) return 'C+';
  if (pct >= 50) return 'C';
  return 'F';
};

const getGPA = (pct: number) => {
  if (pct >= 85) return 4.0;
  if (pct >= 80) return 3.7;
  if (pct >= 75) return 3.3;
  if (pct >= 70) return 3.0;
  if (pct >= 65) return 2.7;
  if (pct >= 60) return 2.3;
  if (pct >= 55) return 2.0;
  if (pct >= 50) return 1.7;
  return 0.0;
};

const gradeColor = (grade: string) => {
  if (['A+', 'A'].includes(grade)) return '#4CAF50';
  if (['A-', 'B+', 'B'].includes(grade)) return '#2196F3';
  if (['B-', 'C+', 'C'].includes(grade)) return '#FF9800';
  return '#F44336';
};

const CGPA = 3.78;
const SEMESTERS = ['All', 'Sem 6', 'Sem 5', 'Sem 4'];
const TYPES = ['All', 'Mid-Term', 'Final', 'Quiz', 'Assignment'];

const ResultsScreen = () => {
  const [selSem,  setSelSem]  = useState('All');
  const [selType, setSelType] = useState('All');

  const filtered = RESULTS.filter(r =>
    (selType === 'All' || r.type === selType),
  );

  const avg = Math.round(filtered.reduce((s, r) => s + (r.obtained / r.total) * 100, 0) / (filtered.length || 1));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Results</Text>
        <Text style={styles.subtitle}>Academic performance overview</Text>
      </View>

      {/* CGPA Banner */}
      <View style={styles.cgpaBanner}>
        <View>
          <Text style={styles.cgpaLabel}>Cumulative GPA</Text>
          <Text style={styles.cgpaValue}>{CGPA}</Text>
          <Text style={styles.cgpaSub}>Semester 6  •  BSCS</Text>
        </View>
        <View style={styles.cgpaRight}>
          <View style={styles.cgpaBarWrap}>
            <View style={[styles.cgpaBarFill, { width: `${(CGPA / 4.0) * 100}%` }]} />
          </View>
          <Text style={styles.cgpaPct}>{((CGPA / 4.0) * 100).toFixed(0)}% of Max GPA</Text>
          <View style={styles.cgpaStars}>
            {[1, 2, 3, 4].map(i => (
              <Text key={i} style={{ fontSize: 14, opacity: i <= Math.round(CGPA) ? 1 : 0.3 }}>⭐</Text>
            ))}
          </View>
        </View>
      </View>

      {/* Summary Row */}
      <View style={styles.summaryRow}>
        {[
          { lbl: 'Avg Score', val: `${avg}%`,   color: '#0A4FA3', icon: '📊' },
          { lbl: 'Exams',     val: RESULTS.length.toString(), color: '#4CAF50', icon: '📝' },
          { lbl: 'Best',      val: `${Math.max(...RESULTS.map(r => Math.round((r.obtained / r.total) * 100)))}%`, color: '#FF9800', icon: '🏆' },
        ].map((s, i) => (
          <View key={i} style={[styles.summaryCard, { borderTopColor: s.color }]}>
            <Text style={styles.summaryIcon}>{s.icon}</Text>
            <Text style={[styles.summaryVal, { color: s.color }]}>{s.val}</Text>
            <Text style={styles.summaryLbl}>{s.lbl}</Text>
          </View>
        ))}
      </View>

      {/* Type Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {TYPES.map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.chip, selType === t && styles.chipActive]}
            onPress={() => setSelType(t)}
          >
            <Text style={[styles.chipText, selType === t && styles.chipTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map((r, i) => {
          const pct   = Math.round((r.obtained / r.total) * 100);
          const grade = getGrade(pct);
          const gpa   = getGPA(pct);
          const gc    = gradeColor(grade);
          return (
            <View key={r.id} style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <View style={styles.resultLeft}>
                  <View style={[styles.codeTag, { backgroundColor: '#E8F1FF' }]}>
                    <Text style={[styles.codeText, { color: '#0A4FA3' }]}>{r.code}</Text>
                  </View>
                  <View style={[styles.typeTag, { backgroundColor: '#F5F5F5' }]}>
                    <Text style={styles.typeText}>{r.type}</Text>
                  </View>
                </View>
                <View style={[styles.gradeBadge, { backgroundColor: gc }]}>
                  <Text style={styles.gradeText}>{grade}</Text>
                  <Text style={styles.gpaText}>{gpa.toFixed(1)}</Text>
                </View>
              </View>

              <Text style={styles.courseName}>{r.course}</Text>
              <Text style={styles.dateText}>📅 {r.date}</Text>

              <View style={styles.marksRow}>
                <View style={styles.marksBarWrap}>
                  <View style={[styles.marksBarFill, { width: `${pct}%`, backgroundColor: gc }]} />
                </View>
                <View style={styles.marksRight}>
                  <Text style={styles.marksText}>{r.obtained} / {r.total}</Text>
                  <Text style={[styles.pctText, { color: gc }]}>{pct}%</Text>
                </View>
              </View>
            </View>
          );
        })}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default ResultsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  cgpaBanner: { backgroundColor: '#0A4FA3', borderRadius: 20, padding: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, elevation: 4, shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  cgpaLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 4 },
  cgpaValue: { color: '#FFF', fontSize: 48, fontWeight: 'bold', lineHeight: 52 },
  cgpaSub: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 },
  cgpaRight: { flex: 1, marginLeft: 20 },
  cgpaBarWrap: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4, marginBottom: 6 },
  cgpaBarFill: { height: 8, backgroundColor: '#FFF', borderRadius: 4 },
  cgpaPct: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginBottom: 6 },
  cgpaStars: { flexDirection: 'row', gap: 2 },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  summaryCard: { flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14, alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  summaryIcon: { fontSize: 22, marginBottom: 4 },
  summaryVal: { fontSize: 18, fontWeight: 'bold', marginBottom: 2 },
  summaryLbl: { fontSize: 11, color: '#888' },

  chipScroll: { marginBottom: 14 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD' },
  chipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  chipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  chipTextActive: { color: '#FFF', fontWeight: '700' },

  resultCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  resultLeft: { flexDirection: 'row', gap: 8 },
  codeTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  codeText: { fontSize: 12, fontWeight: '700' },
  typeTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  typeText: { fontSize: 12, color: '#666', fontWeight: '600' },
  gradeBadge: { minWidth: 48, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, alignItems: 'center' },
  gradeText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  gpaText: { color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 1 },
  courseName: { fontSize: 16, fontWeight: '700', color: '#222', marginBottom: 4 },
  dateText: { fontSize: 12, color: '#888', marginBottom: 12 },
  marksRow: { gap: 8 },
  marksBarWrap: { height: 6, backgroundColor: '#EEE', borderRadius: 3 },
  marksBarFill: { height: 6, borderRadius: 3 },
  marksRight: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  marksText: { fontSize: 14, fontWeight: '700', color: '#333' },
  pctText: { fontSize: 14, fontWeight: '700' },
});