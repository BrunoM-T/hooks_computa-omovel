
import { Stack } from 'expo-router';
import { CartProvider } from './(tabs)/CartContext'; // Entra na pasta (tabs)

// navegação dentro do layout , modal é uma tela aberta pela navegação
// <navigationConatiner> ou <stack /> com <MainContextProvider>

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack />
    </CartProvider>
  );
}
