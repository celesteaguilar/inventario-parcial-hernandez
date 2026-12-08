import { useState } from 'react';
import { useInventario } from '../hooks/useInventario';

export default function Inventario() {
    const {
        items, agregar, cambiar,
        eliminar, total, cargando, error
    } = useInventario();

    const [nombre, setNombre] = useState('');
    const [cantidad, setCantidad] = useState(1);

    async function guardar(e) {
        e.preventDefault();
        const resultado = await agregar(nombre, Number(cantidad));

        if (resultado !== false) {
            setNombre('');
            setCantidad(1);
        }
    }

    return (
        <div className="container py-5">
            <h1 className="text-primary text-center">
                Inventario UTLA
            </h1>

            <p className="text-center text-secondary">
                Sistema de mantenimiento de productos
            </p>

            {cargando && (
                <div className="alert alert-info">
                    Cargando...
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="card shadow-sm p-4 mb-4">
                <h4>Agregar producto</h4>

                <form onSubmit={guardar} className="row g-3">

                    <div className="col-md-6">
                        <input
                            className="form-control"
                            placeholder="Nombre del producto"
                            value={nombre}
                            onChange={e =>
                                setNombre(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="col-md-3">
                        <input
                            type="number"
                            className="form-control"
                            min="0"
                            value={cantidad}
                            onChange={e =>
                                setCantidad(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="col-md-3">
                        <button className="btn btn-primary w-100">
                            Agregar
                        </button>
                    </div>

                </form>
            </div>

            <div className="card shadow-sm p-4">
                <h4>Productos registrados</h4>

                <table className="table table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map(item => (
                            <tr key={item.id}>
                                <td>{item.nombre}</td>
                                <td>{item.cantidad}</td>

                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        disabled={item.cantidad <= 0}
                                        onClick={() =>
                                            cambiar(item.id, -1)
                                        }
                                    >−</button>

                                    <button
                                        className="btn btn-success btn-sm me-2"
                                        onClick={() =>
                                            cambiar(item.id, 1)
                                        }
                                    >+</button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            eliminar(item.id)
                                        }
                                    >Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h5>Total de unidades: {total}</h5>

            </div>

            <footer className="text-center text-secondary mt-4">
                María Celeste Hernández Aguilar — UTLA
            </footer>
        </div>
    );
}