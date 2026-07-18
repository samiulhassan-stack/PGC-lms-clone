import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const NoticesScreen = () => {
  const [selectedType, setSelectedType] = useState('all');

  const notices = [
    {
      id: '1',
      title: 'Mid-Term Examination Schedule Released',
      content: 'The mid-term examination schedule for all departments has been released. Please check your student portal for detailed timings and venues.',
      type: 'exam',
      publishedBy: 'Academic Office',
      publishedAt: '2026-07-05',
      attachments: ['midterm_schedule.pdf']
    },
    {
      id: '2',
      title: 'Annual Sports Day - Registration Open',
      content: 'Registration for Annual Sports Day is now open. Students can register for various events through the sports department office or online portal.',
      type: 'event',
      publishedBy: 'Sports Department',
      publishedAt: '2026-07-06',
      attachments: ['sports_day_events.pdf']
    },
    {
      id: '3',
      title: 'Library Renovation Notice',
      content: 'The main library will be closed for renovation from July 10-15. Students can access books from the auxiliary library during this period.',
      type: 'general',
      publishedBy: 'Library Administration',
      publishedAt: '2026-07-07'
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'exam': return '📝';
      case 'event': return '🎉';
      case 'academic': return '📚';
      case 'urgent': return '🚨';
      default: return '📢';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'exam': return '#FF9800';
      case 'event': return '#4CAF50';
      case 'academic': return '#2196F3';
      case 'urgent': return '#F44336';
      default: return '#0A4FA3';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const NoticeCard = ({ notice }) => (
    <View style={styles.noticeCard}>
      <View style={styles.noticeHeader}>
        <View style={[styles.typeIcon, { backgroundColor: getTypeColor(notice.type) + '20' }]}>
          <Text style={styles.icon}>{getTypeIcon(notice.type)}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.noticeTitle}>{notice.title}</Text>
          <Text style={styles.meta}>
            {notice.publishedBy} • {formatDate(notice.publishedAt)}
          </Text>
        </View>
      </View>
      
      <Text style={styles.content}>{notice.content}</Text>
      
      {notice.attachments && notice.attachments.length > 0 && (
        <View style={styles.attachments}>
          <Text style={styles.attachmentText}>
            📎 {notice.attachments.length} attachment{notice.attachments.length > 1 ? 's' : ''}
          </Text>
        </View>
      )}
    </View>
  );

  const noticeTypes = ['all', 'general', 'exam', 'event', 'academic'];

  const filteredNotices = selectedType === 'all' 
    ? notices 
    : notices.filter(notice => notice.type === selectedType);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Notices</Text>
        <Text style={styles.subtitle}>{filteredNotices.length} notices</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>Search notices...</Text>
      </View>

      {/* Type Filter */}
      <View style={styles.filterContainer}>
        {noticeTypes.map(type => (
          <TouchableOpacity
            key={type}
            style={[styles.filterChip, selectedType === type && styles.filterChipActive]}
            onPress={() => setSelectedType(type)}
          >
            <Text style={[styles.filterText, selectedType === type && styles.filterTextActive]}>
              {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notices List */}
      <ScrollView style={styles.noticesList} showsVerticalScrollIndicator={false}>
        {filteredNotices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default NoticesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 40,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0A4FA3',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    opacity: 0.6,
  },

  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
  },

  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },

  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  filterChipActive: {
    backgroundColor: '#0A4FA3',
    borderColor: '#0A4FA3',
  },

  filterText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },

  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  noticesList: {
    flex: 1,
  },

  noticeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },

  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  icon: {
    fontSize: 20,
  },

  headerText: {
    flex: 1,
  },

  noticeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  meta: {
    fontSize: 12,
    color: '#666',
  },

  content: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },

  attachments: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },

  attachmentText: {
    fontSize: 12,
    color: '#0A4FA3',
  },

  bottomSpacer: {
    height: 40,
  },
});