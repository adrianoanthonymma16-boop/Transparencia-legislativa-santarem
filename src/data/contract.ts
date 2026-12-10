// ==========================================
// 1. TIPOS BASE (Comuns a várias rotas)
// ==========================================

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

// ==========================================
// 2. DESPESAS (Expenses)
// ==========================================

export interface Despesa {
    id: number;
    ano: number;
    mes: number;
    unidade: string;       // Ex: "Secretaria de Saúde"
    descricao: string;
    valor: number;
    data: string;          // Formato ISO: "2026-01-01"
    tipo: string;          // Ex: "Empenho", "Liquidação", "Pagamento"
    fornecedor?: string;   // Opcional, dependendo do endpoint
}

export interface ResumoDespesa {
    total_empenhado: number;
    total_liquidado: number;
    total_pago: number;
}

// ==========================================
// 3. RECEITAS (Revenues)
// ==========================================

export interface Receita {
    id: number;
    ano: number;
    mes: number;
    descricao: string;
    valor: number;
    data: string;
    categoria: string;     // Ex: "Tributária", "Transferência"
}

// ==========================================
// 4. DIÁRIAS (Daily)
// ==========================================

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

// ==========================================
// 5. LICITAÇÕES E CONTRATOS (Biddings)
// ==========================================

export interface Licitacao {
    id: number;
    numero: string;
    objeto: string;
    valor: number;
    data: string;
    situacao: string;      // Ex: "Aberta", "Homologada"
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

// ==========================================
// 6. UNIDADES ORÇAMENTÁRIAS (Budget Units)
// ==========================================

export interface UnidadeOrcamentaria {
    id: number;
    nome: string;
    sigla: string;
}