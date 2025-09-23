"use client"

import { Button } from "@/components/ui/button"
import { Home, Grid3X3, Search, Star } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import type { Screen } from "@/types/health"

interface BottomNavigationProps {
  currentScreen: Screen
  onScreenChange: (screen: Screen) => void
}

export function BottomNavigation({ currentScreen, onScreenChange }: BottomNavigationProps) {
  const { t } = useLanguage()
  
  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-card border-t border-border">
      <div className="flex items-center justify-around py-3 px-6">
        <Button
          variant={currentScreen === "home" ? "default" : "ghost"}
          size="sm"
          onClick={() => onScreenChange("home")}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Home className="w-4 h-4 text-black dark:text-current" />
          <span className="text-xs text-black dark:text-current">{t.home}</span>
        </Button>

        <Button
          variant={currentScreen === "categories-list" ? "default" : "ghost"}
          size="sm"
          onClick={() => {
            console.log("[v0] Categories button clicked, navigating to categories-list")
            onScreenChange("categories-list")
          }}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Grid3X3 className="w-4 h-4 text-black dark:text-current" />
          <span className="text-xs text-black dark:text-current">{t.categories}</span>
        </Button>

        <Button
          variant={currentScreen === "search" ? "default" : "ghost"}
          size="sm"
          onClick={() => onScreenChange("search")}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Search className="w-4 h-4 text-black dark:text-current" />
          <span className="text-xs text-black dark:text-current">{t.search}</span>
        </Button>

        <Button
          variant={currentScreen === "favorites" ? "default" : "ghost"}
          size="sm"
          onClick={() => onScreenChange("favorites")}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Star className="w-4 h-4 text-black dark:text-current" />
          <span className="text-xs text-black dark:text-current">{t.favorites}</span>
        </Button>
      </div>
    </div>
  )
}
