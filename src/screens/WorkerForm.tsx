import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { createWorker, updateWorker } from '../services/api';

interface Worker {
  _id?: string;
  name: string;
  phone: string;
  role: string;
}

interface WorkerFormProps {
  navigation: any;
  route: any;
}

const WorkerForm: React.FC<WorkerFormProps> = ({ navigation, route }) => {
  const [worker, setWorker] = useState<Worker>({ name: '', phone: '', role: '' });
  const [loading, setLoading] = useState(false);
  const isEdit = route.params?.worker;

  useEffect(() => {
    if (isEdit) {
      setWorker(isEdit);
    }
  }, [isEdit]);

  const handleSave = async () => {
    setLoading(true);
    try {
      if (isEdit) {
        const { _id, ...updateData } = worker;
        await updateWorker(isEdit._id, updateData);
      } else {
        await createWorker(worker);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save worker');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isEdit ? 'Edit Worker' : 'Add Worker'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={worker.name}
        onChangeText={(text) => setWorker({ ...worker, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={worker.phone}
        onChangeText={(text) => setWorker({ ...worker, phone: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Role"
        value={worker.role}
        onChangeText={(text) => setWorker({ ...worker, role: text })}
      />
      <TouchableOpacity style={[styles.saveButton, loading && styles.disabledButton]} onPress={handleSave} disabled={loading}>
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.saveButtonText}>Save</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default WorkerForm;