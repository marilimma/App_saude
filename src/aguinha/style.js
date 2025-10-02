import { StyleSheet, Dimensions } from "react-native";
const { width, height } = Dimensions.get("window");

export default StyleSheet.create({
  // === Container principal ===
  container: {
    flex: 1,
    backgroundColor: "#022C2C", // fundo mais escuro, teal elegante
  },

  voltarbtn: {
    position: "absolute",
    top: 20,
    left: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#036666", // botão verde-água
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    zIndex: 10,
  },
  voltarbtnTxt: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff", // branco para contraste
  },

  // === Animação de água ===
  waterFillContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#0D7377", // verde-água mais escuro
    overflow: "hidden",
  },
  waterFillTop: {
    position: "absolute",
    top: -50,
    left: -width / 2,
    right: -width / 2,
    height: width * 2,
    width: width * 2,
    backgroundColor: "#14FFEC", // azul neon de contraste
    borderRadius: width,
  },

  // === Conteúdo principal ===
  mainContent: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    marginTop: height * 0.1,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "300",
    color: "#E0F7FA", // texto claro
  },
  headerTitleBold: {
    fontSize: 34,
    fontWeight: "900",
    color: "#14FFEC", // destaque neon
  },

  // === Meta ===
  goalMarkerContainer: {
    marginTop: 20,
    alignSelf: "flex-end",
    marginRight: 20,
  },
  goalLine: {
    width: 60,
    height: 2,
    borderStyle: "dashed",
    backgroundColor: "#14FFEC",
  },
  goalFlag: {
    marginTop: 6,
    backgroundColor: "#03312E",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#14FFEC",
  },
  goalText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#14FFEC",
  },

  // === Display consumo ===
  displayContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginTop: 30,
  },
  consumedAmount: {
    fontSize: 80,
    fontWeight: "900",
    color: "#14FFEC",
  },
  consumedUnit: {
    fontSize: 22,
    marginLeft: 6,
    color: "#B2DFDB",
  },
  percentageText: {
    textAlign: "center",
    fontSize: 18,
    marginTop: 10,
    color: "#E0F7FA",
  },

  // === Recipientes ===
  bottomControls: {
    paddingHorizontal: 24,
    paddingBottom: 30,
  },
  quickAddContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  quickAddButton: {
    alignItems: "center",
    backgroundColor: "#03312E",
    borderRadius: 16,
    paddingVertical: 12,
    width: width * 0.25,
    borderWidth: 1,
    borderColor: "#14FFEC",
    elevation: 2,
  },
  quickAddButtonSelected: {
    borderColor: "#fff",
    backgroundColor: "#14FFEC",
    transform: [{ scale: 1.05 }],
    shadowColor: "#14FFEC",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 6,
  },
  quickAddImage: {
    width: 36,
    height: 36,
    marginBottom: 6,
    tintColor: "#fff",
  },
  quickAddText: {
    fontSize: 13,
    color: "#E0F7FA",
  },
  quickAddTextSelected: {
    color: "#022C2C",
    fontWeight: "700",
  },

  // === Botão principal ===
  mainButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#14FFEC",
    borderRadius: 14,
    paddingVertical: 14,
    shadowColor: "#14FFEC",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  mainButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#022C2C",
    letterSpacing: 1,
  },

  // === Modal ===
  modalContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalView: {
    width: width * 0.9,
    backgroundColor: "#022C2C",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    elevation: 10,
    borderWidth: 2,
    borderColor: "#14FFEC",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#14FFEC",
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 15,
    color: "#E0F7FA",
    textAlign: "center",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#03312E",
    borderRadius: 12,
    width: "100%",
    paddingHorizontal: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#14FFEC",
  },
  inputIcon: {
    width: 22,
    height: 22,
    margin: 12,
    tintColor: "#14FFEC",
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: "#fff",
  },
  modalButton: {
    marginTop: 12,
    backgroundColor: "#14FFEC",
    paddingVertical: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  modalButtonText: {
    color: "#022C2C",
    fontSize: 16,
    fontWeight: "700",
  },

  // === Histórico ===
  historicoContainer: {
    flex: 1,
    backgroundColor: "#022C2C",
    padding: 20,
  },
  historicoTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#14FFEC",
    textAlign: "center",
    marginBottom: 20,
  },
  historicoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#03312E",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#14FFEC",
  },
  historicoImagem: {
    width: 30,
    height: 30,
    tintColor: "#14FFEC",
  },
  historicoDetalhes: {
    marginLeft: 12,
  },
  historicoQuantidade: {
    fontSize: 16,
    fontWeight: "700",
    color: "#E0F7FA",
  },
  historicoTimestamp: {
    fontSize: 13,
    color: "#B2DFDB",
  },
  historicoVazio: {
    marginTop: 40,
    textAlign: "center",
    fontSize: 15,
    color: "#B2DFDB",
  },

  // === Navbar ===
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#14FFEC",
    backgroundColor: "#022C2C",
  },
  navButton: {
    alignItems: "center",
  },
  navIcon: {
    width: 26,
    height: 26,
    tintColor: "#14FFEC",
  },
  navText: {
    fontSize: 12,
    marginTop: 4,
    color: "#E0F7FA",
  },
});
