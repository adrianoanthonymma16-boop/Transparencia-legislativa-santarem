import type { RespostaAPI } from "./contract";
export interface IParam {
    page?: number;
    per_page?: number;
    limit?: number;
    year?: number;
    month?: number;
    exercicio?: number;
    competencia?: string;
    unit?: string | number;
    unit_id?: number;
    unidade?: string | number;
    search?: string;
    q?: string;
    tipo?: string;
    status?: string;
    fornecedor?: string;
    cpf_cnpj?: string;
    id?: number;
    code?: string;
    slug?: string;
    publication?: string;
    favored?: number;
    order_by?: string;
    sort?: 'asc' | 'desc';
}
export declare function getFullData<T>(rota: string, param?: IParam): Promise<RespostaAPI<T>>;
