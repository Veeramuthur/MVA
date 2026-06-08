import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Colors } from '../styles/colors';
import Header from '../components/Header';
import AccountCard from '../components/AccountCard';
import QuickActions from '../components/QuickActions';
import PromoBanner from '../components/PromoBanner';
import ServicesSection from '../components/ServicesSection';
import { userData, planData, promoOffer, quickActions, services } from '../data/dummyData';

const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <Header user={userData} />
        <AccountCard user={userData} plan={planData} />
        <QuickActions actions={quickActions} />
        <PromoBanner offer={promoOffer} />
        <ServicesSection services={services} />
        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  bottomPad: {
    height: 32,
  },
});

export default HomeScreen;
