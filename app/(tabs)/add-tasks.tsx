import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { addTask } from '../../lib/database';

type TaskStatus = 'pending' | 'completed';

export default function AddTaskScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [loading, setLoading] = useState(false);

  const handleAddTask = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }
    setLoading(true);
    try {
      const result = await addTask(title, description, status);
      if (result) {
        Alert.alert('Success', 'Task added successfully', [
          {
            text: 'OK',
            onPress: () => {
              setTitle('');
              setDescription('');
              setStatus('pending');
              router.push('/(tabs)/task');
            },
          },
        ]);
      } else {
        Alert.alert('Error', 'Failed to add task');
      }
    } catch {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>New Task</Text>
          <Text style={styles.headerSub}>Add a task to your list</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Title */}
          <Text style={styles.label}>Task Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter task title"
            placeholderTextColor="#3A3A3A"
            value={title}
            onChangeText={setTitle}
            editable={!loading}
          />

          {/* Description */}
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter description (optional)"
            placeholderTextColor="#3A3A3A"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            editable={!loading}
          />

          {/* Status */}
          <Text style={styles.label}>Status</Text>
          <View style={styles.statusRow}>
            <TouchableOpacity
              style={[styles.statusOption, status === 'pending' && styles.statusOptionActive]}
              onPress={() => setStatus('pending')}
              disabled={loading}
            >
              <MaterialIcons
                name="schedule"
                size={18}
                color={status === 'pending' ? '#000' : '#555'}
              />
              <Text style={[styles.statusOptionText, status === 'pending' && styles.statusOptionTextActive]}>
                Pending
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.statusOption, status === 'completed' && styles.statusOptionActive]}
              onPress={() => setStatus('completed')}
              disabled={loading}
            >
              <MaterialIcons
                name="check-circle"
                size={18}
                color={status === 'completed' ? '#000' : '#555'}
              />
              <Text style={[styles.statusOptionText, status === 'completed' && styles.statusOptionTextActive]}>
                Completed
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveBtn, loading && styles.saveBtnDisabled]}
          onPress={handleAddTask}
          disabled={loading}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>{loading ? 'Saving...' : 'Save Task'}</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  content: { padding: 24, paddingBottom: 40 },
  header: { marginBottom: 32 },
  headerTitle: { color: '#fff', fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  headerSub: { color: '#555', fontSize: 14, marginTop: 6 },
  form: { marginBottom: 28 },
  label: { color: '#666', fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 20, textTransform: 'uppercase' },
  input: {
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: '#1E1E1E',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: '#fff',
  },
  textArea: { height: 120 },
  statusRow: { flexDirection: 'row', gap: 12 },
  statusOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  statusOptionActive: {
    backgroundColor: '#00C896',
    borderColor: '#00C896',
  },
  statusOptionText: { color: '#555', fontSize: 14, fontWeight: '600' },
  statusOptionTextActive: { color: '#000' },
  saveBtn: {
    backgroundColor: '#00C896',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { color: '#000', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
});
