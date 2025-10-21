import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Result() {
  const params = useLocalSearchParams();
  const mealData = params.mealData ? JSON.parse(params.mealData as string) : null;

  if (!mealData) {
    return (
      <View style={styles.container}>
        <Text>Erro ao carregar dados da refeição</Text>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${mealData.meal_name}\n\nCalorias: ${mealData.calories} kcal\nProteínas: ${mealData.protein}g\nCarboidratos: ${mealData.carbs}g\nGorduras: ${mealData.fat}g\n\nRegistrado no DietAI`,
      });
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#1E8A3B" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Resultado da Análise</Text>
          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Ionicons name="share-outline" size={24} color="#1E8A3B" />
          </TouchableOpacity>
        </View>

        {/* Success Badge */}
        <View style={styles.successBadge}>
          <LinearGradient
            colors={['#1E8A3B', '#2ECC71']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successGradient}
          >
            <Ionicons name="checkmark-circle" size={60} color="#FFF" />
            <Text style={styles.successText}>Análise Concluída!</Text>
          </LinearGradient>
        </View>

        {/* Image */}
        {mealData.image_base64 && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: `data:image/jpeg;base64,${mealData.image_base64}` }}
              style={styles.image}
            />
          </View>
        )}

        {/* Meal Name */}
        <View style={styles.nameContainer}>
          <Text style={styles.mealName}>{mealData.meal_name}</Text>
          {mealData.portion && (
            <Text style={styles.portion}>{mealData.portion}</Text>
          )}
        </View>

        {/* Nutrition Facts */}
        <View style={styles.nutritionContainer}>
          <Text style={styles.sectionTitle}>Informações Nutricionais</Text>

          <View style={styles.nutritionGrid}>
            <View style={[styles.nutritionCard, { backgroundColor: '#FFE5E5' }]}>
              <Ionicons name="flame" size={32} color="#FF6B6B" />
              <Text style={styles.nutritionValue}>
                {Math.round(mealData.calories)}
              </Text>
              <Text style={styles.nutritionLabel}>Calorias</Text>
            </View>

            <View style={[styles.nutritionCard, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="fitness" size={32} color="#2196F3" />
              <Text style={styles.nutritionValue}>
                {Math.round(mealData.protein)}g
              </Text>
              <Text style={styles.nutritionLabel}>Proteína</Text>
            </View>

            <View style={[styles.nutritionCard, { backgroundColor: '#FFF9E6' }]}>
              <Ionicons name="nutrition" size={32} color="#FFA726" />
              <Text style={styles.nutritionValue}>
                {Math.round(mealData.carbs)}g
              </Text>
              <Text style={styles.nutritionLabel}>Carboidratos</Text>
            </View>

            <View style={[styles.nutritionCard, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="water" size={32} color="#66BB6A" />
              <Text style={styles.nutritionValue}>
                {Math.round(mealData.fat)}g
              </Text>
              <Text style={styles.nutritionLabel}>Gorduras</Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {mealData.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.sectionTitle}>Observações</Text>
            <View style={styles.notesCard}>
              <Ionicons name="information-circle" size={20} color="#1E8A3B" />
              <Text style={styles.notesText}>{mealData.notes}</Text>
            </View>
          </View>
        )}

        {/* Actions */}
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => router.replace('/(tabs)/home')}
        >
          <Text style={styles.doneButtonText}>Voltar ao Início</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => router.push('/(tabs)/history')}
        >
          <Text style={styles.historyButtonText}>Ver Histórico</Text>
        </TouchableOpacity>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  successBadge: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    elevation: 5,
  },
  successGradient: {
    padding: 24,
    alignItems: 'center',
  },
  successText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 12,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  nameContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    elevation: 2,
  },
  mealName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  portion: {
    fontSize: 14,
    color: '#666',
  },
  nutritionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nutritionCard: {
    flex: 1,
    minWidth: '45%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  nutritionValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  notesContainer: {
    marginBottom: 24,
  },
  notesCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    elevation: 2,
  },
  notesText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  doneButton: {
    backgroundColor: '#1E8A3B',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    elevation: 5,
    marginBottom: 12,
  },
  doneButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historyButton: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    elevation: 2,
    borderWidth: 2,
    borderColor: '#1E8A3B',
  },
  historyButtonText: {
    color: '#1E8A3B',
    fontSize: 16,
    fontWeight: '600',
  },
});
