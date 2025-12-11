'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import Cookies from 'js-cookie';

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // POST para o endpoint de login do seu Spring Boot
            const response = await api.post('/auth/login', {
                email, // O backend espera "email" ou "login"? Ajuste aqui se necessário
                password // O backend espera "password" ou "senha"?
            });

            // Recupera o token da resposta (ajuste conforme seu DTO de resposta)
            // Ex: se o backend retorna apenas a string do token direto, ou um objeto { token: "..." }
            const token = response.data.token || response.data;

            if (token) {
                // Salva o token no cookie (expira em 1 dia)
                Cookies.set('auth_token', token, { expires: 1 });

                // Redireciona para o Dashboard (que criaremos depois)
                router.push('/dashboard');
            } else {
                setError('Erro: Token não recebido.');
            }

        } catch (err: any) {
            console.error(err);
            setError('Falha no login. Verifique e-mail e senha.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
                    Acesso Administrativo
                </h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-600">E-mail</label>
                        <input
                            type="email" // Mude para "text" se seu login não for e-mail
                            required
                            className="w-full rounded border border-gray-300 p-2 focus:border-blue-500 focus:outline-none text-black"
                            placeholder="admin@empresa.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-600">Senha</label>
                        <input
                            type="password"
                            required
                            className="w-full rounded border border-gray-300 p-2 focus:border-blue-500 focus:outline-none text-black"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <div className="text-sm text-red-500 text-center bg-red-50 p-2 rounded">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full rounded py-2 font-bold text-white transition duration-200 
                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}