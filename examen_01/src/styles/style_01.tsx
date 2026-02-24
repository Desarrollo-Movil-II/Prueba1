import { StyleSheet } from 'react-native';

const style_01 = StyleSheet.create({
  // Contenedores
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30, backgroundColor: '#F5F5F5' },

  // Header
  header: {
    backgroundColor: '#4A0080',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
  },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginLeft: 10 },

  // Footer
  footer: {
    backgroundColor: '#4A0080',
    padding: 20,
    alignItems: 'center',
    elevation: 6,
  },
  footerText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  footerSubText: { color: '#E0B0FF', fontSize: 13, textAlign: 'center', marginTop: 2 },

  // Login
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#F5F5F5',
  },
  loginCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    elevation: 8,
    shadowColor: '#296fb5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
  },
  title: { fontSize: 30, fontWeight: 'bold', color: '#296fb5', textAlign: 'center', marginBottom: 6 },
  loginSubtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 24 },
  inputLabel: { fontSize: 13, fontWeight: 'bold', color: '#010408', marginBottom: 4, marginTop: 8 },
  input: {
    borderWidth: 1.5,
    borderColor: '#4886cd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#FAF5FF',
    fontSize: 15,
    color: '#333',
  },
  button: {
    backgroundColor: '#16599c',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    elevation: 4,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  errorText: { color: '#D32F2F', textAlign: 'center', marginBottom: 8, fontSize: 13 },

  // Categoría
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    elevation: 2,
    zIndex: 1,
    height: 50,
  },
  categoryLabel: { fontWeight: 'bold', fontSize: 15, color: '#4A0080', marginRight: 8 },
  picker: { flex: 1, height: 50, color: '#4A0080' },

  // Productos grid
  productCard: {
    flex: 1,
    margin: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    elevation: 4,
    alignItems: 'center',
    shadowColor: '#4A0080',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  productImage: { width: 110, height: 110, resizeMode: 'contain', marginBottom: 8 },
  productTitle: { fontSize: 12, fontWeight: 'bold', color: '#333', textAlign: 'center', marginTop: 4 },
  productPrice: { fontSize: 15, color: '#4A0080', fontWeight: 'bold', marginTop: 4 },
  productCategory: {
    fontSize: 10,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    backgroundColor: '#4A0080',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
    overflow: 'hidden',
  },

  // Detalle
  detailImage: { width: '100%', height: 260, resizeMode: 'contain', marginBottom: 16, backgroundColor: '#FFFFFF' },
  detailTitle: { fontSize: 20, fontWeight: 'bold', color: '#222', marginBottom: 8 },
  detailPrice: { fontSize: 28, fontWeight: 'bold', color: '#4A0080', marginBottom: 8 },
  detailDesc: { fontSize: 14, color: '#555', textAlign: 'justify', marginBottom: 20, lineHeight: 22 },
  buttonSuccess: {
    backgroundColor: '#2E7D32',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
  },
  buttonDanger: {
    backgroundColor: '#C62828',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    elevation: 4,
  },

  // Carrito
  cartItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 10,
    marginVertical: 6,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#4A0080',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  cartImage: { width: 75, height: 75, resizeMode: 'contain', borderRadius: 10, backgroundColor: '#FAF5FF' },
  cartTitle: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  cartPrice: { fontSize: 13, color: '#4A0080', fontWeight: 'bold' },
  cartSubtotal: { fontSize: 12, color: '#666', marginTop: 4 },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'right',
    margin: 16,
    color: '#4A0080',
  },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: {
    backgroundColor: '#4A0080',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    elevation: 2,
  },
  qtyBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  qtyText: { marginHorizontal: 14, fontSize: 16, fontWeight: 'bold', color: '#333' },
});

export default style_01;