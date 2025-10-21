import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL + '/api';

export default function Profile() {
  const { user, logout } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    gender: '',
    goal_weight: '',
    activity_level: 'moderate',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!user) return;

    try {
      const response = await axios.get(`${API_URL}/profile/${user.id}`);
      setProfile({
        name: response.data.name || '',
        age: response.data.age?.toString() || '',
        weight: response.data.weight?.toString() || '',
        height: response.data.height?.toString() || '',
        gender: response.data.gender || '',
        goal_weight: response.data.goal_weight?.toString() || '',
        activity_level: response.data.activity_level || 'moderate',
      });
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const updateData: any = {
        name: profile.name || undefined,
        age: profile.age ? parseInt(profile.age) : undefined,
        weight: profile.weight ? parseFloat(profile.weight) : undefined,
        height: profile.height ? parseFloat(profile.height) : undefined,
        gender: profile.gender || undefined,
        goal_weight: profile.goal_weight
          ? parseFloat(profile.goal_weight)
          : undefined,
        activity_level: profile.activity_level,
      };

      await axios.put(`${API_URL}/profile/${user.id}`, updateData);
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
      setEditing(false);
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/auth/login');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Perfil</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => (editing ? handleSave() : setEditing(true))}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#1E8A3B" />
          ) : (
            <Ionicons
              name={editing ? 'checkmark' : 'create-outline'}
              size={24}
              color="#1E8A3B"
            />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={60} color="#1E8A3B" />
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Info Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações Pessoais</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nome</Text>
            <TextInput
              style={[styles.input, !editing && styles.inputDisabled]}
              value={profile.name}
              onChangeText={(text) => setProfile({ ...profile, name: text })}
              editable={editing}
              placeholder="Seu nome"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Idade</Text>
              <TextInput
                style={[styles.input, !editing && styles.inputDisabled]}
                value={profile.age}
                onChangeText={(text) => setProfile({ ...profile, age: text })}
                editable={editing}
                placeholder="25"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Sexo</Text>
              <TextInput
                style={[styles.input, !editing && styles.inputDisabled]}
                value={profile.gender}
                onChangeText={(text) =>
                  setProfile({ ...profile, gender: text })
                }
                editable={editing}
                placeholder="M/F"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Peso (kg)</Text>
              <TextInput
                style={[styles.input, !editing && styles.inputDisabled]}
                value={profile.weight}
                onChangeText={(text) =>
                  setProfile({ ...profile, weight: text })
                }
                editable={editing}
                placeholder="70"
                placeholderTextColor="#999"
                keyboardType="decimal-pad"
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Altura (cm)</Text>
              <TextInput
                style={[styles.input, !editing && styles.inputDisabled]}
                value={profile.height}
                onChangeText={(text) =>
                  setProfile({ ...profile, height: text })
                }
                editable={editing}
                placeholder="170"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        {/* Goals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Metas</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Peso Meta (kg)</Text>
            <TextInput
              style={[styles.input, !editing && styles.inputDisabled]}
              value={profile.goal_weight}
              onChangeText={(text) =>
                setProfile({ ...profile, goal_weight: text })
              }
              editable={editing}
              placeholder="65"
              placeholderTextColor="#999"
              keyboardType="decimal-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nível de Atividade</Text>
            <View style={styles.activityButtons}>
              {[
                { value: 'low', label: 'Baixo' },
                { value: 'moderate', label: 'Moderado' },
                { value: 'high', label: 'Alto' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.activityButton,
                    profile.activity_level === option.value &&
                      styles.activityButtonActive,
                    !editing && styles.activityButtonDisabled,
                  ]}
                  onPress={() =>
                    editing &&
                    setProfile({ ...profile, activity_level: option.value })
                  }
                  disabled={!editing}
                >
                  <Text
                    style={[
                      styles.activityButtonText,
                      profile.activity_level === option.value &&
                        styles.activityButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#FF6B6B" />
          <Text style={styles.logoutText}>Sair</Text>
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
  editButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inputDisabled: {
    backgroundColor: '#F5F5F5',
    color: '#666',
  },
  activityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  activityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  activityButtonActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#1E8A3B',
  },
  activityButtonDisabled: {
    opacity: 0.6,
  },
  activityButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activityButtonTextActive: {
    color: '#1E8A3B',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FF6B6B',
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
  },
});
