import type React from "react"

export type Screen = "home" | "category" | "categories-list" | "detail" | "search" | "favorites" | "settings"

export type Category =
  | "primeiros-socorros"
  | "doencas-comuns"
  | "saude-mental"
  | "prevencao"
  | "covid-19"
  | "nutricao-bem-estar"
  | "atividade-fisica"
  | "saude-mulher"
  | "saude-crianca"
  | "saude-idoso"

export interface Tip {
  id: string
  title: string
  description: string
  content: string
  icon: React.ReactNode
  category: Category
}

export interface CategoryData {
  title: string
  icon: React.ReactNode
  color: string
  description: string
  tips: Tip[]
}

export interface HealthData {
  [key: string]: CategoryData
}
