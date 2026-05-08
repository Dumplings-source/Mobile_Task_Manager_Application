import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { initializeDatabase } from '../../lib/database';

export default function HomeScreen() {
  const router = useRouter();

  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.brandName}>TASKMANAGER</Text>
      </View>

      {/* Hero Title */}
      <Text style={styles.heroTitle}>Task{'\n'}Management</Text>

      {/* Green Feature Card */}
      <TouchableOpacity
        style={styles.featureCard}
        onPress={() => router.push('/(tabs)/task')}
        activeOpacity={0.88}
      >
        <View style={styles.cardTopRow}>
          <Ionicons name="calendar-outline" size={22} color="#fff" />
          <View style={styles.arrowBtn}>
            <Ionicons name="arrow-forward" size={16} color="#00C896" />
          </View>
        </View>

        <Text style={styles.cardTitle}>My Tasks</Text>
        <Text style={styles.cardSubtext}>Organize your daily tasks</Text>

        <View style={styles.cardFooter}>
          <Text style={styles.cardStatus}>Work in Progress</Text>
          <Ionicons name="ellipsis-horizontal" size={20} color="rgba(255,255,255,0.7)" />
        </View>
      </TouchableOpacity>

      {/* Bottom hint card */}
      <View style={styles.hintCard}>
        <Ionicons name="add-circle-outline" size={28} color="#00C896" />
        <View style={styles.hintText}>
          <Text style={styles.hintTitle}>Add a New Task</Text>
          <Text style={styles.hintSub}>Tap the Add tab below to get started</Text>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  content: {
    padding: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 36,
  },
  brandName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 52,
    fontWeight: '800',
    lineHeight: 58,
    marginBottom: 32,
    letterSpacing: -1,
  },
  featureCard: {
    backgroundColor: '#00C896',
    borderRadius: 24,
    padding: 24,
    minHeight: 210,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  arrowBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardSubtext: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    marginBottom: 28,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardStatus: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  hintCard: {
    backgroundColor: '#151515',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#222',
  },
  hintText: {
    flex: 1,
  },
  hintTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  hintSub: {
    color: '#666',
    fontSize: 13,
  },
});
