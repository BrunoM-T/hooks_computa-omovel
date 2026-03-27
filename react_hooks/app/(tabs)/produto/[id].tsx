import { View, Text, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { produtos, useCart } from '../CartContext'; // Sobe um nível para sair de 'produto/'



export default function DetalheProduto() {
    const { id } = useLocalSearchParams(); // useLocalSearchParams: Lê o ID da URL
    const { addToCart } = useCart();
    const router = useRouter();

    const produto = produtos.find((p) => p.id === id);

    if (!produto) return <Text>Produto não encontrado</Text>;

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 22 }}>{produto.nome}</Text>
            <Text style={{ fontSize: 18, color: 'green' }}>R$ {produto.preco}</Text>

            <Button
                title="Adicionar ao Carrinho"
                onPress={() => {
                    addToCart(produto);
                    router.back(); // Volta para a home para ver o total
                }}
            />
        </View>
    );
}
