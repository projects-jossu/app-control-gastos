import type { Category } from "../types"

export const categories: Category[] = [
  {
    id: "alimentacion",
    name: "Alimentación",
    icon: "cart",
    color: "#ff6b4a",
    softColor: "#fff0ec",
    budget: 600000,
  },
  {
    id: "suscripciones",
    name: "Suscripciones",
    icon: "subscriptions",
    color: "#8a68db",
    softColor: "#f2edff",
    budget: 180000,
  },
  {
    id: "celular",
    name: "Plan celular",
    icon: "phone",
    color: "#2b8bbb",
    softColor: "#e8f6fb",
    budget: 120000,
  },
  {
    id: "gustos",
    name: "Gustos",
    icon: "coffee",
    color: "#e8a62d",
    softColor: "#fff7df",
    budget: 300000,
  },
  {
    id: "salidas",
    name: "Salidas",
    icon: "sparkles",
    color: "#de5f8f",
    softColor: "#fcebf2",
    budget: 300000,
  },
]

export const recurringPayments = [
  {
    name: "Plan de celular",
    day: 24,
    amount: 64900,
    category: "celular",
    frequency: "Mensual",
  },
  {
    name: "Plataforma de música",
    day: 26,
    amount: 34900,
    category: "suscripciones",
    frequency: "Mensual",
  },
  {
    name: "Streaming",
    day: 29,
    amount: 42900,
    category: "suscripciones",
    frequency: "Mensual",
  },
]
