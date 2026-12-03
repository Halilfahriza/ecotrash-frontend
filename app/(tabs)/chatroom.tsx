import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  type?: 'text' | 'options';
}

const ChatroomScreen = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hi Teman ECO! Saya ECO Digital Assistant. Saya siap membantu keluhan kamu.', sender: 'bot' },
    { id: '2', text: 'Apa yang bisa saya bantu hari ini?', sender: 'bot' },
    { id: '3', text: '', sender: 'bot', type: 'options' },
  ]);

  const handleUserChoice = (choice: string) => {
    setMessages((prevMessages) => [
      ...prevMessages.filter((msg) => msg.type !== 'options'),
      { id: Date.now().toString(), text: choice, sender: 'user' },
    ]);

    let botResponse = '';

    if (choice === 'Informasi Akun') {
      botResponse = 'Anda memilih *Informasi Akun*. Mohon tunggu, saya akan membantu dengan data akun Anda.';
    } else if (choice === 'Transaksi Gagal') {
      botResponse = 'Anda memilih *Transaksi Gagal*. Silakan ceritakan detail transaksi Anda.';
    } else if (choice === 'Bantuan Lainnya') {
      botResponse = 'Anda memilih *Bantuan Lainnya*. Beritahu saya lebih lanjut apa yang Anda butuhkan.';
    }

    setTimeout(() => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { id: (Date.now() + 1).toString(), text: botResponse, sender: 'bot' },
      ]);

      setTimeout(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { id: (Date.now() + 2).toString(), text: '', sender: 'bot', type: 'options' },
        ]);
      }, 1000);
    }, 1000);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    if (item.type === 'options') {
      return (
        <View style={styles.optionsContainer}>
          <TouchableOpacity onPress={() => handleUserChoice('Informasi Akun')}>
            <View style={[styles.messageBubble, styles.userMessage]}>
              <Text style={styles.messageText}>Informasi Akun</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleUserChoice('Transaksi Gagal')}>
            <View style={[styles.messageBubble, styles.userMessage]}>
              <Text style={styles.messageText}>Transaksi Gagal</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleUserChoice('Bantuan Lainnya')}>
            <View style={[styles.messageBubble, styles.userMessage]}>
              <Text style={styles.messageText}>Bantuan Lainnya</Text>
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View
        style={[
          styles.messageBubble,
          item.sender === 'user' ? styles.userMessage : styles.botMessage,
        ]}
      >
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ECO Digital Assistant</Text>
        <Text style={styles.headerSubtitle}>Saya siap membantu keluhan kamu</Text>
      </View>

      <View style={styles.messageContainer}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          style={styles.messageList}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'flex-start',
            paddingBottom: 20,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 5,
  },
  messageContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderRadius: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  messageList: {
    flex: 1,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#4CAF50',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f0f0f0',
  },
  messageText: {
    fontSize: 14,
    color: '#000',
  },
  optionsContainer: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
});

export default ChatroomScreen;
