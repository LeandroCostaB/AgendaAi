'use client';

import { useState, useEffect } from 'react';
import api from '@/services/api';
import { ServiceItem } from '@/app/types/service';
import Link from 'next/link';

export default function ServicesPage() {
    const [services, setServices] = useState<ServiceItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Estados do Formulário
    const [newName, setNewName] = useState('');
    const [newPrice, setNewPrice] = useState('');
    const [newDuration, setNewDuration] = useState('');

    // 1. Carregar serviços ao abrir a tela
    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            // Ajuste a rota '/services' conforme seu Controller no Java
            const response = await api.get('/services');
            setServices(response.data);
        } catch (error) {
            console.error("Erro ao buscar serviços", error);
        } finally {
            setLoading(false);
        }
    };

    // 2. Criar novo serviço
    const handleCreateService = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload = {
                name: newName,
                description: "Serviço padrão", // Se quiser adicionar campo descrição depois
                price: parseFloat(newPrice),
                duration: parseInt(newDuration)
            };

            await api.post('/services', payload);

            // Limpa formulário e recarrega lista
            setNewName('');
            setNewPrice('');
            setNewDuration('');
            alert('Serviço criado com sucesso!');
            fetchServices();

        } catch (error) {
            console.error("Erro ao criar serviço", error);
            alert('Erro ao criar serviço.');
        }
    };

    // 3. Deletar serviço
    const handleDelete = async (id: number) => {
        if (!confirm("Tem certeza que deseja excluir?")) return;

        try {
            await api.delete(`/services/${id}`);
            fetchServices(); // Atualiza a lista
        } catch (error) {
            alert("Erro ao deletar.");
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-4xl">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-800">Gerenciar Serviços</h1>
                    <Link href="/dashboard" className="text-blue-600 hover:underline">
                        &larr; Voltar ao Painel
                    </Link>
                </div>

                {/* Formulário de Cadastro Rápido */}
                <div className="mb-8 rounded-lg bg-white p-6 shadow-sm border border-gray-100">
                    <h2 className="mb-4 text-lg font-semibold text-gray-700">Novo Serviço</h2>
                    <form onSubmit={handleCreateService} className="grid gap-4 md:grid-cols-4 items-end">

                        <div className="md:col-span-2">
                            <label className="mb-1 block text-sm font-medium text-gray-600">Nome do Serviço</label>
                            <input
                                type="text"
                                placeholder="Ex: Corte Degadê"
                                className="w-full rounded border p-2 text-black"
                                value={newName}
                                onChange={e => setNewName(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-600">Preço (R$)</label>
                            <input
                                type="number"
                                placeholder="30.00"
                                className="w-full rounded border p-2 text-black"
                                value={newPrice}
                                onChange={e => setNewPrice(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-600">Duração (min)</label>
                            <input
                                type="number"
                                placeholder="30"
                                className="w-full rounded border p-2 text-black"
                                value={newDuration}
                                onChange={e => setNewDuration(e.target.value)}
                                required
                            />
                        </div>

                        <div className="md:col-span-4 mt-2">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
                            >
                                + Adicionar Serviço
                            </button>
                        </div>
                    </form>
                </div>

                {/* Lista de Serviços */}
                <div className="rounded-lg bg-white shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-700">Serviços Ativos</h3>
                    </div>

                    {loading ? (
                        <p className="p-6 text-gray-500 text-center">Carregando...</p>
                    ) : services.length === 0 ? (
                        <p className="p-6 text-gray-500 text-center">Nenhum serviço cadastrado ainda.</p>
                    ) : (
                        <table className="w-full text-left text-sm text-gray-600">
                            <thead className="bg-gray-100 uppercase text-xs text-gray-700">
                                <tr>
                                    <th className="px-6 py-3">Nome</th>
                                    <th className="px-6 py-3">Preço</th>
                                    <th className="px-6 py-3">Duração</th>
                                    <th className="px-6 py-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map((service) => (
                                    <tr key={service.id} className="border-b bg-white hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{service.name}</td>
                                        <td className="px-6 py-4">R$ {service.price?.toFixed(2)}</td>
                                        <td className="px-6 py-4">{service.duration} min</td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => service.id && handleDelete(service.id)}
                                                className="text-red-600 hover:text-red-900 font-medium"
                                            >
                                                Excluir
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}