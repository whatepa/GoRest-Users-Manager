import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { usersApi } from '../services/api'
import './UsersList.css'

const UsersList = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(users)
    } else {
      const filtered = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredUsers(filtered)
    }
  }, [searchTerm, users])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await usersApi.getAllUsers()
      setUsers(data)
      setFilteredUsers(data)
    } catch (err) {
      // Użyj szczegółowego komunikatu błędu z API lub domyślnego
      const errorMessage = err.message || 'Nie udało się pobrać użytkowników'
      setError(errorMessage)
      console.error('Błąd pobierania użytkowników:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (event) => {
    setSearchTerm(event.target.value)
  }

  const handleEdit = (id) => {
    navigate(`/edit/${id}`)
  }

  if (loading) {
    return (
      <div className="users-list">
        <div className="loading">Ładowanie użytkowników...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="users-list">
        <div className="error">{error}</div>
        <button onClick={fetchUsers} className="retry-button">
          Spróbuj ponownie
        </button>
      </div>
    )
  }

  return (
    <div className="users-list">
      <div className="search-container">
        <input
          type="text"
          placeholder="Szukaj użytkownika (imię lub email)..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <span className="results-count">
          Znaleziono: {filteredUsers.length} z {users.length}
        </span>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="no-results">
          {searchTerm ? 'Nie znaleziono użytkowników pasujących do wyszukiwania' : 'Brak użytkowników'}
        </div>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-header">
                <h3 className="user-name">{user.name}</h3>
                <span className={`user-status ${user.status}`}>
                  {user.status === 'active' ? 'Aktywny' : 'Nieaktywny'}
                </span>
              </div>
              <div className="user-details">
                <p className="user-email">
                  <strong>Email:</strong> {user.email}
                </p>
                {user.gender && (
                  <p className="user-gender">
                    <strong>Płeć:</strong> {user.gender === 'male' ? 'Mężczyzna' : 'Kobieta'}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleEdit(user.id)}
                className="edit-button"
              >
                Edytuj
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UsersList

