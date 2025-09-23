"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { searchTranslatedTips, getTranslatedCategory } from "@/lib/translated-health-data"
import type { Tip } from "@/types/health"

interface SearchScreenProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onTipSelect: (tip: Tip) => void
  favorites: string[]
  onToggleFavorite: (tipId: string) => void
}

export function SearchScreen({
  searchQuery,
  onSearchChange,
  onTipSelect,
  favorites,
  onToggleFavorite,
}: SearchScreenProps) {
  const { t, language } = useLanguage()
  const filteredTips = searchQuery ? searchTranslatedTips(searchQuery, language) : []

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-xl font-bold text-black">{t.searchScreenTitle}</h1>
          </div>
        </div>
        <p className="text-gray-500 dark:text-primary-foreground/80 text-sm mb-4">{t.searchScreenSubtitle}</p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-white" />
          <Input
            placeholder={t.searchInputPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-white/90 dark:bg-gray-700 border-0 text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-300"
          />
        </div>
      </div>

      {/* Results */}
      <div className="p-6 space-y-4 pb-24">
        {searchQuery && (
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">
              {filteredTips.length} resultado{filteredTips.length !== 1 ? "s" : ""}
            </Badge>
          </div>
        )}

        {filteredTips.map((tip: Tip) => {
          const categoryData = getTranslatedCategory(tip.category, language)
          return (
            <Card key={tip.id} className="cursor-pointer hover:shadow-lg transition-all" onClick={() => onTipSelect(tip)}>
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
                        className="text-muted-foreground hover:text-primary"
                      >
                        <Star className={`w-4 h-4 ${favorites.includes(tip.id) ? "fill-current text-primary" : ""}`} />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {searchQuery && filteredTips.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">{t.noSearchResultsMessage}</p>
          </div>
        )}

        {!searchQuery && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">{t.searchScreenSubtitle}</p>
          </div>
        )}
      </div>
    </div>
  )
}
