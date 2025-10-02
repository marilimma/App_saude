import React, { useState, useEffect, useCallback, useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  Alert, 
  Modal, 
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
  Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../context/AuthContext'; // Verifique se o caminho está correto



if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const DoseOption = ({ icon, label, amount, isSelected, onSelect }) => (
  <TouchableOpacity 
    style={[styles.doseButton, isSelected && styles.doseButtonSelected]} 
    onPress={() => onSelect(amount)}
  >
    <Text style={styles.doseIcon}>{icon}</Text>
    <Text style={styles.doseLabel}>{label}</Text>
  </TouchableOpacity>
);

// Componente para o histórico
const RegistroItem = ({ item }) => (
  <View style={styles.logItem}>
    <Text style={styles.logIcon}>💧</Text>
    <View>
      <Text style={styles.logAmount}>{item.quantidade}ml bebidos</Text>
      <Text style={styles.logTimestamp}>{item.timestamp}</Text>
    </View>
  </View>
);

// Tela Principal
function MonitorHidrico() {
  const { user } = useContext(AuthContext);

  // Estados da aplicação
  const [progresso, setProgresso] = useState(0);
  const [objetivo, setObjetivo] = useState(3000);
  const [infoUsuario, setInfoUsuario] = useState({ peso: '', altura: '' });
  const [logDiario, setLogDiario] = useState([]);
  const [doseAtual, setDoseAtual] = useState(200);
  const [isModalConfigAberto, setIsModalConfigAberto] = useState(false);
  const [viewAtiva, setViewAtiva] = useState('principal'); // 'principal' ou 'historico'

  const dosesPredefinidas = [
    { icon: ' 🫗​', label: 'Copo 180m', amount: 200 },
    { icon: '🚰​', label: 'Copo 200ml', amount: 400 },
    { icon: '​​🥤​​​', label: 'Garrafa P', amount: 600 },
    { icon: '🍶', label: 'Garrafa G', amount: 1000 },
  ];

  const percentualAtingido = objetivo > 0 ? Math.floor((progresso / objetivo) * 100) : 0;
  const chaveStorage = user ? `dadosHidricos_usuario_${user.id}` : null;

  // Carregar dados salvos
  useEffect(() => {
    const carregarDados = async () => {
      if (!chaveStorage) return;
      try {
        const dadosJson = await AsyncStorage.getItem(chaveStorage);
        if (dadosJson) {
          const dados = JSON.parse(dadosJson);
          setProgresso(dados.progresso || 0);
          setObjetivo(dados.objetivo || 2000);
          setInfoUsuario(dados.infoUsuario || { peso: '', altura: '' });
          setLogDiario(dados.logDiario || []);
        } else {
          setIsModalConfigAberto(true); // Abre config se for o primeiro uso do usuário
        }
      } catch (err) {
        console.error("Falha ao recuperar dados de hidratação.", err);
      }
    };
    carregarDados();
  }, [chaveStorage]);

  // Salvar dados
  const salvarDados = useCallback(async () => {
    if (!chaveStorage) return;
    try {
      const dados = { progresso, objetivo, infoUsuario, logDiario };
      await AsyncStorage.setItem(chaveStorage, JSON.stringify(dados));
    } catch (err) {
      console.error("Falha ao persistir dados de hidratação.", err);
    }
  }, [progresso, objetivo, infoUsuario, logDiario, chaveStorage]);

  useEffect(() => {
    salvarDados();
  }, [salvarDados]);

  const handleDefinirObjetivo = () => {
    const pesoNum = parseFloat(infoUsuario.peso);
    if (!pesoNum || pesoNum <= 10) {
      Alert.alert('Entrada Inválida', 'Por favor, insira um peso válido para calcular a meta.');
      return;
    }
    const metaSugerida = Math.round((pesoNum * 35) / 100) * 100; // Arredonda para centena
    setObjetivo(metaSugerida);
    setIsModalConfigAberto(false);
  };

  const registrarConsumo = () => {
    if (objetivo === 0) {
      Alert.alert("Configure sua meta", "Antes de beber, por favor, configure sua meta diária.");
      setIsModalConfigAberto(true);
      return;
    }
    LayoutAnimation.easeInEaseOut();
    const novoProgresso = progresso + doseAtual;
    setProgresso(novoProgresso);

    const novoRegistro = {
      id: `reg-${Date.now()}`,
      quantidade: doseAtual,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
    setLogDiario(prevLog => [novoRegistro, ...prevLog]);
  };

  const limparProgressoDiario = () => {
    Alert.alert(
      'Zerar Progresso',
      'Você tem certeza que deseja reiniciar sua contagem de hoje?',
      [
        { text: 'Não', style: 'cancel' },
        { text: 'Sim, zerar', onPress: () => {
            LayoutAnimation.easeInEaseOut();
            setProgresso(0);
            setLogDiario([]);
          }, style: 'destructive' 
        },
      ]
    );
  };

  const renderTelaPrincipal = () => (
    <ScrollView style={styles.contentArea}>
      <View style={styles.statusCard}>
        <View style={styles.headerStatus}>
          <Text style={styles.progressoLabel}>Consumido Hoje</Text>
          <TouchableOpacity onPress={() => setIsModalConfigAberto(true)}>
            <Text style={styles.configButton}>⚙️</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.progressoValor}>{progresso}<Text style={styles.unidade}>ml</Text></Text>
        <View style={styles.barraContainer}>
          <View style={[styles.barraProgresso, { width: `${percentualAtingido}%` }]} />
        </View>
        <Text style={styles.metaLabel}>Meta: {objetivo}ml ({percentualAtingido}%)</Text>
      </View>

      <View style={styles.actionsCard}>
        <Text style={styles.cardTitle}>Adicionar Dose</Text>
        <View style={styles.dosesGrid}>
          {dosesPredefinidas.map(dose => (
            <DoseOption 
              key={dose.label}
              {...dose}
              isSelected={doseAtual === dose.amount}
              onSelect={setDoseAtual}
            />
          ))}
        </View>
        <TouchableOpacity style={styles.botaoPrincipal} onPress={registrarConsumo}>
          <Text style={styles.botaoPrincipalTexto}>Beber {doseAtual}ml</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderTelaHistorico = () => (
    <ScrollView style={styles.contentArea}>
      {logDiario.length > 0 ? (
        logDiario.map(item => <RegistroItem key={item.id} item={item} />)
      ) : (
        <View style={styles.historicoVazio}>
          <Text style={styles.historicoVazioIcon}>😴</Text>
          <Text style={styles.historicoVazioTexto}>Nenhum registro por enquanto.</Text>
        </View>
      )}
    </ScrollView>
  );

  return (
    <View style={styles.tela}>
      <View style={styles.headerApp}>
        <Text style={styles.tituloApp}>Monitor Hídrico</Text>
        <TouchableOpacity onPress={limparProgressoDiario}>
          <Text style={styles.resetIcon}>🔄</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={isModalConfigAberto}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalConfigAberto(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Definir Meta</Text>
            <Text style={styles.inputLabel}>Seu peso (kg)</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ex: 75"
              keyboardType="numeric"
              value={infoUsuario.peso}
              onChangeText={text => setInfoUsuario(prev => ({ ...prev, peso: text }))}
            />
            <Text style={styles.infoText}>Sua meta de hidratação será calculada com base no seu peso (35ml por kg).</Text>
            <TouchableOpacity style={styles.botaoSalvarModal} onPress={handleDefinirObjetivo}>
              <Text style={styles.botaoPrincipalTexto}>Salvar e Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {viewAtiva === 'principal' ? renderTelaPrincipal() : renderTelaHistorico()}

      <View style={styles.navBar}>
        <TouchableOpacity 
          style={[styles.navButton, viewAtiva === 'principal' && styles.navButtonActive]}
          onPress={() => setViewAtiva('principal')}
        >
          <Text style={styles.navText}>Principal</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navButton, viewAtiva === 'historico' && styles.navButtonActive]}
          onPress={() => setViewAtiva('historico')}
        >
          <Text style={styles.navText}>Histórico</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F4F7FC' },
  headerApp: {
    paddingTop: 50, paddingBottom: 15, paddingHorizontal: 20,
    backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 1, borderBottomColor: '#E8EDF3',
  },
  tituloApp: { fontSize: 24, fontWeight: 'bold', color: '#2C3E50' },
  resetIcon: { fontSize: 22 },
  contentArea: { flex: 1, padding: 20 },
  statusCard: {
    backgroundColor: '#FFF', borderRadius: 15, padding: 20, marginBottom: 20,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 3,
  },
  headerStatus: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressoLabel: { fontSize: 16, color: '#7F8C8D' },
  configButton: { fontSize: 20 },
  progressoValor: { fontSize: 48, fontWeight: 'bold', color: '#3498DB', marginVertical: 10 },
  unidade: { fontSize: 20, color: '#3498DB', fontWeight: 'normal' },
  barraContainer: { height: 12, backgroundColor: '#EAECEE', borderRadius: 6, overflow: 'hidden', marginTop: 5 },
  barraProgresso: { height: '100%', backgroundColor: '#3498DB', borderRadius: 6 },
  metaLabel: { textAlign: 'right', color: '#95A5A6', fontSize: 12, marginTop: 5 },
  actionsCard: { backgroundColor: '#FFF', borderRadius: 15, padding: 20 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#2C3E50', marginBottom: 15 },
  dosesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  doseButton: {
    width: '48%', backgroundColor: '#F8F9F9', borderRadius: 10, padding: 15,
    alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: '#E8EDF3',
  },
  doseButtonSelected: { backgroundColor: '#D6EAF8', borderColor: '#3498DB' },
  doseIcon: { fontSize: 24 },
  doseLabel: { fontSize: 14, color: '#34495E', marginTop: 5 },
  botaoPrincipal: {
    backgroundColor: '#2980B9', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10,
  },
  botaoPrincipalTexto: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  navBar: {
    flexDirection: 'row', height: 65, borderTopWidth: 1, borderTopColor: '#E8EDF3', backgroundColor: '#FFF',
  },
  navButton: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  navButtonActive: { borderTopWidth: 3, borderTopColor: '#3498DB' },
  navText: { fontSize: 14, color: '#7F8C8D' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContainer: {
    backgroundColor: '#FFF', padding: 25, borderTopLeftRadius: 20, borderTopRightRadius: 20,
  },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#2C3E50', marginBottom: 20 },
  inputLabel: { fontSize: 14, color: '#7F8C8D', marginBottom: 5 },
  modalInput: {
    backgroundColor: '#F4F7FC', borderWidth: 1, borderColor: '#E8EDF3',
    borderRadius: 10, padding: 15, fontSize: 16, marginBottom: 10,
  },
  infoText: { fontSize: 12, color: '#95A5A6', textAlign: 'center', marginVertical: 10 },
  botaoSalvarModal: { backgroundColor: '#27AE60', padding: 18, borderRadius: 12, alignItems: 'center' },
  logItem: {
    backgroundColor: '#FFF', padding: 15, borderRadius: 10, flexDirection: 'row',
    alignItems: 'center', marginBottom: 10,
  },
  logIcon: { fontSize: 20, marginRight: 15 },
  logAmount: { fontSize: 16, fontWeight: '500', color: '#34495E' },
  logTimestamp: { fontSize: 12, color: '#95A5A6' },
  historicoVazio: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 50 },
  historicoVazioIcon: { fontSize: 50, marginBottom: 10 },
  historicoVazioTexto: { fontSize: 16, color: '#95A5A6' },
});

export default MonitorHidrico;