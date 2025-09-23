import { healthData, getAllTips } from '@/data/health-data'
import { healthDataTranslations } from '@/lib/health-translations'
import type { Language } from '@/lib/translations'
import type { Category, Tip, HealthData } from '@/types/health'

export function getTranslatedCategory(categoryKey: Category, language: Language) {
  const originalCategory = healthData[categoryKey]
  const translations = healthDataTranslations[language]
  
  if (!originalCategory || !translations.categories[categoryKey]) {
    return originalCategory
  }

  return {
    ...originalCategory,
    title: translations.categories[categoryKey].title,
    description: translations.categories[categoryKey].description
  }
}

export function getTranslatedTip(tip: Tip, language: Language) {
  const translations = healthDataTranslations[language]
  
  if (!translations.tips[tip.id]) {
    return tip
  }

  return {
    ...tip,
    title: translations.tips[tip.id].title,
    description: translations.tips[tip.id].description,
    content: translations.tips[tip.id].content
  }
}

export function getTranslatedHealthData(language: Language): HealthData {
  const translatedData: HealthData = {}
  
  Object.keys(healthData).forEach((categoryKey) => {
    const category = categoryKey as Category
    const originalCategory = healthData[category]
    const categoryTranslations = healthDataTranslations[language]?.categories[category]
    
    if (categoryTranslations) {
      translatedData[category] = {
        ...originalCategory,
        title: categoryTranslations.title,
        description: categoryTranslations.description,
        tips: originalCategory.tips.map(tip => getTranslatedTip(tip, language))
      }
    } else {
      translatedData[category] = originalCategory
    }
  })
  
  return translatedData
}

export function getTranslatedTips(language: Language): Tip[] {
  const allTips = getAllTips()
  return allTips.map(tip => getTranslatedTip(tip, language))
}

export function searchTranslatedTips(query: string, language: Language): Tip[] {
  const translatedTips = getTranslatedTips(language)
  const lowerQuery = query.toLowerCase()
  
  return translatedTips.filter(tip => 
    tip.title.toLowerCase().includes(lowerQuery) ||
    tip.description.toLowerCase().includes(lowerQuery) ||
    tip.content.toLowerCase().includes(lowerQuery)
  )
}