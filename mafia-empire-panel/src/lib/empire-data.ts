export type Status = "dominado" | "guerra" | "infiltrado" | "neutro";

export interface Territory {
  id: string;
  name: string;
  country: string;
  coords: [number, number]; // [lng, lat]
  status: Status;
  influence: number; // 0-100
  capo: string;
  weekly: number; // USD/week
  heat: number; // 0-100
  business: string;
}

export const TERRITORIES: Territory[] = [
  { id: "lc",  name: "Los Santos",     country: "USA",      coords: [-118.24, 34.05], status: "dominado",  influence: 92, capo: "Don Salvatore",  weekly: 4_820_000, heat: 64, business: "Cassinos & Armas" },
  { id: "nyc", name: "Liberty City",   country: "USA",      coords: [-74.00, 40.71],  status: "dominado",  influence: 88, capo: "Vito Marchetti",  weekly: 5_140_000, heat: 71, business: "Construção & Portos" },
  { id: "mia", name: "Vice City",      country: "USA",      coords: [-80.19, 25.76],  status: "guerra",    influence: 47, capo: "Rico Vargas",     weekly: 2_310_000, heat: 88, business: "Tráfico & Iates" },
  { id: "rio", name: "Rio de Janeiro", country: "Brasil",   coords: [-43.17, -22.90], status: "dominado",  influence: 81, capo: "Tio Beto",        weekly: 3_420_000, heat: 58, business: "Contrabando & Jogo" },
  { id: "bog", name: "Bogotá",         country: "Colômbia", coords: [-74.07, 4.71],   status: "infiltrado",influence: 63, capo: "El Cuervo",       weekly: 6_900_000, heat: 92, business: "Cartel & Rotas" },
  { id: "mex", name: "Cidade do México",country:"México",   coords: [-99.13, 19.43],  status: "guerra",    influence: 54, capo: "La Patrona",      weekly: 2_980_000, heat: 84, business: "Fronteira & Drogas" },
  { id: "lon", name: "Londres",        country: "UK",       coords: [-0.13, 51.51],   status: "infiltrado",influence: 71, capo: "Sir Hargrove",    weekly: 4_220_000, heat: 41, business: "Bancos & Lavanderia" },
  { id: "par", name: "Paris",          country: "França",   coords: [2.35, 48.86],    status: "neutro",    influence: 28, capo: "—",               weekly: 640_000,   heat: 22, business: "Arte & Joias" },
  { id: "rom", name: "Palermo",        country: "Itália",   coords: [13.36, 38.12],   status: "dominado",  influence: 96, capo: "Don Corleone",    weekly: 5_780_000, heat: 33, business: "Família & Vinhos" },
  { id: "mos", name: "Moscou",         country: "Rússia",   coords: [37.62, 55.75],   status: "infiltrado",influence: 58, capo: "Bratva Volkov",   weekly: 3_910_000, heat: 67, business: "Armas & Cripto" },
  { id: "dub", name: "Dubai",          country: "EAU",      coords: [55.27, 25.20],   status: "dominado",  influence: 84, capo: "Sheikh Khalil",   weekly: 7_120_000, heat: 19, business: "Ouro & Off-shore" },
  { id: "ist", name: "Istambul",       country: "Turquia",  coords: [28.97, 41.01],   status: "guerra",    influence: 49, capo: "Murat Bey",       weekly: 2_640_000, heat: 76, business: "Rotas & Bazar" },
  { id: "hk",  name: "Hong Kong",      country: "China",    coords: [114.17, 22.32],  status: "infiltrado",influence: 67, capo: "Madame Lin",      weekly: 5_330_000, heat: 54, business: "Triade & Eletrônicos" },
  { id: "tok", name: "Tóquio",         country: "Japão",    coords: [139.69, 35.69],  status: "infiltrado",influence: 60, capo: "Oyabun Sato",     weekly: 3_810_000, heat: 38, business: "Yakuza & Tech" },
  { id: "syd", name: "Sydney",         country: "Austrália",coords: [151.21, -33.87], status: "neutro",    influence: 31, capo: "—",               weekly: 720_000,   heat: 25, business: "Portos & Mineração" },
  { id: "lag", name: "Lagos",          country: "Nigéria",  coords: [3.38, 6.52],     status: "guerra",    influence: 42, capo: "Chief Adewale",   weekly: 1_980_000, heat: 81, business: "Petróleo & Diamantes" },
];

export interface Route {
  id: string;
  from: string; // territory id
  to: string;
  cargo: string;
  value: number;
  risk: "baixo" | "médio" | "alto" | "crítico";
}

export const ROUTES: Route[] = [
  { id: "r1", from: "bog", to: "mia", cargo: "Pó branco",     value: 12_400_000, risk: "crítico" },
  { id: "r2", from: "mex", to: "lc",  cargo: "Armas pesadas", value: 8_200_000,  risk: "alto" },
  { id: "r3", from: "rom", to: "nyc", cargo: "Família & Ouro", value: 15_600_000, risk: "médio" },
  { id: "r4", from: "dub", to: "lon", cargo: "Off-shore",     value: 22_300_000, risk: "baixo" },
  { id: "r5", from: "hk",  to: "tok", cargo: "Chips & Cripto",value: 9_800_000,  risk: "médio" },
  { id: "r6", from: "lag", to: "ist", cargo: "Diamantes brutos",value: 6_100_000,risk: "alto" },
  { id: "r7", from: "rio", to: "lag", cargo: "Contêineres",   value: 4_300_000,  risk: "médio" },
  { id: "r8", from: "mos", to: "ist", cargo: "Munição",       value: 5_700_000,  risk: "alto" },
];

export const ECON = {
  weeklyRevenue: 86_420_000,
  laundered: 41_220_000,
  bribes: 7_140_000,
  bodies: 38,
  soldiers: 12_847,
  capos: 14,
};
