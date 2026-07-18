import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, TextInput,
} from 'react-native';

const ANNOUNCEMENTS = [
  {
    id: '1', title: 'Mid-Term Exam Postponed', type: 'urgent',
    target: 'BSCS-6A', content: 'Mid-term exam for CS-401 is rescheduled to July 18 due to lab maintenance. Please prepare accordingly.',
    date: '2026-07-08', views: 55, isPinned: true,
  },
  {
    id: '2', title: 'Assignment Extension Granted', type: 'general',
    target: 'BSCS-6A', content: 'The deadline for "Mobile App UI Design" assignment has been extended to July 17. Submit through portal.',
    date: '2026-07-07', views: 50, isPinned: false,
  },
  {
    id: '3', title: 'Lab Session Rescheduled', type: 'academic',
    target: 'All Classes', content: 'Wednesday lab session moved to Thursday 4-6 PM due to system upgrades.',
    date: '2026-07-06', views: 72, isPinned: false,
  },
];

const TYPE_CFG: Record<string, { bg: string; fg: string; icon: string }> = {
  urgent:   { bg: '#FEECEC', fg: '#F44336', icon: '🚨' },
  academic: { bg: '#E8F1FF', fg: '#0A4FA3', icon: '📚' },
  general:  { bg: '#E8F5E8', fg: '#4CAF50', icon: '📢' },
  event:    { bg: '#FFF8E1', fg: '#FF9800', icon: '🎉' },
};

