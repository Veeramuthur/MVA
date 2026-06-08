import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Colors } from '../styles/colors';
import { Spacing, BorderRadius, Shadow } from '../styles/spacing';
import { PromoOffer } from '../types';

interface PromoBannerProps {
  offer: PromoOffer;
}

const PromoBanner: React.FC<PromoBannerProps> = ({ offer }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Exclusive Offers</Text>
      <View style={styles.card}>
        <View style={styles.accentBar} />
        <View style={styles.content}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{offer.badge}</Text>
          </View>
          <Text style={styles.offerTitle}>{offer.title}</Text>
          <Text style={styles.offerDesc}>{offer.description}</Text>
          <TouchableOpacity
            style={styles.ctaBtn}
            activeOpacity={0.8}
            onPress={() => Alert.alert('Offer', offer.description)}>
            <Text style={styles.ctaText}>{offer.cta} →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  card: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    flexDirection: 'row',
    ...Shadow.card,
  },
  accentBar: {
    width: 5,
    backgroundColor: Colors.primaryDark,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    zIndex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFD700',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#333',
    letterSpacing: 0.8,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  offerDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  ctaBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  decorCircle1: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: -20,
    top: -20,
  },
  decorCircle2: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.06)',
    right: 30,
    bottom: -20,
  },
});

export default PromoBanner;
