# Fake Store - Primera Prueba Parcial

**Institución:** Universidad Técnica Nacional
**Curso:** ITI-721 – Desarrollo de Aplicaciones para Dispositivos Móviles II  
**Profesor:** Jorge Ruiz Fernandez (york)  
**Desarrollado por:** Jorjan Alvarez Alvarado  
**Fecha:** 23/febrero/2026  

---

## Descripción

Aplicación móvil desarrollada con React Native que consume la API de Fake Store.
Permite autenticar usuarios, visualizar productos por categoría, ver el detalle
de cada producto y gestionar un carrito de compras con almacenamiento local.

---

## Requisitos Previos 

- Node.js v18 o superior
- Android Studio con AVD configurado
- JDK 17
- React Native CLI

---

## Creación del Proyecto
```powershell
npx @react-native-community/cli@latest init examen_01 --version 0.83.0
cd examen_01
cd android
./gradlew generateCodegenArtifactsFromSchema
cd ..
npx react-native run-android
```

---

## Instalación de Librerías
```powershell
npm install @reduxjs/toolkit react-redux axios @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-picker/picker
```

---

## Estructura del Proyecto
```
examen_01/
├── localStorage/
│   └── NativeLocalStorage.tsx     
├── src/
│   ├── redux/
│   │   ├── cartSlice.tsx          
│   │   └── store.tsx              
│   ├── styles/
│   │   └── style_01.tsx  
│   ├── img/ 
│     └── (Pantallazos)   
│   └── views/
│       ├── LoginScreen.tsx        
│       ├── ProductsScreen.tsx     
│       ├── DetailScreen.tsx       
│       └── CartScreen.tsx         
└── App.tsx                        
```

---

## Configuración del localStorage (SharedPreferences)

### 1. Agregar codegenConfig en package.json
```json
"codegenConfig": {
  "name": "NativeLocalStorageSpec",
  "type": "modules",
  "jsSrcsDir": "localStorage",
  "android": {
    "javaPackageName": "com.examen_01"
  }
}
```

### 2. Regenerar artefactos
```powershell
cd android
./gradlew generateCodegenArtifactsFromSchema
cd ..
```

### 3. Compilar con módulo nativo
```powershell
cd android
./gradlew clean
./gradlew assembleRelease
cd ..
```

---

## Endpoints utilizados

| Descripción | Método | Endpoint |
| Login de usuario | POST | `https://fakestoreapi.com/auth/login` |
| Obtener productos | GET | `https://fakestoreapi.com/products` |

---

## Librerías Utilizadas

| Librería | Uso |
|---|---|
| `axios` | Consumo de la API Rest |
| `@reduxjs/toolkit` | Manejo de estado global |
| `react-redux` | Conexión de Redux con React |
| `@react-navigation/native` | Navegación entre pantallas |
| `@react-native-picker/picker` | Selector de categorías |

---

## Pantallazos

### Login
![Login](./src/img/Login.png)

### Pasarela de Productos
![Productos](./src/img/PasarelaProductos.png)

### Detalle del Producto
![Detalle](./src/img/DetalleProducto.png)

### Carrito de Compras
![Carrito](./src/img/CarritoCompras.png)

---

## Ejecutar la Aplicación
```powershell
npx react-native start --reset-cache
# En otra terminal ejecutamos:
npx react-native run-android
```

---

## Credenciales de Prueba para el login

| Usuario | Contraseña |
| `mor_2314` | `83r5^_` |
| `johnd` | `m38rmF$` |