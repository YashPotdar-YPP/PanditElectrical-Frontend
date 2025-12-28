import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getSites, deleteSite } from '../services/api';

interface Site {
  _id: string;
  name: string;
  location: string;
  description: string;
}

interface SiteListProps {
  navigation: any;
}

const SiteList: React.FC<SiteListProps> = ({ navigation }) => {
  const [sites, setSites] = useState<Site[]>([]);

  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      const response = await getSites();
      setSites(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch sites');
    }
  };

  const handleDelete = async (id: string) => {
    Alert.alert('Delete Site', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteSite(id);
            fetchSites();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete site');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Site }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.location}</Text>
      <Text>{item.description}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => navigation.navigate('SiteForm', { site: item })}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item._id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('SiteForm')}>
        <Text style={styles.addButtonText}>Add Site</Text>
      </TouchableOpacity>
      <FlatList
        data={sites}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  edit: {
    color: '#007bff',
  },
  delete: {
    color: '#dc3545',
  },
});

export default SiteList;