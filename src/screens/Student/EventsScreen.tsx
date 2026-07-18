import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';

const EVENTS = [
  { id: '1', title: 'Tech Symposium 2026',      type: 'seminar',     date: '2026-07-25', time: '09:00 AM', location: 'Main Auditorium',  organizer: 'CS Department', color: '#0A4FA3', icon: '🎓', registered: false },
  { id: '2', title: 'Programming Contest',       type: 'competition', date: '2026-07-18', time: '10:00 AM', location: 'Computer Lab Block', organizer: 'CS Society',    color: '#FF9800', icon: '🏆', registered: true  },
  { id: '3', title: 'Cultural Night 2026',        type: 'social',      date: '2026-08-05', time: '06:00 PM', location: 'College Ground',    organizer: 'Student Affairs', color: '#E91E63', icon: '🎊', registered: false },
  { id: '4', title: 'AI Workshop',               type: 'workshop',    date: '2026-07-30', time: '02:00 PM', location: 'CS-Lab-1',          organizer: 'ACM Chapter',   color: '#4CAF50', icon: '🤖', registered: false },
  { id: '5', title: 'Career Fair 2026',           type: 'academic',    date: '2026-08-12', time: '10:00 AM', location: 'Sports Complex',    organizer: 'Placement Cell', color: '#9C27B0', icon: '💼', registered: false },
];

const TYPES = ['all', 'seminar', 'competition', 'social', 'workshop', 'academic'];

const EventsScreen = () => {
  const [selType, setSelType] = useState('all');
  const [registrations, setRegistrations] = useState<{ [id: string]: boolean }>(
    Object.fromEntries(EVENTS.map(e => [e.id, e.registered])),
  );

  const filtered = EVENTS.filter(e => selType === 'all' || e.type === selType);

  const daysLeft = (d: string) => {
    const diff = Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);
    if (diff < 0)  return { lbl: 'Completed', color: '#9E9E9E' };
    if (diff === 0) return { lbl: 'Today!',   color: '#F44336' };
    if (diff <= 7)  return { lbl: `${diff}d`,  color: '#FF9800' };
    return             { lbl: `${diff}d`,      color: '#4CAF50' };
  };

  const handleRegister = (event: typeof EVENTS[0]) => {
    if (registrations[event.id]) {
      Alert.alert('Cancel Registration', `Cancel registration for "${event.title}"?`, [
        { text: 'No', style: 'cancel' },
        { text: 'Cancel', style: 'destructive', onPress: () => setRegistrations(p => ({ ...p, [event.id]: false })) },
      ]);
    } else {
      Alert.alert('Register', `Register for "${event.title}"?`, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Register ✅', onPress: () => {
          setRegistrations(p => ({ ...p, [event.id]: true }));
          Alert.alert('✅ Registered!', `You're registered for ${event.title}.`);
        }},
      ]);
    }
  };

  const upcoming  = EVENTS.filter(e => new Date(e.date).getTime() >= Date.now()).length;
  const myEvents  = Object.values(registrations).filter(Boolean).length;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Events</Text>
        <Text style={styles.subtitle}>{upcoming} upcoming  •  {myEvents} registered</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { lbl: 'Total',      val: EVENTS.length,   icon: '📅', color: '#0A4FA3' },
          { lbl: 'Upcoming',   val: upcoming,          icon: '⏳', color: '#FF9800' },
          { lbl: 'Registered', val: myEvents,          icon: '✅', color: '#4CAF50' },
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: s.color }]}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statVal, { color: s.color }]}>{s.val}</Text>
            <Text style={styles.statLbl}>{s.lbl}</Text>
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
            <Text style={[styles.chipText, selType === t && styles.chipTextActive]}>
              {t === 'all' ? 'All Events' : t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Event Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map(event => {
          const cd   = daysLeft(event.date);
          const done = new Date(event.date).getTime() < Date.now();
          const reg  = registrations[event.id];

          return (
            <View key={event.id} style={[styles.eventCard, { opacity: done ? 0.6 : 1 }]}>
              {/* Coloured top strip */}
              <View style={[styles.eventStrip, { backgroundColor: event.color }]}>
                <Text style={styles.eventStripIcon}>{event.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.eventType}>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </Text>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                </View>
                <View style={[styles.cdBox, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
                  <Text style={styles.cdText}>{cd.lbl}</Text>
                </View>
              </View>

              {/* Details */}
              <View style={styles.eventBody}>
                <View style={styles.detailsRow}>
                  <Text style={styles.detail}>📅 {event.date}</Text>
                  <Text style={styles.detail}>⏰ {event.time}</Text>
                </View>
                <View style={styles.detailsRow}>
                  <Text style={styles.detail}>📍 {event.location}</Text>
                  <Text style={styles.detail}>👤 {event.organizer}</Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.regBtn,
                    { backgroundColor: reg ? '#E8F5E8' : event.color },
                  ]}
                  onPress={() => handleRegister(event)}
                  activeOpacity={0.85}
                  disabled={done}
                >
                  <Text style={[styles.regBtnText, { color: reg ? '#4CAF50' : '#FFF' }]}>
                    {done ? 'Event Ended' : reg ? '✅ Registered  •  Cancel' : '📋 Register Now'}
                  </Text>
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

export default EventsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14, alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statVal: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  statLbl: { fontSize: 11, color: '#888' },

  chipScroll: { marginBottom: 14 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD' },
  chipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  chipText: { fontSize: 12, color: '#666', fontWeight: '500' },
  chipTextActive: { color: '#FFF', fontWeight: '700' },

  eventCard: { backgroundColor: '#FFF', borderRadius: 18, marginBottom: 16, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  eventStrip: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  eventStripIcon: { fontSize: 32 },
  eventType: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  eventTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  cdBox: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, alignItems: 'center' },
  cdText: { color: '#FFF', fontSize: 13, fontWeight: '800' },

  eventBody: { padding: 16 },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  detail: { fontSize: 13, color: '#555', flex: 1 },
  regBtn: { borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 12 },
  regBtnText: { fontSize: 14, fontWeight: '800' },
});