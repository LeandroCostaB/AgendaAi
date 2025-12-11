export interface ServiceItem {
    id?: number; // Opcional porque ao criar ainda não tem ID
    name: string;
    description: string;
    price: number;
    duration: number; // Em minutos
}