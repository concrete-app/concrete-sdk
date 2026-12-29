export type StripeEnv = "prod";

export const Products = {
  prod: {
    DEVELOPER:                    "prod_UBhelBG3P9qpj5",
    PROJECTROOM:                  "prod_UGc67PC09uMYuh",
    CHATINTEGRATION_STARTER:      "prod_UGbRoO3FIGzPEl",
    CHATINTEGRATION_PROFESSIONAL: "prod_UGbRxts1OXtMJR",
    ADD_ON_200GB:                 "prod_UGbydQqsDQRq9o",
    ADD_ON_500GB:                 "prod_UGbzEwRzrMBkMq",
    ADD_ON_1TB:                   "prod_UGc0o1j6kjrMBR",
    CHAT_AGENT:                   "prod_TSYpaQ8bCYpBJH",
    KNOWLEDGE_BASE_PROJECT:       "prod_U6SOp9rhsrqlyd",
    LERNMEDIEN:                   "prod_ULotwqdgr3hjWJ",
  },
} as const;

export const Prices = {
  prod: {
    DEVELOPER:                    "price_1TDKEsCjm4ij4OwQxrx6Mhxw",
    PROJECTROOM:                  "price_1TI4sICjm4ij4OwQTyAejxsY",
    CHATINTEGRATION_STARTER:      "price_1TI4EACjm4ij4OwQZD6BETcr",
    CHATINTEGRATION_PROFESSIONAL: "price_1TI4EzCjm4ij4OwQvrLAggXc",
    ADD_ON_200GB:                 "price_1TI4krCjm4ij4OwQ9Ni6W9Wp",
    ADD_ON_500GB:                 "price_1TI4laCjm4ij4OwQAlhNEjlW",
    ADD_ON_1TB:                   "price_1TI4m5Cjm4ij4OwQL7mDF5ft",
    CHAT_AGENT:                   "price_1SVdi0Cjm4ij4OwQwDaVRuQc",
    KNOWLEDGE_BASE_PROJECT:       "price_1T8FTmCjm4ij4OwQy5g9Yyl7",
  },
} as const;

export const ChatIntegrationRunLimits = {
  starter:      2500,
  professional: 10000,
} as const;

export const AGENT_RUN_LIMIT = 10000;

export const STORAGE_LIMIT_FREE_GB   = 5;
export const STORAGE_LIMIT_BASE_GB   = 200;
export const BYTES_PER_GB            = 1024 * 1024 * 1024;
export const STORAGE_LIMIT_FREE_BYTES = STORAGE_LIMIT_FREE_GB * BYTES_PER_GB;

export const Coupons = {
  prod: {
    NEWCOPYSTORE:     "promo_1T9RpqCjm4ij4OwQkyJpNJDw",
    PROJECTROOM:      "promo_1TK1yWCjm4ij4OwQQzPUJXGV",
    TESTER_12_MONTHS: "adiENO5W",
  },
} as const;
