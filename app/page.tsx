"use client"

import { useState, useEffect } from "react"
import { HomeScreen } from "@/components/home-screen"
import { CategoryScreen } from "@/components/category-screen"
import { CategoriesListScreen } from "@/components/categories-list-screen"
import { DetailScreen } from "@/components/detail-screen"
import { SearchScreen } from "@/components/search-screen"
import { FavoritesScreen } from "@/components/favorites-screen"
import { SettingsScreen } from "@/components/settings-screen"
import { BottomNavigation } from "@/components/bottom-navigation"
import { ThemeProvider } from "@/components/theme-provider"
import type { Screen, Category, Tip } from "@/types/health"

export default function HealthApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [favorites, setFavorites] = useState<string[]>([])
  const [cameFromCategoriesList, setCameFromCategoriesList] = useState(false)
  const [settingsInitialView, setSettingsInitialView] = useState<"main" | "accessibility" | "emergency" | "about">(
    "main",
  )

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedFavorites = localStorage.getItem("health-app-favorites")
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites))
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("health-app-favorites", JSON.stringify(favorites))
    }
  }, [favorites])

  const toggleFavorite = (tipId: string) => {
    setFavorites((prev) => (prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId]))
  }

  const handleSearchNavigation = () => {
    setCurrentScreen("search")
  }

  const handleSettingsNavigation = () => {
    setSettingsInitialView("main")
    setCurrentScreen("settings")
  }

  const handleEmergencyNavigation = () => {
    setSettingsInitialView("emergency")
    setCurrentScreen("settings")
  }

  const handleCategoriesNavigation = () => {
    setCurrentScreen("categories-list")
    setSelectedCategory(null)
  }

  const handleScreenChange = (screen: Screen) => {
    console.log("[v0] Screen change requested:", screen)
    setCurrentScreen(screen)
    console.log("[v0] Navigating to screen:", screen)

    // Reset states when changing screens
    if (screen !== "category") {
      setSelectedCategory(null)
      setCameFromCategoriesList(false)
    }
  }

  // App now opens directly without login screen

  return (
    <ThemeProvider>
      <div className="max-w-md mx-auto bg-background min-h-screen relative">
        {currentScreen === "home" && (
          <HomeScreen
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCurrentScreen("category")
              setCameFromCategoriesList(false)
            }}
            onTipSelect={(tip) => {
              setSelectedTip(tip)
              setCurrentScreen("detail")
            }}
            onSearchClick={handleSearchNavigation}
            onSettingsClick={handleSettingsNavigation}
            onEmergencyClick={handleEmergencyNavigation}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "categories-list" && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCurrentScreen("category")
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {currentScreen === "category" && !selectedCategory && (
          <CategoriesListScreen
            onBack={() => setCurrentScreen("home")}
            onCategorySelect={(category) => {
              setSelectedCategory(category)
              setCameFromCategoriesList(true)
            }}
          />
        )}

        {currentScreen === "category" && selectedCategory && (
          <CategoryScreen
            category={selectedCategory}
            onBack={() => {
              if (cameFromCategoriesList) {
                setCurrentScreen("categories-list")
                setSelectedCategory(null)
                setCameFromCategoriesList(false)
              } else {
                setCurrentScreen("home")
              }
            }}
            onTipSelect={(tip) => {
              setSelectedTip(tip)
              setCurrentScreen("detail")
            }}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "detail" && selectedTip && (
          <DetailScreen
            tip={selectedTip}
            onBack={() => setCurrentScreen(selectedCategory ? "category" : "home")}
            isFavorite={favorites.includes(selectedTip.id)}
            onToggleFavorite={() => toggleFavorite(selectedTip.id)}
          />
        )}

        {currentScreen === "search" && (
          <SearchScreen
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onTipSelect={(tip) => {
              setSelectedTip(tip)
              setCurrentScreen("detail")
            }}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "favorites" && (
          <FavoritesScreen
            favorites={favorites}
            onTipSelect={(tip) => {
              setSelectedTip(tip)
              setCurrentScreen("detail")
            }}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "settings" && (
          <SettingsScreen onBack={() => setCurrentScreen("home")} initialView={settingsInitialView} />
        )}

        <BottomNavigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
      </div>
    </ThemeProvider>
  )
}
