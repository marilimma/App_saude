const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0d1117", // fundo escuro moderno
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 30,
    color: "#00FFD1", // cor chamativa
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  input: {
    height: 50,
    borderColor: "#30363d",
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 15,
    backgroundColor: "#161b22",
    color: "#ffffff",
    fontSize: 16,
    shadowColor: "#00FFD1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  button: {
    backgroundColor: "#00FFD1",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#00FFD1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: "#0d1117",
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  loginLinkContainer: {
    marginTop: 25,
    alignItems: "center",
  },
  loginLinkText: {
    fontSize: 15,
    color: "#c9d1d9",
  },
  loginLinkTextBold: {
    fontWeight: "bold",
    color: "#00FFD1",
  },
});