'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState<string | null>(null);

    // Verifica se tem token ao carregar a página
    useEffect(() => {
        const token = Cookies.get('auth_token');
        if (!token) {
            // Se não tiver token, manda de volta pro login
            router.push('/login');
        } else {
            // (Opcional) Aqui você poderia decodificar o token para pegar o nome da empresa
            setUser('Empresa Parceira');
        }
    }, [router]);

    const handleLogout = () => {
        Cookies.remove('auth_token');
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Barra Superior */}
            <nav className="bg-white shadow-sm">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between items-center">
                        <h1 className="text-xl font-bold text-gray-800">Painel Administrativo</h1>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">Olá, {user}</span>
                            <button
                                onClick={handleLogout}
                                className="rounded bg-red-100 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-200"
                            >
                                Sair
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Conteúdo Principal */}
            <main className="mx-auto max-w-7xl p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {/* Card 1: Gestão de Serviços */}
                    <div className="rounded-lg bg-white p-6 shadow transition hover:shadow-md cursor-pointer border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">🏢 Meus Serviços</h3>
                        <p className="text-gray-500 mb-4">Cadastre cortes, barbas e outros serviços que você oferece.</p>
                        <Link
                            href="/dashboard/servicos"
                            className="text-blue-600 font-medium hover:underline inline-block mt-2"
                        >
                            Gerenciar Serviços &rarr;
                        </Link>
                        {/* Futuramente vamos linkar para /dashboard/servicos */}
                    </div>

                    {/* Card 2: Gestão de Profissionais */}
                    <div className="rounded-lg bg-white p-6 shadow transition hover:shadow-md cursor-pointer border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">👥 Profissionais</h3>
                        <p className="text-gray-500 mb-4">Gerencie sua equipe e os horários de cada um.</p>
                        <button className="text-blue-600 font-medium hover:underline">
                            Gerenciar Equipe &rarr;
                        </button>
                        {/* Futuramente vamos linkar para /dashboard/profissionais */}
                    </div>

                    {/* Card 3: Configurações */}
                    <div className="rounded-lg bg-white p-6 shadow transition hover:shadow-md cursor-pointer border border-gray-100 opacity-75">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">⚙️ Configurações</h3>
                        <p className="text-gray-500 mb-4">Dados da empresa, horário de funcionamento geral.</p>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Em breve</span>
                    </div>

                </div>
            </main>
        </div>
    );
}