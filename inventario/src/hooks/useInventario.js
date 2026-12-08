import { useState, useEffect } from 'react';
const API = import.meta.env.VITE_API_URL;

export function useInventario() {
    const [items, setItems] = useState(() => {
        return JSON.parse(
            localStorage.getItem('inventario') || '[]'
        );
    });

    useEffect(() => {
        localStorage.setItem(
            'inventario',
            JSON.stringify(items)
        );
    }, [items]);

    function agregar(nombre, cantidad) {
        setItems(prev => [
            ...prev,
            {
                id: Date.now(),
                nombre,
                cantidad: Number(cantidad)
            }
        ]);
    }

    function cambiar(id, diferencia) {
        setItems(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        cantidad: Math.max(
                            0,
                            item.cantidad + diferencia
                        )
                    }
                    : item
            )
        );
    }

    function eliminar(id) {
        setItems(prev =>
            prev.filter(item => item.id !== id)
        );
    }

    function vaciar() {
        setItems([]);
    }

    const total = items.reduce(
        (suma, item) => suma + item.cantidad, 0
    );

    return {
        items,
        agregar,
        cambiar,
        eliminar,
        vaciar,
        total
    };
}