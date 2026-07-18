import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';

const BOOKS = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin',  cat: 'Programming', status: 'available',  cover: '📗' },
  { id: '2', title: 'React Native in Action', author: 'Nader Dabit', cat: 'Mobile Dev', status: 'borrowed', cover: '📘', dueDate: '2026-07-20' },
  { id: '3', title: 'Database Design', author: 'C.J. Date',    cat: 'Databases',   status: 'available',  cover: '📙' },
  { id: '4', title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', cat: 'Software', status: 'available', cover: '📕' },
  { id: '5', title: 'Design Patterns', author: 'GoF',          cat: 'Architecture', status: 'reserved',  cover: '📒' },
  { id: '6', title: 'Cracking Coding Interview', author: 'G. McDowell', cat: 'Interview', status: 'available', cover: '📔' },
];

const MY_BORROWED = [
  { id: '2', title: 'React Native in Action', author: 'Nader Dabit', issueDate: '2026-07-06', dueDate: '2026-07-20', fine: 0 },
];

const LibraryScreen = () => {
  const [tab,    setTab]    = useState<'catalog' | 'borrowed' | 'history'>('catalog');
  const [search, setSearch] = useState('');
  const [selCat, setSelCat] = useState('All');

  const cats = ['All', 'Programming', 'Databases', 'Mobile Dev', 'Software', 'Architecture', 'Interview'];

  const filtered = BOOKS.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = selCat === 'All' || b.cat === selCat;
    return matchSearch && matchCat;
  });

  const daysLeft = (due: string) => {
    const d = Math.ceil((new Date(due).getTime() - Date.now()) / 86400000);
    return d;
  };

  const statusStyle = (s: string) => {
    if (s === 'available') return { bg: '#E8F5E8', fg: '#4CAF50', lbl: 'Available' };
    if (s === 'borrowed')  return { bg: '#FEECEC', fg: '#F44336', lbl: 'Borrowed'  };
    return                        { bg: '#FFF8E1', fg: '#FF9800', lbl: 'Reserved'  };
  };

  const BookCard = ({ book }: { book: typeof BOOKS[0] }) => {
    const s = statusStyle(book.status);
    return (
      <View style={styles.bookCard}>
        <Text style={styles.bookCover}>{book.cover}</Text>
        <View style={styles.bookInfo}>
          <Text style={styles.bookTitle}>{book.title}</Text>
          <Text style={styles.bookAuthor}>{book.author}</Text>
          <View style={[styles.catTag, { backgroundColor: '#E8F1FF' }]}>
            <Text style={[styles.catTagText, { color: '#0A4FA3' }]}>{book.cat}</Text>
          </View>
        </View>
        <View style={styles.bookRight}>
          <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
            <Text style={[styles.statusText, { color: s.fg }]}>{s.lbl}</Text>
          </View>
          {book.status === 'available' && (
            <TouchableOpacity
              style={styles.reserveBtn}
              onPress={() => Alert.alert('Reserve', `"${book.title}" reserved!\nCollect from counter in 24 hrs.`)}
              activeOpacity={0.85}
            >
              <Text style={styles.reserveText}>Reserve</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const BorrowedCard = ({ item }: { item: typeof MY_BORROWED[0] }) => {
    const days = daysLeft(item.dueDate);
    const isOverdue = days < 0;
    const fine = isOverdue ? Math.abs(days) * 10 : 0;

    return (
      <View style={[styles.borrowCard, { borderLeftColor: isOverdue ? '#F44336' : '#4CAF50' }]}>
        <View style={styles.borrowHeader}>
          <Text style={styles.borrowTitle}>{item.title}</Text>
          {isOverdue ? (
            <View style={styles.overdueTag}>
              <Text style={styles.overdueText}>Overdue</Text>
            </View>
          ) : (
            <View style={styles.onTimeTag}>
              <Text style={styles.onTimeText}>{days}d left</Text>
            </View>
          )}
        </View>
        <Text style={styles.borrowAuthor}>{item.author}</Text>
        <View style={styles.borrowDates}>
          <Text style={styles.borrowDate}>📅 Issued: {item.issueDate}</Text>
          <Text style={[styles.borrowDate, { color: isOverdue ? '#F44336' : '#333' }]}>
            ⏰ Due: {item.dueDate}
          </Text>
        </View>
        {isOverdue && (
          <View style={styles.fineRow}>
            <Text style={styles.fineText}>Fine: Rs. {fine}  (Rs.10/day)</Text>
            <TouchableOpacity
              style={styles.payFineBtn}
              onPress={() => Alert.alert('Pay Fine', `Pay Rs. ${fine} fine?`)}
            >
              <Text style={styles.payFineText}>Pay Fine</Text>
            </TouchableOpacity>
          </View>
        )}
        <TouchableOpacity
          style={styles.renewBtn}
          onPress={() => Alert.alert('Renew', `"${item.title}" renewed for 14 more days!`)}
          activeOpacity={0.85}
        >
          <Text style={styles.renewText}>🔄 Renew</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.subtitle}>Punjab College Library</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { lbl: 'Total Books', val: '12,400', icon: '📚', color: '#0A4FA3' },
          { lbl: 'Borrowed',    val: MY_BORROWED.length.toString(), icon: '📖', color: '#FF9800' },
          { lbl: 'Available',   val: BOOKS.filter(b => b.status === 'available').length.toString(), icon: '✅', color: '#4CAF50' },
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: s.color }]}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statVal, { color: s.color }]}>{s.val}</Text>
            <Text style={styles.statLbl}>{s.lbl}</Text>
          </View>
        ))}
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {(['catalog', 'borrowed', 'history'] as const).map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === 'catalog' ? '📚 Catalog' : t === 'borrowed' ? '📖 Borrowed' : '📋 History'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'catalog' && (
        <>
          {/* Search */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>Search books or authors…</Text>
          </View>

          {/* Category Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {cats.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.catChip, selCat === c && styles.catChipActive]}
                onPress={() => setSelCat(c)}
              >
                <Text style={[styles.catChipText, selCat === c && styles.catChipTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView showsVerticalScrollIndicator={false}>
            {filtered.map(b => <BookCard key={b.id} book={b} />)}
            <View style={{ height: 40 }} />
          </ScrollView>
        </>
      )}

      {tab === 'borrowed' && (
        <ScrollView showsVerticalScrollIndicator={false}>
          {MY_BORROWED.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyTitle}>No Borrowed Books</Text>
            </View>
          ) : (
            MY_BORROWED.map(b => <BorrowedCard key={b.id} item={b} />)
          )}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}

      {tab === 'history' && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>Borrow History</Text>
          <Text style={styles.emptyMsg}>Your complete borrowing history will appear here.</Text>
        </View>
      )}
    </View>
  );
};

export default LibraryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  statCard: {
    flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14,
    alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statVal: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  statLbl: { fontSize: 11, color: '#888', textAlign: 'center' },

  tabRow: { flexDirection: 'row', marginBottom: 14 },
  tabBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center',
    backgroundColor: '#FFF', marginRight: 6, borderWidth: 1, borderColor: '#E0E0E0',
  },
  tabBtnActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  tabText: { fontSize: 12, color: '#888', fontWeight: '600' },
  tabTextActive: { color: '#FFF' },

  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12,
    marginBottom: 12, borderWidth: 1, borderColor: '#E0E0E0',
  },
  searchIcon: { fontSize: 16, marginRight: 8, opacity: 0.6 },
  searchPlaceholder: { fontSize: 15, color: '#999' },

  catScroll: { marginBottom: 14 },
  catChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  catChipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  catChipText: { fontSize: 12, color: '#666', fontWeight: '500' },
  catChipTextActive: { color: '#FFF', fontWeight: '700' },

  bookCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  bookCover: { fontSize: 36, marginRight: 14 },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 2 },
  bookAuthor: { fontSize: 12, color: '#888', marginBottom: 6 },
  catTag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  catTagText: { fontSize: 11, fontWeight: '600' },
  bookRight: { alignItems: 'flex-end', gap: 8 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '700' },
  reserveBtn: {
    backgroundColor: '#0A4FA3', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8,
  },
  reserveText: { fontSize: 12, color: '#FFF', fontWeight: '700' },

  borrowCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18,
    marginBottom: 12, elevation: 2, borderLeftWidth: 5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  borrowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  borrowTitle: { fontSize: 16, fontWeight: '700', color: '#333', flex: 1, marginRight: 8 },
  overdueTag: { backgroundColor: '#FEECEC', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  overdueText: { fontSize: 12, color: '#F44336', fontWeight: '700' },
  onTimeTag: { backgroundColor: '#E8F5E8', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  onTimeText: { fontSize: 12, color: '#4CAF50', fontWeight: '700' },
  borrowAuthor: { fontSize: 13, color: '#888', marginBottom: 10 },
  borrowDates: { gap: 4, marginBottom: 10 },
  borrowDate: { fontSize: 13, color: '#555' },
  fineRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, backgroundColor: '#FEECEC', borderRadius: 10, padding: 10 },
  fineText: { fontSize: 13, color: '#F44336', fontWeight: '600' },
  payFineBtn: { backgroundColor: '#F44336', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  payFineText: { fontSize: 12, color: '#FFF', fontWeight: '700' },
  renewBtn: { backgroundColor: '#E8F1FF', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  renewText: { fontSize: 14, color: '#0A4FA3', fontWeight: '700' },

  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  emptyMsg: { fontSize: 14, color: '#888', textAlign: 'center' },
});