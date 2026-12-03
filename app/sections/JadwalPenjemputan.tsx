import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/ThemedView';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const HalamanJadwalPenjemputan = () => {
  const router = useRouter();
  const [date, setDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const handleDateConfirm = (selectedDate) => {
    setDate(selectedDate);
    hideDatePicker();
  };

  return (
    <ImageBackground source={require("../../assets/images/bg.jpg")} style={styles.backgroundImage}>
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Jadwal Penjemputan</Text>
        </View>

        {/* Form */}
        <ScrollView contentContainerStyle={styles.formContainer}>
          {/* Alamat */}
          <Text style={styles.label}>Alamat:</Text>
          <TextInput style={styles.input} placeholder="Masukkan Tujuan Penjemputan" />

          {/* Tanggal */}
          <Text style={styles.label}>Tanggal:</Text>
          <TouchableOpacity style={styles.input} onPress={showDatePicker}>
            <Text>
              {date.toLocaleDateString('id-ID')} | {date.toLocaleTimeString('id-ID')}
            </Text>
          </TouchableOpacity>
          <DateTimePickerModal
            isVisible={isDatePickerVisible}
            mode="datetime"
            onConfirm={handleDateConfirm}
            onCancel={hideDatePicker}
          />

          {/* Informasi Pembayaran */}
          <Text style={styles.label}>Informasi Pembayaran:</Text>
          <Text style={styles.infoText}>
            Pembayaran dilakukan ketika petugas datang ke lokasi Anda dan silakan scan barcode untuk pembayaran yang akan diberikan oleh petugas. Setelah pembayaran, petugas akan mengangkut sampah Anda.
          </Text>

          {/* Tombol Selesai */}
          <TouchableOpacity onPress={() => router.push('/sections/PaketSampah')} style={styles.button}>
            <Text style={styles.buttonText}>Pemilihan Paket</Text>
          </TouchableOpacity>
        </ScrollView>
      </ThemedView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: 275,
    marginTop: 32,
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    marginTop: 250,
    alignItems: "center",
    padding: 16,
    backgroundColor: "#3B603F",
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
    textAlign: 'center',
    color: '#fff',
  },
  formContainer: {
    flexGrow: 1,
  },
  label: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    marginVertical: 8,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  infoText: {
    fontSize: 14,
    color: '#000',
    marginVertical: 8,
    padding: 4,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HalamanJadwalPenjemputan;
