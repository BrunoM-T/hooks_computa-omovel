import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useCart, produtos } from './CartContext'; // Mesmo nível: use apenas './'


export default function Home() {
  const { total, items } = useCart();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Loja</Text>
      <Text>Itens no carrinho: {items.length} | Total: R$ {total}</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/produto/${item.id}`} asChild>
            <TouchableOpacity style={{ padding: 15, backgroundColor: '#eee', marginVertical: 5 }}>
              <Text>{item.nome} - R$ {item.preco}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}
