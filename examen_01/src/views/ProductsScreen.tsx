import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  Image, ActivityIndicator, ScrollView,
} from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import style_01 from '../styles/style_01';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}

interface Props {
  navigation: any;
  onLogout: () => void;
}

// Pasarela principal de productos con filtro por categoría
const ProductsScreen = ({ navigation, onLogout }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCat, setSelectedCat] = useState('todos');
  const [loading, setLoading] = useState(true);

  // Obtenemos cantidad de items en el carrito desde Redux
  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  useEffect(() => {
    // Consumo del endpoint de productos de la API
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data);
        // Extraemos categorías únicas directamente de los productos
        const cats = ['todos', ...new Set(res.data.map((p: Product) => p.category))];
        setCategories(cats as string[]);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  // Filtramos productos según categoría seleccionada
  const filtered = selectedCat === 'todos'
    ? products
    : products.filter(p => p.category === selectedCat);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#6a0dad" />;

  return (
    <View style={style_01.container}>

      {/* Header */}
      <View style={style_01.header}>
        <Text style={{ fontSize: 32 }}>⚛️</Text>
        <Text style={style_01.headerTitle}>Fake Store</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Cart')}
          style={{ marginLeft: 'auto' }}>
          <Text style={{ fontSize: 24 }}>🛒 {cartCount > 0 ? cartCount : ''}</Text>
        </TouchableOpacity>
      </View>

      {/* Filtro por categoría con Picker */}
      <View style={style_01.categoryContainer}>
        <Text style={style_01.categoryLabel}>Categoría:</Text>
        <Picker
          selectedValue={selectedCat}
          style={style_01.picker}
          onValueChange={(value) => setSelectedCat(value)}>
          {categories.map(cat => (
            <Picker.Item key={cat} label={cat} value={cat} />
          ))}
        </Picker>
      </View>

      {/* Grid de productos en 2 columnas */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={style_01.productCard}
            onPress={() => navigation.navigate('Detail', { product: item })}>
            <Image source={{ uri: item.image }} style={style_01.productImage} />
            <Text style={style_01.productCategory}>{item.category}</Text>
            <Text style={style_01.productTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={style_01.productPrice}>${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          /* Footer fijo al final de la lista */
          <View style={style_01.footer}>
            <Text style={style_01.footerText}>Primera Prueba Parcial</Text>
            <Text style={style_01.footerSubText}>Desarrolla por:</Text>
            <Text style={style_01.footerSubText}>Jorjan Alvarez Alvarado</Text>
          </View>
        }
      />
    </View>
  );
};

export default ProductsScreen;