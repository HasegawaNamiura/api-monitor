export type ServiceStatusType = 'Healthy' | 'Degraded' | 'Critical';

export interface ApiService {
    id: number;
    name: string;
    endpoint: string;
    status: ServiceStatusType;
    latency: number;
    lastCheck: string;
}