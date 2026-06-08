import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../styles/colors';
import { Spacing, BorderRadius, Shadow } from '../styles/spacing';
import { User, Plan } from '../types';

interface AccountCardProps {
  user: User;
  plan: Plan;
}

const AccountCard: React.FC<AccountCardProps> = ({ user, plan }) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.mobileLabel}>MY NUMBER</Text>
          <Text style={styles.mobileNumber}>{user.mobile}</Text>
        </View>
        <View style={styles.planBadge}>
          <Text style={styles.planBadgeText}>{plan.name}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>VALIDITY</Text>
          <Text style={styles.infoValue}>{plan.validity}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>DAILY LIMIT</Text>
          <Text style={styles.infoValue}>{plan.dataTotal}</Text>
        </View>
      </View>

      <View style={styles.dataSection}>
        <View style={styles.dataLabelRow}>
          <Text style={styles.dataLabel}>Data Remaining</Text>
          <Text style={styles.dataValue}>{plan.dataRemaining}</Text>
        </View>
        <View style={styles.progressBg}>
          <View
            style={[
              styles.progressFill,
              { width: `${100 - plan.dataUsedPercent}%` },
            ]}
          />
        </View>
        <Text style={styles.dataUsedText}>{plan.dataUsedPercent}% used</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.md,
    marginTop: -Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    ...Shadow.card,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  mobileLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  mobileNumber: {
    fontSize: 18,
    color: Colors.white,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  planBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  planBadgeText: {
    fontSize: 11,
    color: Colors.white,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  infoItem: {
    flex: 1,
  },
  separator: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: Spacing.md,
  },
  infoLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    color: Colors.white,
    fontWeight: '600',
  },
  dataSection: {
    marginTop: Spacing.xs,
  },
  dataLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  dataLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  dataValue: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '700',
  },
  progressBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.full,
  },
  dataUsedText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.65)',
    textAlign: 'right',
  },
});

export default AccountCard;
