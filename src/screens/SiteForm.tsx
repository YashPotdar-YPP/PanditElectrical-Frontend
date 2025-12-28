import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { createSite, updateSite } from '../services/api';

interface Site {
  _id?: string;
  name: string;
  location: string;
  description: string;
}

interface SiteFormProps {
  navigation: any;
  route: any;
}

const SiteForm: React.FC<SiteFormProps> = ({ navigation, route }) => {
  const [site, setSite] = useState<Site>({ name: '', location: '', description: '' });
  const isEdit = route.params?.site;

  useEffect(() => {
    if (isEdit) {
      setSite(isEdit);
    }
  }, [isEdit]);

  const handleSave = async () => {
    try {
      if (isEdit) {
        await updateSite(isEdit._id, site);
      } else {
        await createSite(site);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save site');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isEdit ? 'Edit Site' : 'Add Site'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={site.name}
        onChangeText={(text) => setSite({ ...site, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Location"
        value={site.location}
        onChangeText={(text) => setSite({ ...site, location: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={site.description}
        onChangeText={(text) => setSite({ ...site, description: text })}
      />
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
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
});

export default SiteForm;