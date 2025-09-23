"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory } from "@/lib/translated-health-data"
import type { Category, Tip } from "@/types/health"

interface CategoryScreenProps {
  category: Category
  onBack: () => void
  onTipSelect: (tip: Tip) => void
  favorites: string[]
  onToggleFavorite: (tipId: string) => void
}

export function CategoryScreen({ category, onBack, onTipSelect, favorites, onToggleFavorite }: CategoryScreenProps) {
  const { language } = useLanguage()
  const categoryData = getTranslatedCategory(category, language)

  if (!categoryData) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground pr-4 py-6 flex items-center rounded-b-3xl shadow-lg">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-primary-foreground hover:bg-white/20 p-2">
          <ArrowLeft className="w-5 h-5 text-black" />
        </Button>
        <div className="flex items-center gap-3 ml-1">
          <div className={`p-2 rounded-full ${categoryData.color}`}>{categoryData.icon}</div>
          <div>
            <h1 className="text-lg font-bold text-black">{categoryData.title}</h1>
            <p className="text-gray-600 text-sm">{categoryData.description}</p>
          </div>
        </div>
      </div>

      {/* Tips List */}
      <div className="pl-4 pr-4 py-6 space-y-4 pb-24">
        <div className="grid grid-cols-1 gap-3">
          {categoryData.tips.map((tip: Tip) => (
            <Button
              key={tip.id}
              variant="outline"
              className="h-auto p-4 justify-start bg-card/80 backdrop-blur-sm hover:bg-card/90 border-0 shadow-sm"
              onClick={() => onTipSelect(tip)}
            >
              <div className="flex items-center gap-4 w-full">
                <div
                  className={`w-12 h-12 rounded-full ${categoryData.color} flex items-center justify-center flex-shrink-0`}
                >
                  {tip.icon}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-base text-black dark:text-foreground">{tip.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-pretty">{tip.description}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleFavorite(tip.id)
                  }}
                  className="text-muted-foreground hover:text-primary flex-shrink-0 p-1"
                >
                  <Star className={`w-5 h-5 ${favorites.includes(tip.id) ? "fill-current text-primary" : ""}`} />
                </Button>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
