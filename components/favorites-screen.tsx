"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Heart } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedTips, getTranslatedCategory } from "@/lib/translated-health-data"
import type { Tip } from "@/types/health"

interface FavoritesScreenProps {
  favorites: string[]
  onTipSelect: (tip: Tip) => void
  onToggleFavorite: (tipId: string) => void
}

export function FavoritesScreen({ favorites, onTipSelect, onToggleFavorite }: FavoritesScreenProps) {
  const { t, language } = useLanguage()
  const allTips = getTranslatedTips(language)
  const favoriteTips = allTips.filter((tip: Tip) => favorites.includes(tip.id))

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Star className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.favoritesScreenTitle}</h1>
            </div>
          </div>
        </div>
        <p className="text-gray-500 dark:text-primary-foreground/80 text-sm">{t.favoritesScreenSubtitle}</p>
      </div>

      {/* Favorites List */}
      <div className="p-6 space-y-4 pb-24">
        {favoriteTips.length > 0 ? (
          favoriteTips.map((tip: Tip) => {
            const categoryData = getTranslatedCategory(tip.category, language)
            return (
              <Card
                key={tip.id}
                className="cursor-pointer hover:shadow-lg transition-all"
                onClick={() => onTipSelect(tip)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`${categoryData.color} p-3 rounded-lg flex-shrink-0`}>{tip.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-base mb-1 text-black dark:text-foreground">{tip.title}</h3>
                          <p className="text-sm text-muted-foreground text-pretty">{tip.description}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            onToggleFavorite(tip.id)
                          }}
                          className="text-primary hover:text-muted-foreground"
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        ) : (
          <div className="text-center py-12">
            <div className="bg-muted/20 dark:bg-gray-600 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Heart className="w-8 h-8 text-black dark:text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{t.noFavoritesMessage.split('.')[0]}</h3>
            <p className="text-muted-foreground text-sm text-balance">
              {t.noFavoritesMessage}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
