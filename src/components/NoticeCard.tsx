import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';
import { Notice } from '../types';

interface NoticeCardProps {
  notice: Notice;
  onPress?: () => void;
}

const NoticeCard: React.FC<NoticeCardProps> = ({ notice, onPress }) => {
  const getTypeIcon = (type: Notice['type']) => {
    switch (type) {
      case 'exam': return '📝';
      case 'event': return '🎉';
      case 'academic': return '📚';
      case 'urgent': return '🚨';
      default: return '📢';
    }
  };

  const getTypeColor = (type: Notice['type']) => {
    switch (type) {
      case 'exam': return Colors.warning;
      case 'event': return Colors.success;
      case 'academic': return Colors.info;
      case 'urgent': return Colors.error;
      default: return Colors.primary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={[styles.typeIcon, { backgroundColor: getTypeColor(notice.type) + '20' }]}>
          <Text style={styles.icon}>{getTypeIcon(notice.type)}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title} numberOfLines={2}>{notice.title}</Text>
          <Text style={styles.meta}>
            {notice.publishedBy} • {formatDate(notice.publishedAt)}
          </Text>
        </View>
      </View>
      
      <Text style={styles.content} numberOfLines={3}>
        {notice.content}
      </Text>
      
      {notice.attachments && notice.attachments.length > 0 && (
        <View style={styles.attachments}>
          <Text style={styles.attachmentText}>
            📎 {notice.attachments.length} attachment{notice.attachments.length > 1 ? 's' : ''}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default NoticeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Spacing.borderRadiusLarge,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },

  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },

  icon: {
    fontSize: 20,
  },

  headerText: {
    flex: 1,
  },

  title: {
    ...Typography.subtitle1,
    marginBottom: Spacing.xs,
  },

  meta: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },

  content: {
    ...Typography.body2,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  attachments: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },

  attachmentText: {
    ...Typography.caption,
    color: Colors.primary,
  },
});