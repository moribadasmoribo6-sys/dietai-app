import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL + '/api';

export default function History() {
  const { user } = useAuthStore();
  const [meals, setMeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = async () => {
    if (!user) return;

    try {
      const response = await axios.get(`${API_URL}/meals/${user.id}`);
      setMeals(response.data);
    } catch (error) {
      console.error('Erro ao carregar refeições:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteMeal = async (mealId: string) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Deseja realmente excluir esta refeição?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await axios.delete(`${API_URL}/meals/${mealId}`);
              setMeals((prev) => prev.filter((m) => m.id !== mealId));
            } catch (error) {
              console.error('Erro ao excluir refeição:', error);
              Alert.alert('Erro', 'Não foi possível excluir a refeição');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "dd 'de' MMMM, HH:mm", {
        locale: ptBR,
      });
    } catch {
      return dateString;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Histórico de Refeições</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{meals.length}</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1E8A3B" />
        </View>
      ) : meals.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="restaurant-outline" size={80} color="#CCC" />
          <Text style={styles.emptyTitle}>Nenhuma refeição ainda</Text>
          <Text style={styles.emptyText}>
            Comece escaneando sua primeira refeição!
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {meals.map((meal) => (
            <View key={meal.id} style={styles.mealCard}>
              <View style={styles.mealHeader}>
                {meal.image_base64 && (
                  <Image
                    source={{
                      uri: `data:image/jpeg;base64,${meal.image_base64}`,
                    }}
                    style={styles.mealImage}
                  />
                )}
                <View style={styles.mealInfo}>
                  <Text style={styles.mealName} numberOfLines={2}>
                    {meal.meal_name}
                  </Text>
                  <Text style={styles.mealDate}>
                    {formatDate(meal.timestamp)}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteMeal(meal.id)}
                >
                  <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
                </TouchableOpacity>
              </View>

              <View style={styles.nutrientsRow}>
                <View style={styles.nutrientItem}>
                  <Ionicons name="flame" size={16} color="#FF6B6B" />
                  <Text style={styles.nutrientValue}>
                    {Math.round(meal.calories)}
                  </Text>
                  <Text style={styles.nutrientLabel}>kcal</Text>
                </View>

                <View style={styles.nutrientItem}>
                  <Ionicons name="fitness" size={16} color="#2196F3" />
                  <Text style={styles.nutrientValue}>
                    {Math.round(meal.protein)}
                  </Text>
                  <Text style={styles.nutrientLabel}>P</Text>
                </View>

                <View style={styles.nutrientItem}>
                  <Ionicons name="nutrition" size={16} color="#FFA726" />
                  <Text style={styles.nutrientValue}>
                    {Math.round(meal.carbs)}
                  </Text>
                  <Text style={styles.nutrientLabel}>C</Text>
                </View>

                <View style={styles.nutrientItem}>
                  <Ionicons name="water" size={16} color="#66BB6A" />
                  <Text style={styles.nutrientValue}>
                    {Math.round(meal.fat)}
                  </Text>
                  <Text style={styles.nutrientLabel}>G</Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerBadge: {
    backgroundColor: '#1E8A3B',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  headerBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  mealCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mealHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  mealImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  mealInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  mealName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  mealDate: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  nutrientsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  nutrientItem: {
    alignItems: 'center',
    gap: 4,
  },
  nutrientValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  nutrientLabel: {
    fontSize: 10,
    color: '#999',
  },
});
