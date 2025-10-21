import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL + '/api';

export default function Home() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    if (!user) return;

    try {
      const response = await axios.get(`${API_URL}/stats/${user.id}`);
      setStats(response.data);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    {
      id: 1,
      icon: 'fitness',
      title: 'A proteína que comi hoje é suficiente?',
      gradient: ['#FF6B6B', '#FF8E53'],
    },
    {
      id: 2,
      icon: 'restaurant',
      title: 'O que posso jantar leve e nutritivo?',
      gradient: ['#4ECDC4', '#44A08D'],
    },
    {
      id: 3,
      icon: 'trending-up',
      title: 'Como atingir minha meta mais rápido?',
      gradient: ['#A8E6CF', '#56AB2F'],
    },
  ];

  const handleQuickQuestion = (question: string) => {
    router.push({
      pathname: '/(tabs)/chat',
      params: { quickQuestion: question },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá,</Text>
            <Text style={styles.userName}>{user?.name}! 👋</Text>
          </View>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🍏</Text>
          </View>
        </View>

        {/* Scanner Button */}
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push('/scan')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#1E8A3B', '#2ECC71']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.scanGradient}
          >
            <View style={styles.scanIconContainer}>
              <Ionicons name="camera" size={40} color="#FFF" />
            </View>
            <View style={styles.scanTextContainer}>
              <Text style={styles.scanTitle}>Escanear Refeição</Text>
              <Text style={styles.scanSubtitle}>
                Tire uma foto e analise os nutrientes
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Stats Today */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo de Hoje</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#1E8A3B" style={{ marginTop: 20 }} />
          ) : (
            <View style={styles.statsGrid}>
              <View style={[styles.statCard, { backgroundColor: '#FFE5E5' }]}>
                <Ionicons name="flame" size={32} color="#FF6B6B" />
                <Text style={styles.statValue}>
                  {stats?.today?.calories?.toFixed(0) || 0}
                </Text>
                <Text style={styles.statLabel}>Calorias</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="fitness" size={32} color="#2196F3" />
                <Text style={styles.statValue}>
                  {stats?.today?.protein?.toFixed(0) || 0}g
                </Text>
                <Text style={styles.statLabel}>Proteína</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: '#FFF9E6' }]}>
                <Ionicons name="nutrition" size={32} color="#FFA726" />
                <Text style={styles.statValue}>
                  {stats?.today?.carbs?.toFixed(0) || 0}g
                </Text>
                <Text style={styles.statLabel}>Carboidratos</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="water" size={32} color="#66BB6A" />
                <Text style={styles.statValue}>
                  {stats?.today?.fat?.toFixed(0) || 0}g
                </Text>
                <Text style={styles.statLabel}>Gorduras</Text>
              </View>
            </View>
          )}
        </View>

        {/* Quick Questions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Perguntas Rápidas</Text>
          {quickQuestions.map((question) => (
            <TouchableOpacity
              key={question.id}
              style={styles.questionCard}
              onPress={() => handleQuickQuestion(question.title)}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={question.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.questionGradient}
              >
                <Ionicons name={question.icon as any} size={24} color="#FFF" />
                <Text style={styles.questionText}>{question.title}</Text>
                <Ionicons name="chevron-forward" size={20} color="#FFF" />
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/(tabs)/history')}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                <Ionicons name="time" size={28} color="#2196F3" />
              </View>
              <Text style={styles.actionText}>Histórico</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/(tabs)/chat')}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#F3E5F5' }]}>
                <Ionicons name="chatbubbles" size={28} color="#9C27B0" />
              </View>
              <Text style={styles.actionText}>Chat IA</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
                <Ionicons name="person" size={28} color="#FF9800" />
              </View>
              <Text style={styles.actionText}>Perfil</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  logoCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 24,
  },
  scanButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    elevation: 5,
    shadowColor: '#1E8A3B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  scanGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  scanIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  scanTextContainer: {
    flex: 1,
  },
  scanTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  scanSubtitle: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  questionCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  questionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  questionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});
