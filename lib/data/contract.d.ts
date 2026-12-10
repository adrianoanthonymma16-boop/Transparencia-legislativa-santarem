export interface Paginacao {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}
export interface RespostaAPI<T> {
    data: T[];
    meta?: Paginacao;
    links?: {
        first: string;
        last: string;
        prev: string | null;
        next: string | null;
    };
}
export interface Despesa {
    id: number;
    ano: number;
    mes: number;
    unidade: string;
    descricao: string;
    valor: number;
    data: string;
    tipo: string;
    fornecedor?: string;
}
export interface ResumoDespesa {
    total_empenhado: number;
    total_liquidado: number;
    total_pago: number;
}
export interface Receita {
    id: number;
    ano: number;
    mes: number;
    descricao: string;
    valor: number;
    data: string;
    categoria: string;
}
export interface Diaria {
    id: number;
    ano: number;
    mes: number;
    servidor: string;
    cargo: string;
    destino: string;
    valor: number;
    data_ida: string;
    data_volta: string;
    motivo: string;
}
export interface Licitacao {
    id: number;
    numero: string;
    objeto: string;
    valor: number;
    data: string;
    situacao: string;
}
export interface Contrato {
    id: number;
    numero: string;
    objeto: string;
    valor: number;
    data_inicio: string;
    data_fim: string;
    fornecedor: string;
}
export interface UnidadeOrcamentaria {
    id: number;
    nome: string;
    sigla: string;
}
