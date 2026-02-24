import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { removeFromCart, increaseQty, decreaseQty, clearCart } from '../redux/cartSlice';
import style_01 from '../styles/style_01';

// Pantalla del carrito de compras
const CartScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  // Calcula el total sumando precio x cantidad de cada producto
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handlePay = () => {
    Alert.alert('Confirmar compra', '¿Deseas proceder con el pago?', [
      { text: 'Cancelar' },
      {
        text: 'Pagar', onPress: () => {
          // Limpiamos el carrito al confirmar el pago
          dispatch(clearCart());
          Alert.alert('¡Listo!', 'Compra realizada con éxito');
          navigation.goBack();
        }
      },
    ]);
  };

  const handleCancel = () => {
    Alert.alert('Cancelar compra', '¿Deseas vaciar el carrito?', [
      { text: 'No' },
      { text: 'Sí', onPress: () => dispatch(clearCart()) },
    ]);
  };

  if (items.length === 0) {
    return (
      <View style={style_01.centered}>
        <Text style={{ fontSize: 48 }}>🛒</Text>
        <Text style={{ fontSize: 16, color: '#888', marginTop: 10 }}>Tu carrito está vacío</Text>
        <TouchableOpacity style={[style_01.button, { marginTop: 20 }]} onPress={() => navigation.goBack()}>
          <Text style={style_01.buttonText}>Seguir comprando</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={style_01.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={style_01.cartItem}>

            {/* Imagen del producto */}
            <Image source={{ uri: item.image }} style={style_01.cartImage} />

            <View style={{ flex: 1, paddingLeft: 10 }}>
              <Text style={style_01.cartTitle} numberOfLines={2}>{item.title}</Text>
              {/* Precio individual */}
              <Text style={style_01.cartPrice}>${item.price.toFixed(2)} c/u</Text>

              {/* Controles de cantidad */}
              <View style={style_01.row}>
                <TouchableOpacity
                  style={style_01.qtyBtn}
                  onPress={() => dispatch(decreaseQty(item.id))}>
                  <Text style={style_01.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={style_01.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={style_01.qtyBtn}
                  onPress={() => dispatch(increaseQty(item.id))}>
                  <Text style={style_01.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>

              {/* Subtotal por producto */}
              <Text style={style_01.cartSubtotal}>
                Subtotal: <Text style={{ fontWeight: 'bold', color: '#6a0dad' }}>${(item.price * item.quantity).toFixed(2)}</Text>
              </Text>
            </View>

            {/* Botón eliminar producto */}
            <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
              <Text style={{ fontSize: 22, color: '#c62828' }}>🗑</Text>
            </TouchableOpacity>

          </View>
        )}
        ListFooterComponent={
          <View style={{ padding: 16 }}>
            {/* Gran total */}
            <Text style={style_01.totalText}>Total a pagar: ${total.toFixed(2)}</Text>
            <TouchableOpacity style={style_01.buttonSuccess} onPress={handlePay}>
              <Text style={style_01.buttonText}>💳 Pagar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[style_01.buttonDanger, { marginTop: 10 }]} onPress={handleCancel}>
              <Text style={style_01.buttonText}>❌ Cancelar compra</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

export default CartScreen;