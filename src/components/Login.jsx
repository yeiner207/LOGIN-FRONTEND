import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function Login({ goRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(API_URL + "/api/v1/auth/Login", {
                email,
                password,
            });

            setMessage(`Usuario logueado, el token generado es ${response.data.token}`);
        } catch (error) {
            setMessage(
                `Error al hacer proceso de login, error: ${error.response?.data?.error || "Error desconocido"
                }`
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                <input
                    type="email"
                    placeholder="Correo"
                    className="w-full p-3 border rounded mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    className="w-full p-3 border rounded mb-4"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Iniciar Sesión
                </button>

                <button
                    type="button"
                    onClick={goRegister}
                    className="w-full mt-4 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300"
                >
                    Crear cuenta
                </button>

                {message && (
  <div className="mt-4 bg-gray-100 p-3 rounded text-sm text-gray-700 break-words">
    {message}
  </div>
)}

            </form>
        </div>
    );
}