const TeacherAnnouncementsScreen = () => {
  const [showForm, setShowForm]   = useState(false);
  const [newTitle, setNewTitle]   = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType]     = useState('general');
  const [newTarget, setNewTarget] = useState('All Classes');
  const [list, setList]           = useState(ANNOUNCEMENTS);

  const handlePost = () => {
    if (!newTitle.trim() || !newContent.trim()) {
      Alert.alert('Error', 'Please fill title and content.');
      return;
    }
    const newAnn = {
      id: Date.now().toString(), title: newTitle, type: newType,
      target: newTarget, content: newContent,
      date: new Date().toISOString().split('T')[0], views: 0, isPinned: false,
    };
    setList([newAnn, ...list]);
    setNewTitle(''); setNewContent('');
    setShowForm(false);
    Alert.alert('✅ Posted', 'Announcement sent to students!');
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete', 'Remove this announcement?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setList(list.filter(a => a.id !== id)) },
    ]);
  };

  const AnnouncementCard = ({ item }: { item: typeof ANNOUNCEMENTS[0] }) => {
    const cfg = TYPE_CFG[item.type] ?? TYPE_CFG.general;
    return (
      <View style={[styles.card, item.isPinned && styles.pinnedCard]}>
        {item.isPinned && (
          <View style={styles.pinnedBadge}>
            <Text style={styles.pinnedText}>📌 Pinned</Text>
          </View>
        )}
        <View style={styles.cardHeader}>
          <View style={[styles.typeTag, { backgroundColor: cfg.bg }]}>
            <Text style={styles.typeIcon}>{cfg.icon}</Text>
            <Text style={[styles.typeText, { color: cfg.fg }]}>{item.type}</Text>
          </View>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>

        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardContent}>{item.content}</Text>

        <View style={styles.cardFooter}>
          <View style={styles.targetBadge}>
            <Text style={styles.targetText}>👥 {item.target}</Text>
          </View>
          <Text style={styles.viewsText}>👁 {item.views} views</Text>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.deleteBtn}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Announcements</Text>
          <Text style={styles.subtitle}>{list.length} announcements</Text>
        </View>
        <TouchableOpacity
          style={styles.newBtn}
          onPress={() => setShowForm(!showForm)}
          activeOpacity={0.85}
        >
          <Text style={styles.newBtnText}>{showForm ? '✕ Cancel' : '＋ Post'}</Text>
        </TouchableOpacity>
      </View>

      {/* Compose Form */}
      {showForm && (
        <View style={styles.form}>
          <Text style={styles.formTitle}>New Announcement</Text>

          <TextInput
            style={styles.inputField}
            placeholder="Announcement title…"
            value={newTitle}
            onChangeText={setNewTitle}
            placeholderTextColor="#999"
          />
          <TextInput
            style={[styles.inputField, styles.textArea]}
            placeholder="Write your message here…"
            value={newContent}
            onChangeText={setNewContent}
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />

          {/* Type Selector */}
          <Text style={styles.formLabel}>Type</Text>
          <View style={styles.selectorRow}>
            {Object.keys(TYPE_CFG).map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.selectorChip, newType === t && styles.selectorChipActive]}
                onPress={() => setNewType(t)}
              >
                <Text style={[styles.selectorText, newType === t && styles.selectorTextActive]}>
                  {TYPE_CFG[t].icon} {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Target */}
          <Text style={styles.formLabel}>Target Audience</Text>
          <View style={styles.selectorRow}>
            {['All Classes', 'BSCS-6A', 'BSCS-6B', 'BSCS-8A'].map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.selectorChip, newTarget === t && styles.selectorChipActive]}
                onPress={() => setNewTarget(t)}
              >
                <Text style={[styles.selectorText, newTarget === t && styles.selectorTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.postBtn} onPress={handlePost} activeOpacity={0.85}>
            <Text style={styles.postBtnText}>📢 Post Announcement</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Stats Row */}
      <View style={styles.statsRow}>
        {[
          { icon: '📢', lbl: 'Total',  val: list.length,                                color: '#0A4FA3' },
          { icon: '🚨', lbl: 'Urgent', val: list.filter(a => a.type === 'urgent').length, color: '#F44336' },
          { icon: '📌', lbl: 'Pinned', val: list.filter(a => a.isPinned).length,          color: '#FF9800' },
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: s.color }]}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statVal, { color: s.color }]}>{s.val}</Text>
            <Text style={styles.statLbl}>{s.lbl}</Text>
          </View>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {list.map(item => <AnnouncementCard key={item.id} item={item} />)}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherAnnouncementsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },
  newBtn: { backgroundColor: '#0A4FA3', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  newBtnText: { color: '#FFF', fontWeight: '800', fontSize: 14 },

  form: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18,
    marginBottom: 16, elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 4,
  },
  formTitle: { fontSize: 17, fontWeight: 'bold', color: '#333', marginBottom: 14 },
  inputField: {
    backgroundColor: '#F5F7FB', borderRadius: 10, paddingHorizontal: 14,
    paddingVertical: 12, fontSize: 15, color: '#333', marginBottom: 10,
    borderWidth: 1, borderColor: '#E0E0E0',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  formLabel: { fontSize: 13, fontWeight: '700', color: '#555', marginBottom: 8 },
  selectorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  selectorChip: {
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10,
    backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#DDD',
  },
  selectorChipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  selectorText: { fontSize: 12, color: '#666', fontWeight: '600' },
  selectorTextActive: { color: '#FFF' },
  postBtn: { backgroundColor: '#0A4FA3', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  postBtnText: { fontSize: 15, color: '#FFF', fontWeight: '800' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  statCard: {
    flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 12,
    alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4,
    elevation: 2,
  },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statVal: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  statLbl: { fontSize: 11, color: '#888' },

  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18,
    marginBottom: 12, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  pinnedCard: { borderWidth: 2, borderColor: '#FF9800' },
  pinnedBadge: { backgroundColor: '#FFF8E1', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 8 },
  pinnedText: { fontSize: 12, color: '#FF9800', fontWeight: '700' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  typeTag: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, gap: 4 },
  typeIcon: { fontSize: 14 },
  typeText: { fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  dateText: { fontSize: 12, color: '#999' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 6 },
  cardContent: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 12 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  targetBadge: { backgroundColor: '#E8F1FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  targetText: { fontSize: 12, color: '#0A4FA3', fontWeight: '600' },
  viewsText: { fontSize: 12, color: '#888', flex: 1 },
  deleteBtn: { fontSize: 20 },
});