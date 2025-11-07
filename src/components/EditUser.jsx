import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usersApi } from '../services/api'
import './EditUser.css'

const EditUser = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState({
    name: '',
    email: '',
    status: 'active',
    gender: 'male',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [id])

  const fetchUser = async () => {
    try {
      setLoading(true)
      setError(null)
      const userData = await usersApi.getUserById(id)
      setUser({
        name: userData.name || '',
        email: userData.email || '',
        status: userData.status || 'active',
        gender: userData.gender || 'male',
      })
    } catch (err) {
      const errorMessage = err.message || 'Nie udało się pobrać danych użytkownika'
      setError(errorMessage)
      console.error('Błąd pobierania użytkownika:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setUser((prevUser) => ({ ...prevUser, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      await usersApi.updateUser(id, user)
      setSuccess(true)
      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch (err) {
      const errorMessage = err.message || 'Nie udało się zaktualizować użytkownika'
      setError(errorMessage)
      console.error('Błąd aktualizacji użytkownika:', err)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    navigate('/')
  }

  if (loading) {
    return (
      <div className="edit-user">
        <div className="loading">Ładowanie danych użytkownika...</div>
      </div>
    )
  }

  return (
    <div className="edit-user">
      <div className="edit-header">
        <h2>Edytuj użytkownika</h2>
        <button onClick={handleCancel} className="cancel-button">
          Anuluj
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && (
        <div className="success-message">
          Użytkownik został zaktualizowany pomyślnie! Przekierowywanie...
        </div>
      )}

      <form onSubmit={handleSubmit} className="edit-form">
        <div className="form-group">
          <label htmlFor="name">Imię i nazwisko *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={user.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Płeć</label>
          <select
            id="gender"
            name="gender"
            value={user.gender}
            onChange={handleChange}
            className="form-select"
          >
            <option value="male">Mężczyzna</option>
            <option value="female">Kobieta</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={user.status}
            onChange={handleChange}
            className="form-select"
          >
            <option value="active">Aktywny</option>
            <option value="inactive">Nieaktywny</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={saving}
            className="save-button"
          >
            {saving ? 'Zapisywanie...' : 'Zapisz zmiany'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="cancel-form-button"
          >
            Anuluj
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditUser

