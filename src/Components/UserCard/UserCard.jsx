import React, { useContext } from 'react'
import { Link } from 'react-router'
import { UsersContext } from '../../Context/UsersContext'

export default function UserCard({ usuario }) {
    const { eliminarUsuarioPorId, toggleSeleccionUsuarioPorId } = useContext(UsersContext)

    return (
        <tr className={usuario.seleccionado ? 'user-row user-row--selected' : 'user-row'}>
            <td className="user-cell user-cell--checkbox">
                <input
                    type="checkbox"
                    className="user-checkbox"
                    aria-label={`Seleccionar a ${usuario.nombre}`}
                    checked={usuario.seleccionado}
                    onChange={() => toggleSeleccionUsuarioPorId(usuario.id)}
                />
            </td>
            <td className="user-cell user-cell--name">{usuario.nombre}</td>
            <td className="user-cell user-cell--email">{usuario.email}</td>
            <td className="user-cell user-cell--actions">
                <div className="user-actions">
                    <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => toggleSeleccionUsuarioPorId(usuario.id)}
                    >
                        {usuario.seleccionado ? 'Quitar selección' : 'Seleccionar'}
                    </button>
                    <button
                        type="button"
                        className="btn btn--danger btn--sm"
                        onClick={() => eliminarUsuarioPorId(usuario.id)}
                    >
                        Eliminar
                    </button>
                    <Link className="user-detail-link" to={`/users/${usuario.id}`}>
                        Ver detalle
                    </Link>
                </div>
            </td>
        </tr>
    )
}
