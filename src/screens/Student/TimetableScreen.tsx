import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TIMETABLE: { [key: string]: any[] } = {
  Monday: [
    { start: '09:00 AM', end: '10:30 AM', subject: 'React Native Development', code: 'CS-401', teacher: 'Dr. Ali Ahmad',    room: 'CS-Lab-1',  type: 'Lecture', color: '#0A4FA3' },
    { start: '02:00 PM', end: '03:30 PM', subject: 'Software Engineering',      code: 'CS-302', teacher: 'Dr. Ali Ahmad',    room: 'Room-201',  type: 'Lecture', color: '#9C27B0' },
  ],
  Tuesday: [
    { start: '10:00 AM', end: '11:30 AM', subject: 'Database Systems',          code: 'CS-301', teacher: 'Prof. Hamza',     room: 'Room-101',  type: 'Lecture', color: '#4CAF50' },
    { start: '02:00 PM', end: '04:00 PM', subject: 'Database Systems',          code: 'CS-301', teacher: 'Prof. Hamza',     room: 'DB-Lab',    type: 'Lab',     color: '#4CAF50' },
  ],
  Wednesday: [
    { start: '09:00 AM', end: '10:30 AM', subject: 'React Native Development', code: 'CS-401', teacher: 'Dr. Ali Ahmad',    room: 'CS-Lab-1',  type: 'Lecture', color: '#0A4FA3' },
    { start: '11:00 AM', end: '01:00 PM', subject: 'React Native Development', code: 'CS-401', teacher: 'Dr. Ali Ahmad',    room: 'CS-Lab-2',  type: 'Lab',     color: '#0A4FA3' },
    { start: '02:00 PM', end: '03:30 PM', subject: 'Software Engineering',      code: 'CS-302', teacher: 'Dr. Ali Ahmad',    room: 'Room-201',  type: 'Lecture', color: '#9C27B0' },
  ],
  Thursday: [
    { start: '09:00 AM', end: '11:00 AM', subject: 'Data Structures',           code: 'CS-201', teacher: 'Prof. Hamza',     room: 'CS-Lab-3',  type: 'Lab',     color: '#FF9800' },
    { start: '10:00 AM', end: '11:30 AM', subject: 'Database Systems',          code: 'CS-301', teacher: 'Prof. Hamza',     room: 'Room-101',  type: 'Lecture', color: '#4CAF50' },
  ],
  Friday: [
    { start: '09:00 AM', end: '10:30 AM', subject: 'React Native Development', code: 'CS-401', teacher: 'Dr. Ali Ahmad',    room: 'CS-Lab-1',  type: 'Lecture', color: '#0A4FA3' },
    { start: '08:00 AM', end: '09:30 AM', subject: 'Data Structures',           code: 'CS-201', teacher: 'Prof. Hamza',     room: 'Room-102',  type: 'Lecture', color: '#FF9800' },
  ],
  Saturday: [],
};

