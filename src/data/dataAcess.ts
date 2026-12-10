import * as dotenv from "dotenv";
import type { RespostaAPI } from "./contract";

dotenv.config();

const API: string = process.env.API ?? "";

export interface IParam {
    // ==========================================
    // 1. PAGINAÇÃO (para rotas de listagem)
    // ==========================================
    page?: number;          // Página atual (ex: 1)
    per_page?: number;      // Itens por página (ex: 15)
    limit?: number;         // Alternativa (comum em APIs Laravel)

    // ==========================================
    // 2. FILTROS DE TEMPO (quando não estão na URL)
    // ==========================================
    year?: number;          // Ex: 2026
    month?: number;         // Ex: 5 (maio)
    exercicio?: number;     // Sinônimo de ano
    competencia?: string;   // Formato "YYYY-MM"

    // ==========================================
    // 3. FILTROS DE ESTRUTURA
    // ==========================================
    unit?: string | number; // ID/sigla da unidade
    unit_id?: number;
    unidade?: string | number;

    // ==========================================
    // 4. FILTROS DE BUSCA E TIPO
    // ==========================================
    search?: string;        // Termo de busca (ex: "merenda")
    q?: string;             // Sinônimo
    tipo?: string;          // Ex: "empenho", "pagamento"
    status?: string;        // Ex: "pago", "pendente"

    // ==========================================
    // 5. FILTROS ESPECÍFICOS
    // ==========================================
    fornecedor?: string;
    cpf_cnpj?: string;
    id?: number;            // Para rotas com {id}
    code?: string;          // Para receitas com {code}
    slug?: string;          // Para publicações com {slug}
    publication?: string;   // Para planilhas
    favored?: number;       // Para favorecidos

    // ==========================================
    // 6. ORDENAÇÃO
    // ==========================================
    order_by?: string;
    sort?: 'asc' | 'desc';
}

function construirQueryString(param: IParam): string {
    const entradas = Object.entries(param)
        .filter(([, valor]) => valor !== undefined && valor !== null)
        .map(([chave, valor]) => [chave, String(valor)] as [string, string]);

    return new URLSearchParams(entradas).toString();
}

export async function getFullData<T>(rota: string, param: IParam = {}): Promise<RespostaAPI<T>> {
    if (!API) {
        throw new Error("Variável de ambiente API não definida (verifique o .env)");
    }

    const caminho = `${API}/${rota.replace(/^\/+/, "")}`;
    const query = construirQueryString(param);
    const url = query ? `${caminho}?${query}` : caminho;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} em ${url}`);
    }

    return (await response.json()) as RespostaAPI<T>;
}

getFullData("despesas", { page: 1, per_page: 10, year: 2026, month: 12 })
    .then((data) => console.log("Data fetched successfully:", JSON.stringify(data)))
    .catch((error) => console.error("Error fetching data:", error));