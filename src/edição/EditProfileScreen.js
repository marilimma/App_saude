import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

const EditProfileScreen = ({ navigation }) => {
  const { user, updateUser } = useContext(AuthContext);

  const [nome, setNome] = useState(user?.nome || '');
  const [email, setEmail] = useState(user?.email || '');
  const [novaSenha, setNovaSenha] = useState('');
  const [novaFoto, setNovaFoto] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const escolherNovaFoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de permissão para acessar sua galeria.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setNovaFoto(result.assets[0]);
    }
  };

  const handleSalvar = async () => {
    if (!nome || !email) {
      Alert.alert('Erro', 'Nome e E-mail são obrigatórios.');
      return;
    }
    setIsSubmitting(true);

    const apiUrl = `http://127.0.0.1:8000/api/usuarios/${user.id}`;
    const formData = new FormData();

    formData.append('nome', nome);
    formData.append('email', email);

    if (novaSenha) formData.append('senha', novaSenha);
    if (novaFoto) {
      try {
        const response = await fetch(novaFoto.uri);
        const blob = await response.blob();
        const filename = novaFoto.uri.split('/').pop();
        formData.append('foto', blob, filename);
      } catch (e) {
        Alert.alert("Erro", "Não foi possível processar a nova imagem.");
        setIsSubmitting(false);
        return;
      }
    }

    try {
      const response = await axios.post(apiUrl, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      updateUser(response.data.usuario);
      Alert.alert('Sucesso!', 'Seu perfil foi atualizado.');
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível salvar as alterações.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fotoUrl = user?.foto ? `http://127.0.0.1:8000/storage/${user.foto}` : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity onPress={escolherNovaFoto} style={styles.imageContainer}>
          {novaFoto ? (
            <Image source={{ uri: novaFoto.uri }} style={styles.profileImage} />
          ) : fotoUrl ? (
            <Image source={{ uri: fotoUrl }} style={styles.profileImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="camera" size={40} color="#999" />
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Nome Completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>E-mail</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />

        <Text style={styles.label}>Nova Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Deixe em branco para não alterar"
          value={novaSenha}
          onChangeText={setNovaSenha}
          secureTextEntry
          placeholderTextColor="#999"
        />

        <TouchableOpacity
          style={[styles.button, isSubmitting && styles.buttonDisabled]}
          onPress={handleSalvar}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Salvar Alterações</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f6f8fa", // fundo claro, clean
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  imageContainer: {
    alignSelf: "center",
    marginBottom: 25,
    position: "relative",
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: "#4bb17b", // detalhe verde
  },
  imagePlaceholder: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#c0c0c0",
  },
  label: {
    fontSize: 15,
    color: "#2a7a53",
    marginBottom: 8,
    marginTop: 15,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#f0f3f5",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#d1d5db",
    color: "#333",
  },
  button: {
    backgroundColor: "#4bb17b",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    shadowColor: "#4bb17b",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: "#9acbb8",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});

export default EditProfileScreen;
