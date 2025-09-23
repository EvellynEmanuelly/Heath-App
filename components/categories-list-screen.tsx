"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedHealthData } from "@/lib/translated-health-data"
import type { Category } from "@/types/health"

interface CategoriesListScreenProps {
  onBack: () => void
  onCategorySelect: (category: Category) => void
}

export function CategoriesListScreen({ onBack, onCategorySelect }: CategoriesListScreenProps) {
  const { t, language } = useLanguage()
  const translatedHealthData = getTranslatedHealthData(language)
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="text-primary-foreground hover:bg-white/20 p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.categoriesListTitle}</h1>
            </div>
          </div>
        </div>
        <p className="text-gray-500 dark:text-primary-foreground/80 text-sm">{t.categoriesListSubtitle}</p>
      </div>

      {/* Categories Grid */}
      <div className="p-6 space-y-4 pb-24">
        <div className="grid grid-cols-1 gap-3">
          {Object.entries(translatedHealthData).map(([key, category]) => (
            <Button
              key={key}
              variant="outline"
              className="h-auto p-4 justify-start bg-card/80 backdrop-blur-sm hover:bg-card/90 border-0 shadow-sm"
              onClick={() => onCategorySelect(key as Category)}
            >
              <div className="flex items-center gap-4 w-full">
                <div
                  className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center flex-shrink-0`}
                >
                  {category.icon}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-base text-black dark:text-foreground">{category.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-pretty">{category.description}</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {category.tips.length}
                </Badge>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
