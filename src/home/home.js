

import React, { useState, useRef, useEffect, useContext, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  Animated,
  Easing,
  StyleSheet,
  Alert,
  TextInput, 
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { Dimensions } from "react-native";



const localImages = { remedio: require("../../assets/copoa.png"), /* ... */ };
const data = [ { id: "1", title: "Hidrômetro", img: localImages.remedio, screen: "Aguinha" }, /* ... */ ];
const { width, height } = Dimensions.get("window"); 

export default function Home() {
  const navigation = useNavigation();
  const { user, logout } = useContext(AuthContext);

  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [confirmLogoutVisible, setConfirmLogoutVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const animationValues = useRef(data.map(() => new Animated.Value(0))).current;


  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => setProfileModalVisible(true)} style={{ marginRight: 15 }}>
          <Ionicons name="person-circle-outline" size={32} color={darkMode ? "#fff" : "#000"} />
        </TouchableOpacity>
      ),
      headerTitle: `Bem-vindo, ${user?.nome}`,
      headerTitleStyle: { color: darkMode ? '#fff' : '#000' },
      headerStyle: { backgroundColor: darkMode ? '#1E1E1E' : '#f0f8ff' }
    });
  }, [navigation, darkMode, user]);
console.log(styles);
  useEffect(() => {
    const animations = data.map((_, index) =>
      Animated.timing(animationValues[index], {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      })
    );
    Animated.stagger(100, animations).start();
  }, []);



  const handleEditProfile = () => {
    setProfileModalVisible(false);
    navigation.navigate('EditProfile');
  };

  const handleLogout = () => {
    setProfileModalVisible(false);
    setConfirmLogoutVisible(true);
  };

  const handleDeleteAccount = () => {
    setProfileModalVisible(false);
    setDeleteModalVisible(true);
  };

  const confirmDeleteAccount = async () => {
    if (deleteConfirmationText !== 'DELETAR') {
      Alert.alert('Confirmação Incorreta', 'Você deve digitar "DELETAR" para confirmar.');
      return;
    }

    const apiUrl = `http://127.0.0.1:8000/api/usuarios/${user.id}`; // Lembre-se de usar seu IP

    try {
      await axios.delete(apiUrl );
      Alert.alert('Conta Deletada', 'Sua conta foi permanentemente deletada.');
      setDeleteModalVisible(false);
      logout();
    } catch (error) {
      console.error('Erro ao deletar conta:', error.response ? error.response.data : error.message);
      Alert.alert('Erro', 'Não foi possível deletar sua conta.');
    }
  };



  const renderItem = ({ item, index }) => {
    const translateY = animationValues[index].interpolate({ inputRange: [0, 1], outputRange: [30, 0] });
    const opacity = animationValues[index];
    return (
      <Animated.View style={{ transform: [{ translateY }], opacity, flex: 1 }}>
        <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={() => navigation.navigate(item.screen)}>
          <Image source={item.img} style={styles.cardImg} />
          <Text style={styles.cardText}>{item.title}</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.grid}
      />


      <Modal
        animationType="fade"
        transparent={true}
        visible={profileModalVisible}
        onRequestClose={() => setProfileModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPressOut={() => setProfileModalVisible(false)}>
          <View style={styles.modalView}>
            <TouchableOpacity style={styles.modalButton} onPress={handleEditProfile}>
              <Ionicons name="create-outline" size={22} color="#333" />
              <Text style={styles.modalButtonText}>Editar Perfil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={22} color="#e74c3c" />
              <Text style={[styles.modalButtonText, { color: '#e74c3c' }]}>Sair</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.modalButton} onPress={handleDeleteAccount}>
              <Ionicons name="trash-outline" size={22} color="#800000" />
              <Text style={[styles.modalButtonText, { color: '#800000' }]}>Deletar Conta</Text>

              <Image 
  source={localImages.remedio} 
  style={{ width: 200, height: 200 }} 
  resizeMode="contain" 
/>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

   
      <Modal
        animationType="fade"
        transparent={true}
        visible={confirmLogoutVisible}
        onRequestClose={() => setConfirmLogoutVisible(false)}
      >
        <View style={styles.confirmModalOverlay}>
          <View style={styles.confirmModalView}>
            <Text style={styles.confirmModalTitle}>Confirmar Saída</Text>
            <Text style={styles.confirmModalText}>Você tem certeza que deseja se desconectar?</Text>
            <View style={styles.confirmModalButtonContainer}>
              <TouchableOpacity style={[styles.confirmModalButton, styles.cancelButton]} onPress={() => setConfirmLogoutVisible(false)}>
                <Text style={[styles.confirmModalButtonText, styles.cancelButtonText]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.confirmModalButton, styles.logoutButton]} onPress={() => { setConfirmLogoutVisible(false); logout(); }}>
                <Text style={[styles.confirmModalButtonText, styles.logoutButtonText]}>Sim, Sair</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>


      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.confirmModalOverlay}>
          <View style={styles.confirmModalView}>
            <Ionicons name="warning" size={40} color="#d9534f" />
            <Text style={styles.confirmModalTitle}>Ação Irreversível!</Text>
            <Text style={styles.confirmModalText}>Para confirmar, digite <Text style={{fontWeight: 'bold'}}>DELETAR</Text> no campo abaixo.</Text>
            <TextInput
              style={styles.deleteInput}
              placeholder="DELETAR"
              value={deleteConfirmationText}
              onChangeText={setDeleteConfirmationText}
              autoCapitalize="characters"
            />
            <View style={styles.confirmModalButtonContainer}>
              <TouchableOpacity style={[styles.confirmModalButton, styles.cancelButton]} onPress={() => setDeleteModalVisible(false)}>
                <Text style={[styles.confirmModalButtonText, styles.cancelButtonText]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.confirmModalButton, styles.deleteConfirmButton, deleteConfirmationText !== 'DELETAR' && styles.buttonDisabled]}
                onPress={confirmDeleteAccount}
                disabled={deleteConfirmationText !== 'DELETAR'}
              >
                <Text style={[styles.confirmModalButtonText, styles.logoutButtonText]}>Confirmar Exclusão</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f3f8ff", 
     justifyContent: 'center', 
  alignItems: 'center',
  backgroundColor: '#f1f3f8ff'
  

  },
 
  
  voltarbtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#120202ff",
    borderRadius: 30,
    paddingVertical: 8,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    zIndex: 10,
  },
  voltarbtnTxt: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0077B6',
  },

  waterFillContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#030c15ff',
    overflow: 'hidden',
  },
  waterFillTop: {
    position: 'absolute',
    top: -50,
    left: -width / 2,
    right: -width / 2,
    height: width * 2,
    width: width * 2,
    backgroundColor: "#020508ff",
    borderRadius: width,
  },

  bubblesContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height,
    pointerEvents: 'none',
  },
  bubble: {
    position: 'absolute',
    width: 18,
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    elevation: 3,
  },

  mainContent: {
    flex: 1,
    justifyContent: 'space-between',
  },

  header: {
    marginTop: height * 0.08,
    paddingHorizontal: 25,
  },
  headerTitle: {
    fontSize: 34,
    color: '#0077B6',
    fontWeight: '400',
  },
  headerTitleBold: {
    fontSize: 34,
    color: '#023E8A',
    fontWeight: '700',
  },

  goalMarkerContainer: {
    position: 'absolute',
    top: height * 0.22,
    right: 25,
    alignItems: 'flex-end',
  },
  goalLine: {
    width: 50,
    height: 2,
    backgroundColor: '#90CAF9',
    borderStyle: 'dashed',
  },
  goalFlag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 5,
    borderColor: '#BBDEFB',
    borderWidth: 1,
  },
  goalText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1565C0',
  },

  displayContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginTop: height * 0.05,
  },
  consumedAmount: {
    fontSize: 80,
    fontWeight: '700',
    color: '#0077B6',
  },
  consumedAmountHighlight: {
    color: '#023E8A',
    textShadowColor: 'rgba(25, 118, 210, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  consumedUnit: {
    fontSize: 28,
    fontWeight: '500',
    color: '#023E8A',
    marginLeft: 6,
  },
  percentageText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    marginTop: 15,
    marginBottom: 20,
  },

  bottomControls: {
    paddingHorizontal: 25,
    paddingBottom: 35,
  },
  quickAddContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  quickAddButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 15,
    width: width * 0.25,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    elevation: 3,
  },
  quickAddButtonSelected: {
    borderColor: '#0077B6',
    borderWidth: 2,
    backgroundColor: '#E0F7FA',
    transform: [{ scale: 1.05 }],
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  quickAddImage: {
    width: 38,
    height: 38,
    marginBottom: 5,
  },
  quickAddText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0077B6',
  },
  quickAddTextSelected: {
    color: '#023E8A',
    fontWeight: '700',
  },

  mainButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#0077B6",
    borderRadius: 18,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    elevation: 6,
  },
  mainButtonHighlight: {
    backgroundColor: '#023E8A',
  },
  mainButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
  },

  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingVertical: 12,
  },
  navButton: {
    alignItems: 'center',
    flex: 1,
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: '#555',
  },
  navIcon: {
    width: 26,
    height: 26,
    marginBottom: 2,
    resizeMode: 'contain',
  },

  modalContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalView: {
    width: width * 0.9,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0077B6',
    marginBottom: 12,
  },
  modalSubtitle: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    width: '100%',
    paddingHorizontal: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: '#333',
  },
  modalButton: {
    backgroundColor: '#0077B6',
    borderRadius: 10,
    padding: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  modalButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});