const TimetableScreen = () => {
  const todayIdx = new Date().getDay() === 0 ? 5 : new Date().getDay() - 1;
  const [selectedDay, setSelectedDay] = useState(todayIdx < 6 ? todayIdx : 0);

  const schedule = TIMETABLE[DAYS[selectedDay]] ?? [];
  const totalClasses = Object.values(TIMETABLE).flat().length;

  const getTypeBg = (type: string) =>
    type === 'Lab' ? '#E8F5E8' : type === 'Lecture' ? '#E8F1FF' : '#FFF3E0';
  const getTypeFg = (type: string) =>
    type === 'Lab' ? '#4CAF50' : type === 'Lecture' ? '#0A4FA3' : '#FF9800';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Timetable</Text>
        <Text style={styles.subtitle}>Weekly class schedule  •  {totalClasses} classes/week</Text>
      </View>

      {/* Weekly dots summary */}
      <View style={styles.weekRow}>
        {DAYS.map((day, i) => {
          const count = TIMETABLE[day]?.length ?? 0;
          const isToday = i === todayIdx;
          return (
            <View key={i} style={[styles.weekDot, isToday && styles.weekDotToday]}>
              <Text style={styles.weekDayLbl}>{day.slice(0, 3)}</Text>
              <View style={[styles.countCircle, { backgroundColor: count > 0 ? '#0A4FA3' : '#EEE' }]}>
                <Text style={[styles.countText, { color: count > 0 ? '#FFF' : '#999' }]}>{count}</Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Day Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
        {DAYS.map((day, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.dayChip, selectedDay === i && styles.dayChipActive, i === todayIdx && selectedDay !== i && styles.dayChipToday]}
            onPress={() => setSelectedDay(i)}
            activeOpacity={0.8}
          >
            <Text style={[styles.dayChipText, selectedDay === i && styles.dayChipTextActive]}>
              {day}
            </Text>
            {i === todayIdx && <Text style={styles.todayLabel}> Today</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Schedule */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {schedule.length === 0 ? (
          <View style={styles.freeDay}>
            <Text style={styles.freeDayIcon}>🎉</Text>
            <Text style={styles.freeDayTitle}>No Classes!</Text>
            <Text style={styles.freeDayMsg}>Enjoy your day or catch up on assignments.</Text>
          </View>
        ) : (
          schedule.map((cls, i) => (
            <View key={i} style={[styles.classCard, { borderLeftColor: cls.color }]}>
              <View style={styles.timeCol}>
                <Text style={[styles.startTime, { color: cls.color }]}>{cls.start}</Text>
                <View style={[styles.timeLine, { backgroundColor: cls.color + '40' }]} />
                <Text style={styles.endTime}>{cls.end}</Text>
              </View>
              <View style={styles.classBody}>
                <View style={styles.classTop}>
                  <Text style={styles.subjectName} numberOfLines={1}>{cls.subject}</Text>
                  <View style={[styles.typeBadge, { backgroundColor: getTypeBg(cls.type) }]}>
                    <Text style={[styles.typeText, { color: getTypeFg(cls.type) }]}>{cls.type}</Text>
                  </View>
                </View>
                <Text style={styles.codeText}>{cls.code}</Text>
                <View style={styles.classMetaRow}>
                  <Text style={styles.classMeta}>👨‍🏫 {cls.teacher}</Text>
                  <Text style={styles.classMeta}>🏫 {cls.room}</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default TimetableScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },

  weekRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFF', borderRadius: 14, padding: 14, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  weekDot: { alignItems: 'center' },
  weekDotToday: { backgroundColor: '#E8F1FF', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  weekDayLbl: { fontSize: 11, color: '#555', fontWeight: '600', marginBottom: 4 },
  countCircle: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  countText: { fontSize: 11, fontWeight: '700' },

  dayScroll: { marginBottom: 16 },
  dayChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 8, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', flexDirection: 'row', alignItems: 'center' },
  dayChipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  dayChipToday: { borderColor: '#0A4FA3', borderWidth: 2 },
  dayChipText: { fontSize: 13, color: '#555', fontWeight: '600' },
  dayChipTextActive: { color: '#FFF' },
  todayLabel: { fontSize: 11, color: '#FFF', fontWeight: '700' },

  freeDay: { alignItems: 'center', paddingVertical: 80 },
  freeDayIcon: { fontSize: 60, marginBottom: 16 },
  freeDayTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  freeDayMsg: { fontSize: 15, color: '#888', textAlign: 'center' },

  classCard: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 12, elevation: 2, borderLeftWidth: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  timeCol: { alignItems: 'center', marginRight: 16, minWidth: 68 },
  startTime: { fontSize: 12, fontWeight: '800', marginBottom: 4 },
  timeLine: { flex: 1, width: 2, marginVertical: 4, minHeight: 16, borderRadius: 1 },
  endTime: { fontSize: 11, color: '#999', marginTop: 4 },
  classBody: { flex: 1 },
  classTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  subjectName: { fontSize: 15, fontWeight: '700', color: '#222', flex: 1, marginRight: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  typeText: { fontSize: 11, fontWeight: '700' },
  codeText: { fontSize: 12, color: '#0A4FA3', fontWeight: '600', marginBottom: 6 },
  classMetaRow: { flexDirection: 'row', gap: 12 },
  classMeta: { fontSize: 12, color: '#888' },
});