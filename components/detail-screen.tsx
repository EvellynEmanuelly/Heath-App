"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory } from "@/lib/translated-health-data"
import type { Tip } from "@/types/health"

interface DetailScreenProps {
  tip: Tip
  onBack: () => void
  isFavorite: boolean
  onToggleFavorite: () => void
}

export function DetailScreen({ tip, onBack, isFavorite, onToggleFavorite }: DetailScreenProps) {
  const { language, t } = useLanguage()
  const categoryData = getTranslatedCategory(tip.category, language)
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-primary-foreground hover:bg-white/20 p-2">
            <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
          </Button>
          <h1 className="text-lg font-bold text-balance flex-1 text-black dark:text-primary-foreground">{tip.title}</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleFavorite}
            className="text-primary-foreground hover:bg-white/20 p-2"
          >
            <Star className={`w-5 h-5 ${isFavorite ? "fill-current" : ""} text-black dark:text-primary-foreground`} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-24">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-3 rounded-lg ${categoryData?.color || 'bg-primary/10'}`}>{tip.icon}</div>
              <div>
                <h2 className="text-xl font-bold text-black dark:text-foreground">{tip.title}</h2>
                <p className="text-muted-foreground">{tip.description}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">{t.instructions}:</h3>
              <div className="bg-muted/30 p-4 rounded-lg">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{tip.content}</pre>
              </div>
            </div>

            <div className="mt-6 p-4 bg-secondary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>{t.importantNote}:</strong> {t.importantNoteText}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
