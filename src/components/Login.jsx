import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function Login({ goRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);  // Para mostrar el chulo verde

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(API_URL + "/api/v1/auth/login", {
                email,
                password,
            });

            // Mostrar mensaje
            setMessage(`Usuario logueado, el token generado es ${response.data.token}`);

            // Activar animación del chulo
            setSuccess(true);

            // Ocultar animación después de 2 segundos
            setTimeout(() => setSuccess(false), 2000);

        } catch (error) {
            setSuccess(false); // Asegurar que no aparezca el chulo en caso de error

            setMessage(
                `Error al hacer proceso de login, error: ${
                    error.response?.data?.message || "Error desconocido"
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

                {/* Mensaje de error o éxito */}
                {message && (
                    <div className="mt-4 bg-gray-100 p-3 rounded text-sm text-gray-700 break-words">
                        {message}
                    </div>
                )}

                {/* ANIMACIÓN DEL CHULO VERDE */}
                {success && (
                    <div className="flex justify-center mt-4">
                        <div className="text-green-600 text-6xl animate-bounce">
                            ✔
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
