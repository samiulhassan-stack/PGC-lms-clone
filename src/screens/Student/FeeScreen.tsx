import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';

const FEE_DATA = [
  {
    semester: 'Spring 2026',
    dueDate: '2026-07-31',
    tuition: 45000,
    library: 1500,
    lab: 3000,
    transport: 2500,
    paid: 45000,
    status: 'partial',
  },
  {
    semester: 'Fall 2025',
    dueDate: '2025-12-31',
    tuition: 45000,
    library: 1500,
    lab: 3000,
    transport: 2500,
    paid: 52000,
    status: 'paid',
  },
  {
    semester: 'Spring 2025',
    dueDate: '2025-07-31',
    tuition: 42000,
    library: 1500,
    lab: 3000,
    transport: 2500,
    paid: 49000,
    status: 'paid',
  },
];

const FeeScreen = () => {
  const [expanded, setExpanded] = useState<number | null>(0);

  const current = FEE_DATA[0];
  const total   = current.tuition + current.library + current.lab + current.transport;
  const pending = total - current.paid;

  const daysLeft = Math.ceil(
    (new Date(current.dueDate).getTime() - Date.now()) / 86400000,
  );

  const fmt = (n: number) => `Rs. ${n.toLocaleString()}`;

  const handlePay = () =>
    Alert.alert('Fee Payment', 'Online payment gateway will open.\nBank: HBL / UBL / Easypaisa / JazzCash', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Proceed', onPress: () => Alert.alert('✅', 'Payment initiated!') },
    ]);

  const StatusBadge = ({ status }: { status: string }) => {
    const cfg: Record<string, { bg: string; fg: string; label: string }> = {
      paid:    { bg: '#E8F5E8', fg: '#4CAF50', label: '✅ Paid' },
      partial: { bg: '#FFF8E1', fg: '#FF9800', label: '⚠️ Partial' },
      pending: { bg: '#FEECEC', fg: '#F44336', label: '❌ Pending' },
    };
    const c = cfg[status] ?? cfg.pending;
    return (
      <View style={[styles.badge, { backgroundColor: c.bg }]}>
        <Text style={[styles.badgeText, { color: c.fg }]}>{c.label}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Fee Management</Text>
        <Text style={styles.subtitle}>Track & pay your college fee</Text>
      </View>

      {/* Due Banner */}
      <View style={[styles.dueBanner, { backgroundColor: pending > 0 ? '#0A4FA3' : '#4CAF50' }]}>
        <View>
          <Text style={styles.dueLabel}>
            {pending > 0 ? 'Amount Due' : 'All Clear! ✅'}
          </Text>
          <Text style={styles.dueAmount}>{fmt(pending > 0 ? pending : total)}</Text>
          <Text style={styles.dueSem}>{current.semester}</Text>
        </View>
        {pending > 0 && (
          <View style={styles.dueRight}>
            <Text style={styles.daysLeft}>{daysLeft}d</Text>
            <Text style={styles.daysLabel}>days left</Text>
            <TouchableOpacity style={styles.payNowBtn} onPress={handlePay} activeOpacity={0.85}>
              <Text style={styles.payNowText}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Current Breakdown */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fee Breakdown — {current.semester}</Text>

        {[
          { label: 'Tuition Fee',   amount: current.tuition,   icon: '🎓' },
          { label: 'Library Fee',   amount: current.library,   icon: '📚' },
          { label: 'Lab Fee',       amount: current.lab,       icon: '🔬' },
          { label: 'Transport Fee', amount: current.transport, icon: '🚌' },
        ].map((row, i) => (
          <View key={i} style={styles.feeRow}>
            <Text style={styles.feeIcon}>{row.icon}</Text>
            <Text style={styles.feeLabel}>{row.label}</Text>
            <Text style={styles.feeAmt}>{fmt(row.amount)}</Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.feeRow}>
          <Text style={styles.feeIcon}>💰</Text>
          <Text style={[styles.feeLabel, { fontWeight: '700' }]}>Total</Text>
          <Text style={[styles.feeAmt, { fontWeight: '700' }]}>{fmt(total)}</Text>
        </View>
        <View style={styles.feeRow}>
          <Text style={styles.feeIcon}>✅</Text>
          <Text style={[styles.feeLabel, { color: '#4CAF50' }]}>Paid</Text>
          <Text style={[styles.feeAmt, { color: '#4CAF50' }]}>{fmt(current.paid)}</Text>
        </View>
        {pending > 0 && (
          <View style={styles.feeRow}>
            <Text style={styles.feeIcon}>⚠️</Text>
            <Text style={[styles.feeLabel, { color: '#F44336' }]}>Remaining</Text>
            <Text style={[styles.feeAmt, { color: '#F44336', fontWeight: '700' }]}>{fmt(pending)}</Text>
          </View>
        )}
      </View>

      {/* History */}
      <Text style={styles.histTitle}>Payment History</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {FEE_DATA.map((sem, i) => {
          const t = sem.tuition + sem.library + sem.lab + sem.transport;
          return (
            <TouchableOpacity
              key={i}
              style={styles.histCard}
              onPress={() => setExpanded(expanded === i ? null : i)}
              activeOpacity={0.85}
            >
              <View style={styles.histHeader}>
                <View>
                  <Text style={styles.histSem}>{sem.semester}</Text>
                  <Text style={styles.histDue}>Due: {sem.dueDate}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <StatusBadge status={sem.status} />
                  <Text style={styles.histTotal}>{fmt(t)}</Text>
                </View>
              </View>

              {expanded === i && (
                <View style={styles.histDetail}>
                  {[
                    ['Tuition', sem.tuition], ['Library', sem.library],
                    ['Lab', sem.lab], ['Transport', sem.transport],
                  ].map(([lbl, amt], j) => (
                    <View key={j} style={styles.detailRow}>
                      <Text style={styles.detailLabel}>{lbl as string}</Text>
                      <Text style={styles.detailAmt}>{fmt(amt as number)}</Text>
                    </View>
                  ))}
                  <View style={[styles.detailRow, { marginTop: 8 }]}>
                    <Text style={[styles.detailLabel, { color: '#4CAF50' }]}>Paid</Text>
                    <Text style={[styles.detailAmt, { color: '#4CAF50' }]}>{fmt(sem.paid)}</Text>
                  </View>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default FeeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  dueBanner: {
    borderRadius: 20, padding: 22, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 20, elevation: 4,
    shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25, shadowRadius: 8,
  },
  dueLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginBottom: 4 },
  dueAmount: { color: '#FFF', fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  dueSem: { color: 'rgba(255,255,255,0.75)', fontSize: 12 },
  dueRight: { alignItems: 'center' },
  daysLeft: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  daysLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginBottom: 10 },
  payNowBtn: {
    backgroundColor: '#FFF', paddingHorizontal: 18,
    paddingVertical: 9, borderRadius: 20,
  },
  payNowText: { color: '#0A4FA3', fontWeight: '800', fontSize: 13 },

  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 20,
    marginBottom: 20, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 16 },
  feeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  feeIcon: { fontSize: 20, width: 30 },
  feeLabel: { flex: 1, fontSize: 15, color: '#444' },
  feeAmt: { fontSize: 15, color: '#333' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 10 },

  histTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 14 },
  histCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18,
    marginBottom: 12, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  histHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  histSem: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 4 },
  histDue: { fontSize: 12, color: '#999' },
  histTotal: { fontSize: 14, color: '#555', fontWeight: '600', marginTop: 6 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  histDetail: {
    marginTop: 14, paddingTop: 14,
    borderTopWidth: 1, borderTopColor: '#F5F5F5',
  },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  detailLabel: { fontSize: 14, color: '#666' },
  detailAmt: { fontSize: 14, color: '#444', fontWeight: '600' },
});