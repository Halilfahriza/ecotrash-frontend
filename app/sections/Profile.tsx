import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Button, TouchableOpacity, Alert, Platform } from 'react-native';
import { useRouter } from "expo-router";
import { useNavigation } from '@react-navigation/native';
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from '@/components/ThemedText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import API_URL from '@/config/config';

const Profile = () => {
  const navigation = useNavigation();
  const [profile, setProfile] = useState({ username: '', email: '', Alamat: '', noHp: '' });
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const response = await axios.get(`${API_URL}/api/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProfile(response.data.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm("Are you sure you want to logout?");
      if (confirmed) {
        await AsyncStorage.removeItem("token");
        router.replace("/auth/WelcomeScreen");
      }
      return;
    }

    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: async () => {
            await AsyncStorage.removeItem("token");
            router.replace("/auth/WelcomeScreen");
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PROFILE</Text>
      </View>

      {/* Profile Picture */}
      <View style={styles.profilePictureContainer}>
        <Image
          source={require('../../assets/my-account-icon.png')}
          style={styles.profilePicture}
        />
      </View>

      {/* Identitas Section */}
      <View style={styles.identitasContainer}>
        <Text style={styles.sectionTitle}>Identitas</Text>
        <View style={styles.identitasBox}>
          <Text style={styles.identitasItem}>
            <Text style={styles.label}>Nama Lengkap:</Text>
            <ThemedText style={styles.infoText}>{profile.username}</ThemedText>
          </Text>
          <Text style={styles.identitasItem}>
            <Text style={styles.label}>Email: </Text>
            <ThemedText style={styles.infoText}>{profile.email}</ThemedText>
          </Text>
          <Text style={styles.identitasItem}>
            <Text style={styles.label}>Phone Number: </Text>
            <ThemedText style={styles.infoText}>{profile.noHp}</ThemedText>
          </Text>
          <Text style={styles.identitasItem}>
            <Text style={styles.label}>Alamat: </Text>
            <ThemedText style={styles.infoText}>{profile.Alamat}</ThemedText>
          </Text>
        </View>
      </View>

      <ThemedView style={styles.container}>
        <Button
          title="Logout"
          onPress={handleLogout}
        />
      </ThemedView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 18,
  },
  backButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  editIcon: {
    width: 24,
    height: 24,
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  editPhotoButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  editPhotoText: {
    color: '#fff',
    fontSize: 14,
  },
  identitasContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  identitasBox: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  identitasItem: {
    fontSize: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  bioContainer: {
    marginBottom: 16,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  username: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 14,
  },
  infoText: {
    color: '#000',
    fontWeight: 'bold',
  },
});

export default Profile;