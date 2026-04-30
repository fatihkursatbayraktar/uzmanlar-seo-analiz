/* ===== Veri tipleri ===== */
export interface Competitor {
  domain: string;
  name: string;
  country: string;
  city?: string;
  founded?: number;
  segment: string;
  dr: number;
  organic_traffic: number;
  indexed_pages: number;
  languages: number;
  languages_list: string[];
  blog_active: number;
  lighthouse_perf: number;
  lighthouse_seo: number;
  lcp: number;
  cls: number;
  inp: number;
  tech_stack: string[];
  schema_types: string[];
  lead_capture: string[];
  key_advantages?: string[];
  strengths?: string[];
  weaknesses?: string[];
}

export interface CompetitorData {
  metadata: {
    version: string;
    generated: string;
    client: string;
    agency: string;
    method: string;
    metrics_definition: Record<string, string>;
  };
  client_self: Competitor;
  local: Competitor[];
  global: Competitor[];
}

export interface Keyword {
  kw: string;
  vol: number;
  kd: number;
  intent?: string;
  uzmanlar_rank?: number | string;
  winner?: string;
  winner_rank?: number;
  opportunity?: string;
}

export interface KeywordsData {
  metadata: {
    version: string;
    client: string;
    method: string;
    languages: string[];
  };
  turkish: {
    primary_money_keywords: Keyword[];
    long_tail_opportunities: Keyword[];
  };
  english_export: {
    primary_money_keywords: Keyword[];
    long_tail_opportunities: Keyword[];
  };
  german: { keywords: Keyword[] };
  russian: { keywords: Keyword[] };
  arabic: { keywords: Keyword[] };
  spanish: { keywords: Keyword[] };
}

/* ===== Lazy loaders ===== */
let _competitors: CompetitorData | null = null;
let _keywords: KeywordsData | null = null;

export async function loadCompetitors(): Promise<CompetitorData> {
  if (_competitors) return _competitors;
  const r = await fetch('/data/competitors.json');
  if (!r.ok) throw new Error('competitors.json yüklenemedi');
  _competitors = (await r.json()) as CompetitorData;
  return _competitors;
}

export async function loadKeywords(): Promise<KeywordsData> {
  if (_keywords) return _keywords;
  const r = await fetch('/data/keywords.json');
  if (!r.ok) throw new Error('keywords.json yüklenemedi');
  _keywords = (await r.json()) as KeywordsData;
  return _keywords;
}
