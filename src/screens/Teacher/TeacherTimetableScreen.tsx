import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const TeacherTimetableScreen = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const [selectedDay, setSelectedDay] = useState(0);

  const timetable: { [key: string]: any[] } = {
    Monday: [
      { time: '09:00 AM', end: '10:30 AM', subject: 'React Native Development', class: 'BSCS-6A', room: 'CS-Lab-1', type: 'Lecture', color: '#0A4FA3' },
      { time: '02:00 PM', end: '03:30 PM', subject: 'Software Engineering',      class: 'BSCS-6B', room: 'Room-201', type: 'Lecture', color: '#4CAF50' },
    ],
    Tuesday: [
      { time: '10:00 AM', end: '12:00 PM', subject: 'Mobile App Development',    class: 'BSCS-8A', room: 'CS-Lab-3', type: 'Lab',     color: '#9C27B0' },
    ],
    Wednesday: [
      { time: '09:00 AM', end: '10:30 AM', subject: 'React Native Development',  class: 'BSCS-6A', room: 'CS-Lab-1', type: 'Lecture', color: '#0A4FA3' },
      { time: '11:00 AM', end: '01:00 PM', subject: 'React Native Development',  class: 'BSCS-6A', room: 'CS-Lab-2', type: 'Lab',     color: '#0A4FA3' },
      { time: '02:00 PM', end: '03:30 PM', subject: 'Software Engineering',      class: 'BSCS-6B', room: 'Room-201', type: 'Lecture', color: '#4CAF50' },
    ],
    Thursday: [
      { time: '10:00 AM', end: '12:00 PM', subject: 'Mobile App Development',    class: 'BSCS-8A', room: 'CS-Lab-3', type: 'Lab',     color: '#9C27B0' },
    ],
    Friday: [
      { time: '09:00 AM', end: '10:30 AM', subject: 'React Native Development',  class: 'BSCS-6A', room: 'CS-Lab-1', type: 'Lecture', color: '#0A4FA3' },
    ],
    Saturday: [
      { time: '08:00 AM', end: '09:30 AM', subject: 'Web Technologies',          class: 'BSCS-5A', room: 'Room-102', type: 'Lecture', color: '#FF9800' },
      { time: '10:00 AM', end: '11:30 AM', subject: 'Web Technologies',          class: 'BSCS-5B', room: 'Room-102', type: 'Lecture', color: '#FF9800' },
    ],
  };

  const schedule = timetable[days[selectedDay]] || [];

  const todayIdx = new Date().getDay() === 0 ? 5 : new Date().getDay() - 1;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Timetable</Text>
        <Text style={styles.subtitle}>Weekly Teaching Schedule</Text>
      </View>

      {/* Weekly Summary */}
      <View style={styles.weekSummary}>
        {days.map((day, i) => {
          const count = timetable[day]?.length || 0;
          return (
            <View key={i} style={[styles.daySummary, i === todayIdx && styles.todayHighlight]}>
              <Text style={styles.daySummaryName}>{day.slice(0, 3)}</Text>
              <View style={[styles.classCountBadge, { backgroundColor: count > 0 ? '#0A4FA3' : '#EEE' }]}>
                <Text style={[styles.classCountText, { color: count > 0 ? '#FFF' : '#999' }]}>
                  {count}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Day Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll}>
        {days.map((day, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.dayChip,
              selectedDay === i && styles.dayChipActive,
              i === todayIdx && styles.dayChipToday,
            ]}
            onPress={() => setSelectedDay(i)}
          >
            <Text style={[styles.dayChipText, selectedDay === i && styles.dayChipTextActive]}>
              {day}
            </Text>
            {i === todayIdx && (
              <View style={styles.todayDot} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Schedule */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {schedule.length === 0 ? (
          <View style={styles.freeDay}>
            <Text style={styles.freeDayIcon}>🎉</Text>
            <Text style={styles.freeDayTitle}>No Classes!</Text>
            <Text style={styles.freeDayText}>Enjoy your free day or use it for research & preparation</Text>
          </View>
        ) : (
          schedule.map((cls, i) => (
            <View key={i} style={[styles.classCard, { borderLeftColor: cls.color }]}>
              <View style={styles.timeColumn}>
                <Text style={[styles.startTime, { color: cls.color }]}>{cls.time}</Text>
                <View style={styles.timeLine} />
                <Text style={styles.endTime}>{cls.end}</Text>
              </View>

              <View style={styles.classDetails}>
                <View style={styles.classTop}>
                  <Text style={styles.subjectName}>{cls.subject}</Text>
                  <View style={[
                    styles.typeBadge,
                    { backgroundColor: cls.type === 'Lab' ? '#E8F5E8' : '#E8F1FF' }
                  ]}>
                    <Text style={[
                      styles.typeText,
                      { color: cls.type === 'Lab' ? '#4CAF50' : '#0A4FA3' }
                    ]}>
                      {cls.type}
                    </Text>
                  </View>
                </View>
                <Text style={styles.classInfo}>👥 {cls.class}  •  🏫 {cls.room}</Text>
              </View>
            </View>
          ))
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherTimetableScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  weekSummary: {
    flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 14,
    padding: 14, marginBottom: 14, justifyContent: 'space-around',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  daySummary: { alignItems: 'center', padding: 4, borderRadius: 8 },
  todayHighlight: { backgroundColor: '#E8F1FF', paddingHorizontal: 8 },
  daySummaryName: { fontSize: 11, color: '#555', fontWeight: '600', marginBottom: 4 },
  classCountBadge: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  classCountText: { fontSize: 12, fontWeight: '700' },

  dayScroll: { marginBottom: 16 },
  dayChip: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', alignItems: 'center',
  },
  dayChipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  dayChipToday: { borderColor: '#0A4FA3', borderWidth: 2 },
  dayChipText: { fontSize: 13, color: '#555', fontWeight: '600' },
  dayChipTextActive: { color: '#FFF' },
  todayDot: {
    width: 6, height: 6, borderRadius: 3, backgroundColor: '#0A4FA3', marginTop: 4,
  },

  classCard: {
    flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 16, padding: 16,
    marginBottom: 12, elevation: 2, borderLeftWidth: 5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  timeColumn: { alignItems: 'center', marginRight: 16, width: 64 },
  startTime: { fontSize: 12, fontWeight: '800' },
  timeLine: { flex: 1, width: 2, backgroundColor: '#EEE', marginVertical: 6, minHeight: 20 },
  endTime: { fontSize: 11, color: '#999' },
  classDetails: { flex: 1 },
  classTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  subjectName: { fontSize: 15, fontWeight: '700', color: '#222', flex: 1, marginRight: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  typeText: { fontSize: 11, fontWeight: '700' },
  classInfo: { fontSize: 13, color: '#888' },

  freeDay: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
  freeDayIcon: { fontSize: 64, marginBottom: 20 },
  freeDayTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  freeDayText: { fontSize: 15, color: '#888', textAlign: 'center' },
});