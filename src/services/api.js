import axios from "axios";

const API_TOKEN = import.meta.env.VITE_GOREST_TOKEN || "YOUR_ACCESS_TOKEN_HERE";
const BASE_URL = "https://gorest.co.in/public/v2";

const hasValidToken = () => {
  return API_TOKEN && API_TOKEN !== "YOUR_ACCESS_TOKEN_HERE";
};

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

if (hasValidToken()) {
  api.defaults.headers.common["Authorization"] = `Bearer ${API_TOKEN}`;
}

export const usersApi = {
  getAllUsers: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/users`);
      return response.data;
    } catch (error) {
      console.error("Błąd podczas pobierania użytkowników:", error);
      if (error.response) {
        throw new Error(`Błąd API: ${error.response.status} - ${error.response.statusText}`);
      } else if (error.request) {
        throw new Error("Brak odpowiedzi z serwera. Sprawdź połączenie internetowe.");
      } else {
        throw new Error(`Błąd: ${error.message}`);
      }
    }
  },

  getUserById: async (id) => {
    try {
      const response = await axios.get(`${BASE_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      console.error("Błąd podczas pobierania użytkownika:", error);
      if (error.response) {
        if (error.response.status === 404) {
          throw new Error("Użytkownik nie został znaleziony");
        }
        throw new Error(`Błąd API: ${error.response.status} - ${error.response.statusText}`);
      } else if (error.request) {
        throw new Error("Brak odpowiedzi z serwera. Sprawdź połączenie internetowe.");
      } else {
        throw new Error(`Błąd: ${error.message}`);
      }
    }
  },

  updateUser: async (id, userData) => {
    if (!hasValidToken()) {
      throw new Error(
        "Token API jest wymagany do edycji użytkowników. Skonfiguruj token w pliku src/services/api.js lub ustaw zmienną środowiskową VITE_GOREST_TOKEN"
      );
    }

    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      console.error("Błąd podczas aktualizacji użytkownika:", error);
      if (error.response) {
        if (error.response.status === 401) {
          throw new Error("Brak autoryzacji. Sprawdź czy token API jest poprawny.");
        } else if (error.response.status === 404) {
          throw new Error("Użytkownik nie został znaleziony");
        } else if (error.response.status === 422) {
          const errors = error.response.data?.data || [];
          const errorMessages = errors.map((err) => `${err.field}: ${err.message}`).join(", ");
          throw new Error(
            `Błąd walidacji: ${
              errorMessages || error.response.data?.message || "Nieprawidłowe dane"
            }`
          );
        }
        throw new Error(`Błąd API: ${error.response.status} - ${error.response.statusText}`);
      } else if (error.request) {
        throw new Error("Brak odpowiedzi z serwera. Sprawdź połączenie internetowe.");
      } else {
        throw new Error(`Błąd: ${error.message}`);
      }
    }
  },
};

export { hasValidToken };

export default api;
