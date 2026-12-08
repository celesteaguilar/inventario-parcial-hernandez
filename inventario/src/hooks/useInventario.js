import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL;
const URL = `${API}/api/productos/`;

export function useInventario() {
    const [items, setItems] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function cargar() {
            try {
                const res = await fetch(URL);
                if (!res.ok) {
                    throw new Error('Error al cargar productos');
                }
                setItems(await res.json());
            } catch (e) {
                setError(e.message);
            } finally {
                setCargando(false);
            }
        }
        cargar();
    }, []);

    const agregar = async (nombre, cantidad) => {
        try {
            setError('');

            const res = await fetch(URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nombre: nombre.trim(),
                    cantidad: Number(cantidad),
                    precio: '0.00',
                    unidad: 'unidad'
                })
            });

            if (!res.ok) {
                throw new Error('Error al agregar producto');
            }

            const nuevo = await res.json();

            setItems(prev => [...prev, nuevo]);

        } catch (e) {
            setError(e.message);
        }
    };

    const cambiar = () => {};
    const eliminar = () => {};

    const total = items.reduce(
        (suma, item) => suma + Number(item.cantidad), 0
    );

    return {
        items, agregar, cambiar, eliminar,
        total, cargando, error
    };
}