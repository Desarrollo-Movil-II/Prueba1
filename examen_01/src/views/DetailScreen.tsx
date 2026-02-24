import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import style_01 from '../styles/style_01';

// Pantalla de detalle del producto seleccionado
const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    // Despachamos acción Redux para agregar el producto al carrito
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    }));
    Alert.alert(
      '¡Agregado!',
      `"${product.title}" fue añadido al carrito.`,
      [
        { text: 'Seguir comprando', onPress: () => navigation.goBack() },
        { text: 'Ver carrito', onPress: () => navigation.navigate('Cart') },
      ]
    );
  };

  return (
    <ScrollView style={style_01.container}>
      <View style={{ padding: 16 }}>
        <Image source={{ uri: product.image }} style={style_01.detailImage} />
        <Text style={style_01.productCategory}>{product.category}</Text>
        <Text style={style_01.detailTitle}>{product.title}</Text>
        <Text style={style_01.detailPrice}>${product.price.toFixed(2)}</Text>
        <Text style={{ fontSize: 12, color: '#777', marginBottom: 12 }}>
          ⭐ {product.rating?.rate} ({product.rating?.count} reseñas)
        </Text>
        <Text style={style_01.detailDesc}>{product.description}</Text>

        {/* Botón para agregar al carrito */}
        <TouchableOpacity style={style_01.buttonSuccess} onPress={handleAddToCart}>
          <Text style={style_01.buttonText}>🛒 Comprar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default DetailScreen;