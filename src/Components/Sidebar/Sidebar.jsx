import React, { useContext, useState } from 'react'
import { NavLink, useMatch } from 'react-router'
import { UsersContext } from '../../Context/UsersContext'
import './Sidebar.css'

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { usuarios } = useContext(UsersContext)
  const detailMatch = useMatch('/users/:user_id/*')
  const activeUserId = detailMatch?.params?.user_id || usuarios[0]?.id

  function toggleSidebar() {
    setIsCollapsed((prev) => !prev)
  }

  return (
    <aside
      className={isCollapsed ? 'sidebar sidebar--collapsed' : 'sidebar'}
      aria-label="Navegación principal"
    >
      <div className="sidebar__header">
        {!isCollapsed && <span className="sidebar__brand">Panel Usuarios</span>}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={toggleSidebar}
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? 'Expandir menú lateral' : 'Comprimir menú lateral'}
          title={isCollapsed ? 'Expandir menú' : 'Comprimir menú'}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isCollapsed ? (
              <polyline points="9 18 15 12 9 6" />
            ) : (
              <polyline points="15 18 9 12 15 6" />
            )}
          </svg>
        </button>
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__group">
          {!isCollapsed && <span className="sidebar__group-label">General</span>}
          <NavLink
            to="/"
            end
            title="Inicio"
            aria-label="Inicio"
            className={({ isActive }) =>
              isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
            }
          >
            <svg
              className="sidebar__icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            {!isCollapsed && <span className="sidebar__text">Inicio</span>}
          </NavLink>

          <NavLink
            to="/login"
            title="Iniciar sesión"
            aria-label="Iniciar sesión"
            className={({ isActive }) =>
              isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
            }
          >
            <svg
              className="sidebar__icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            {!isCollapsed && <span className="sidebar__text">Iniciar sesión</span>}
          </NavLink>
        </div>

        {activeUserId !== undefined && (
          <div className="sidebar__group">
            {!isCollapsed && <span className="sidebar__group-label">Usuario</span>}
            <NavLink
              to={`/users/${activeUserId}`}
              end
              title="Detalle de usuario"
              aria-label="Detalle de usuario"
              className={({ isActive }) =>
                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
              }
            >
              <svg
                className="sidebar__icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {!isCollapsed && <span className="sidebar__text">Detalle de usuario</span>}
            </NavLink>

            <NavLink
              to={`/users/${activeUserId}/history`}
              title="Historial"
              aria-label="Historial"
              className={({ isActive }) =>
                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
              }
            >
              <svg
                className="sidebar__icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {!isCollapsed && <span className="sidebar__text">Historial</span>}
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  )
}
