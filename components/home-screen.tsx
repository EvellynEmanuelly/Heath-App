"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, Star, Settings, Phone, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useLanguage } from "@/hooks/use-language"
import { getTranslatedCategory, getTranslatedTips } from "@/lib/translated-health-data"
import type { Category, Tip } from "@/types/health"

interface HomeScreenProps {
  onCategorySelect: (category: Category) => void
  onTipSelect: (tip: Tip) => void
  onSearchClick?: () => void
  onSettingsClick?: () => void
  onEmergencyClick?: () => void
  favorites: string[]
  onToggleFavorite: (tipId: string) => void
}

export function HomeScreen({
  onCategorySelect,
  onTipSelect,
  onSearchClick,
  onSettingsClick,
  onEmergencyClick,
  favorites,
  onToggleFavorite,
}: HomeScreenProps) {
  const { t, language } = useLanguage()
  const allTips = getTranslatedTips(language)
  const quickAccessTips = allTips.slice(0, 3)

  const mainCategories = ["primeiros-socorros", "doencas-comuns"] as Category[]

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Heart className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-balance text-black dark:text-primary-foreground">
                {t.appTitle}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={onSettingsClick}
              className="text-primary-foreground hover:bg-white/20 p-2"
            >
              <Settings className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
          </div>
        </div>
        <p className="text-gray-500 dark:text-primary-foreground/80 text-sm">{t.appSubtitle}</p>
      </div>

      {/* Search Field */}
      <div className="p-6 pb-4">
        <div className="relative">
          <Input
            placeholder={t.searchPlaceholder}
            className="pl-12 pr-4 bg-gray-200 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 shadow-sm cursor-pointer rounded-lg h-12 w-full text-black dark:text-white"
            readOnly
            onClick={onSearchClick}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-600 dark:text-gray-300 pointer-events-none" />
        </div>
      </div>

      <div className="px-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-black dark:text-foreground mb-4">{t.emergencyNumbers}</h2>
          <Card
            className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 cursor-pointer hover:bg-red-100 dark:hover:bg-red-950/30 transition-colors"
            onClick={onEmergencyClick}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="font-bold text-sm text-red-800 dark:text-red-200">{t.emergencyNumbers}</p>
                    <p className="text-xs text-red-600 dark:text-red-400">{t.emergencyDescription}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-black dark:text-foreground">{t.mainCategories}</h2>
          <div className="grid grid-cols-1 gap-3 mt-4">
            {mainCategories.map((key) => {
              const category = getTranslatedCategory(key, language)
              return (
                <Button
                  key={key}
                  variant="outline"
                  className="h-auto p-4 justify-start bg-card hover:bg-card/90 border-0 shadow-sm"
                  onClick={() => onCategorySelect(key)}
                >
                  <div className="flex items-center gap-4 w-full">
                    <div
                      className={`w-10 h-10 rounded-full ${category.color} flex items-center justify-center flex-shrink-0`}
                    >
                      {category.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-medium text-sm text-black dark:text-foreground">{category.title}</h3>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.tips.length}
                    </Badge>
                  </div>
                </Button>
              )
            })}
          </div>

          <div className="text-center py-2">
            <p className="text-sm text-muted-foreground">
              {t.categoriesAccess}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Access Tips */}
      <div className="px-6 pb-24 mt-6">
        <h2 className="text-lg font-semibold text-black dark:text-foreground mb-4">{t.featuredTips}</h2>
        <div className="space-y-3">
          {quickAccessTips.map((tip: Tip) => {
            const categoryData = getTranslatedCategory(tip.category, language)
            return (
              <Card
                key={tip.id}
                className="cursor-pointer hover:shadow-md transition-all"
                onClick={() => onTipSelect(tip)}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className={`${categoryData.color} p-2 rounded-lg flex-shrink-0`}>{tip.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-black dark:text-foreground">{tip.title}</h4>
                    <p className="text-xs text-muted-foreground text-pretty">{tip.description}</p>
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
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
