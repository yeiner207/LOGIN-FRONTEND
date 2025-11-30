import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function Register({ goLogin }) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [documentNumber, setDocumentNumber] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(API_URL + "/api/v1/auth/Register", {
                username,
                email,
                password,
                documentNumber,
            });

            setMessage(
                `Usuario registrado correctamente, el token es ${response.data.token}`
            );
        } catch (error) {
            setMessage(
                `Error al hacer proceso de login, error: ${error.response?.data?.message || "Error desconocido"
                }`
            );

        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleRegister}
                className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Crear cuenta</h2>

                <input
                    type="text"
                    placeholder="Nombre"
                    className="w-full p-3 border rounded mb-4"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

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

                <input
                    type="text"
                    placeholder="Número de documento"
                    className="w-full p-3 border rounded mb-4"
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                >
                    Registrar usuario
                </button>

                <button
                    type="button"
                    onClick={goLogin}
                    className="w-full mt-4 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300"
                >
                    Ya tengo cuenta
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
