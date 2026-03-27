// Carrinho fica aqui
import React, { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';

// Tipagem para clareza
export interface Produto {
    id: string;
    nome: string;
    preco: number;
}
// tipo void: ...
interface CartContextData {
    items: Produto[];
    addToCart: (item: Produto) => void;
    total: number;
    renderCount: React.MutableRefObject<number>;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<Produto[]>([]);

    // useRef: Persiste valores entre renderizações sem disparar um novo render.
    // Aqui, usamos para contar quantas vezes o provedor foi atualizado (debug).
    const renderCount = useRef(0);
    renderCount.current++;

    // useCallback: Memoriza a definição da função.
    // Evita que a função seja recriada toda vez que o estado mudar, otimizando a performance.
    const addToCart = useCallback((produto: Produto) => {
        setItems((prev) => [...prev, produto]);
    }, []);

    // useMemo: Memoriza o resultado de um cálculo.
    // O total só será recalculado se o array 'items' mudar.
    const total = useMemo(() => {
        return items.reduce((acc, curr) => acc + curr.preco, 0);
    }, [items]);

    return (
        <CartContext.Provider value={{ items, addToCart, total, renderCount }}>
            {children}
        </CartContext.Provider>
    );
};

// Hook customizado para facilitar o uso (useContext)
export const useCart = () => useContext(CartContext);

export const produtos = [
    { id: '1', nome: 'Notebook', preco: 3000 },
    { id: '2', nome: 'Mouse', preco: 100 },
    { id: '3', nome: 'Teclado', preco: 200 },
];
