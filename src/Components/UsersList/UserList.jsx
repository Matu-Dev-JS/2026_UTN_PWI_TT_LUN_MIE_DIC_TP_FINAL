import React, { useContext, useState } from 'react'
import UserCard from '../UserCard/UserCard'
import { validateEmail, validateStringMinLength } from '../../utils/validations'
import { UsersContext } from '../../Context/UsersContext'
import './UserList.css'

export default function UserList() {
    const {
        eliminarSeleccionados,
        eliminarUsuarios,
        crearUsuario,
        cantidad_seleccionados,
        usuarios
    } = useContext(UsersContext)

    const [nuevoUsuario, setNuevoUsuario] = useState({
        nombre: { value: '' },
        email: { value: '' }
    })

    function handleSubmit(event) {
        event.preventDefault()
        const form = event.target
        const form_values = {
            nombre: {
                value: form.nombre.value,
                errors: [],
            },
            email: {
                value: form.email.value,
                errors: [],
            },
        }

        if (!(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form_values.email.value))) {
            form_values.email.errors.push('Email invalido')
        }

        if (form_values.nombre.value.length < 3) {
            form_values.nombre.errors.push(
                'El nombre debe tener un mínimo de 3 caracteres'
            )
        }

        if (form_values.email.errors.length === 0 && form_values.nombre.errors.length === 0) {
            crearUsuario(form_values.nombre.value, form_values.email.value)
            setNuevoUsuario({
                nombre: { value: '' },
                email: { value: '' }
            })
            form.reset()
        } else {
            setNuevoUsuario(form_values)
        }
    }

    function onChangeInput(event) {
        const { name, value } = event.target
        setNuevoUsuario((prev) => ({
            ...prev,
            [name]: {
                ...prev[name],
                value
            }
        }))
    }

    const form_values = {
        email: { errors: [] },
        nombre: { errors: [] }
    }

    if (nuevoUsuario.email.value && !validateEmail(nuevoUsuario.email.value)) {
        form_values.email.errors.push('Email invalido')
    }

    const NOMBRE_MIN_LENGHT = 3
    if (nuevoUsuario.nombre.value && !validateStringMinLength(nuevoUsuario.nombre.value, NOMBRE_MIN_LENGHT)) {
        form_values.nombre.errors.push(
            `El nombre debe tener un mínimo de ${NOMBRE_MIN_LENGHT} caracteres`
        )
    }

    return (
        <section className="users-section">
            <div className="user-form-card">
                <form className="user-form" onSubmit={handleSubmit}>
                    <h2 className="user-form__title">Alta Usuario</h2>
                    <div className="user-form__fields">
                        <div className="form-field">
                            <label className="form-field__label" htmlFor="nombre">
                                Nombre usuario
                            </label>
                            <input
                                className="form-field__input"
                                type="text"
                                name="nombre"
                                id="nombre"
                                placeholder="Ej: Matías"
                                onChange={onChangeInput}
                                value={nuevoUsuario.nombre.value}
                            />
                            {form_values.nombre.errors.map((error, index) => (
                                <p className="form-field__error" key={index}>{error}</p>
                            ))}
                        </div>

                        <div className="form-field">
                            <label className="form-field__label" htmlFor="email">
                                Email
                            </label>
                            <input
                                className="form-field__input"
                                type="text"
                                name="email"
                                id="email"
                                placeholder="Ej: matias@gmail.com"
                                onChange={onChangeInput}
                                value={nuevoUsuario.email.value}
                            />
                            {form_values.email.errors.map((error, index) => (
                                <p className="form-field__error" key={index}>{error}</p>
                            ))}
                        </div>

                        <div className="user-form__submit">
                            <button className="btn btn--primary" type="submit">
                                Dar de alta
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <div className="users-table-card">
                <div className="users-table-wrapper">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th className="users-table__th users-table__th--checkbox">Sel.</th>
                                <th className="users-table__th">Nombre</th>
                                <th className="users-table__th">Email</th>
                                <th className="users-table__th">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.length === 0 ? (
                                <tr>
                                    <td className="users-table__empty" colSpan={4}>
                                        Lista de usuarios vacía
                                    </td>
                                </tr>
                            ) : (
                                usuarios.map((usuario) => (
                                    <UserCard usuario={usuario} key={usuario.id} />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {usuarios.length > 0 && (
                    <div className="users-table-footer">
                        <button
                            type="button"
                            className="btn btn--danger-outline"
                            onClick={eliminarUsuarios}
                        >
                            Eliminar usuarios
                        </button>
                        {cantidad_seleccionados > 0 && (
                            <button
                                type="button"
                                className="btn btn--danger"
                                onClick={eliminarSeleccionados}
                            >
                                Eliminar seleccionados ({cantidad_seleccionados})
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    )
}
