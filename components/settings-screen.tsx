"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, Palette, Eye, Phone, Info, ChevronRight, Volume2, Type, Contrast, Languages } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useLanguage } from "@/hooks/use-language"
import type { Language } from "@/lib/translations"

interface SettingsScreenProps {
  onBack: () => void
  initialView?: "main" | "accessibility" | "emergency" | "about" | "language"
}

export function SettingsScreen({ onBack, initialView = "main" }: SettingsScreenProps) {
  const [currentView, setCurrentView] = useState<"main" | "accessibility" | "emergency" | "about" | "language">(initialView)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    setCurrentView(initialView)
  }, [initialView])

  const [fontSize, setFontSize] = useState([16])
  const [contrast, setContrast] = useState([100]) // Mudança: padrão 100% (brilho normal)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [offlineMode, setOfflineMode] = useState(true)

  // Carregar configurações salvas ao montar o componente
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedFontSize = localStorage.getItem("accessibility-font-size")
      const savedContrast = localStorage.getItem("accessibility-contrast")
      const savedVoice = localStorage.getItem("accessibility-voice")
      
      if (savedFontSize) setFontSize([parseInt(savedFontSize)])
      if (savedContrast) setContrast([parseInt(savedContrast)])
      if (savedVoice) setVoiceEnabled(JSON.parse(savedVoice))
    }
  }, [])

  // Salvar configurações quando alteradas
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessibility-font-size", fontSize[0].toString())
      // Aplicar tamanho da fonte ao root apenas se diferente do padrão
      if (fontSize[0] !== 16) {
        document.documentElement.style.fontSize = `${fontSize[0]}px`
      } else {
        document.documentElement.style.fontSize = ''
      }
    }
  }, [fontSize])

  // Função para aplicar brilho (não contraste)
  const applyBrightness = (brightnessValue: number) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessibility-contrast", brightnessValue.toString())
      // Aplicar brilho apenas se diferente do padrão (100%)
      if (brightnessValue !== 100) {
        document.documentElement.style.filter = `brightness(${brightnessValue}%)`
      } else {
        document.documentElement.style.filter = ''
      }
    }
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessibility-voice", JSON.stringify(voiceEnabled))
    }
  }, [voiceEnabled])

  // Função para leitura em voz alta (pode ser exportada e usada em outros componentes)
  const speakText = (text: string) => {
    if (voiceEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      
      // Configurar idioma baseado na seleção atual
      switch (language) {
        case 'pt':
          utterance.lang = 'pt-BR'
          break
        case 'es':
          utterance.lang = 'es-ES'
          break
        case 'en':
          utterance.lang = 'en-US'
          break
        default:
          utterance.lang = 'pt-BR'
      }
      
      utterance.rate = 0.8
      utterance.pitch = 1
      speechSynthesis.speak(utterance)
    }
  }

  // Adicionar funcionalidade de clique duplo para ler texto
  useEffect(() => {
    if (voiceEnabled) {
      const handleDoubleClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement
        const text = target.textContent || target.innerText
        if (text && text.trim()) {
          speakText(text.trim())
        }
      }

      document.addEventListener('dblclick', handleDoubleClick)
      return () => document.removeEventListener('dblclick', handleDoubleClick)
    }
  }, [voiceEnabled])

  if (currentView === "language") {
    const languages = [
      { code: 'pt' as Language, name: 'Português', flag: '🇧🇷' },
      { code: 'es' as Language, name: 'Español', flag: '🇪🇸' },
      { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
    ]

    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
        <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentView("main")}
              className="text-primary-foreground hover:bg-white/20 p-2"
            >
              <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
            <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.language}</h1>
          </div>
          <p className="text-gray-600 dark:text-primary-foreground/80 text-sm">{t.languageDescription}</p>
        </div>

        <div className="p-6 pb-32 space-y-4">
          {languages.map((lang) => (
            <Card
              key={lang.code}
              className={`cursor-pointer transition-all ${
                language === lang.code 
                  ? "border-primary bg-primary/5" 
                  : "hover:bg-accent/50"
              }`}
              onClick={() => setLanguage(lang.code)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{lang.flag}</span>
                    <div>
                      <p className="font-medium text-black dark:text-foreground">{lang.name}</p>
                    </div>
                  </div>
                  {language === lang.code && (
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (currentView === "accessibility") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
        <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentView("main")}
              className="text-primary-foreground hover:bg-white/20 p-2"
            >
              <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
            <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.accessibilityTitle}</h1>
          </div>
          <p className="text-gray-600 dark:text-primary-foreground/80 text-sm">{t.accessibilitySubtitle}</p>
        </div>

        <div className="p-6 pb-32 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-black dark:text-foreground">
                <Type className="w-5 h-5" />
                {t.fontSize}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Slider value={fontSize} onValueChange={setFontSize} max={24} min={12} step={1} className="w-full" />
                <p className="text-sm text-gray-600 dark:text-gray-400">{t.currentSize}: {fontSize[0]}px</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-black dark:text-foreground">
                <Contrast className="w-5 h-5" />
                {t.brightness}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Slider 
                  value={contrast} 
                  onValueChange={(value) => {
                    setContrast(value)
                    applyBrightness(value[0])
                  }} 
                  max={150} 
                  min={50} 
                  step={10} 
                  className="w-full" 
                />
                <p className="text-sm text-gray-600 dark:text-gray-400">{t.brightnessValue}: {contrast[0]}%</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5" />
                  <div>
                    <p className="font-medium text-black dark:text-foreground">{t.voiceReading}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t.voiceReadingDescription}</p>
                  </div>
                </div>
                <Switch checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <Button 
                  onClick={() => {
                    setFontSize([16])
                    setContrast([100])
                    setVoiceEnabled(false)
                    document.documentElement.style.fontSize = ''
                    document.documentElement.style.filter = ''
                  }}
                  variant="outline" 
                  className="w-full bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 dark:text-gray-300"
                >
                  {t.restoreDefaults}
                </Button>
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  {t.voiceTip}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (currentView === "emergency") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
        <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentView("main")}
              className="text-primary-foreground hover:bg-white/20 p-2"
            >
              <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
            <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.emergencyNumbersTitle}</h1>
          </div>
          <p className="text-gray-600 dark:text-primary-foreground/80 text-sm">{t.emergencyNumbersDescription}</p>
        </div>

        <div className="p-6 pb-32 space-y-4">
          {[
            { name: t.samu, number: "192", description: t.samuDescription },
            { name: t.firefighters, number: "193", description: t.firefightersDescription },
            { name: t.militaryPolice, number: "190", description: t.militaryPoliceDescription },
            { name: t.civilPolice, number: "197", description: t.civilPoliceDescription },
            { name: t.civilDefense, number: "199", description: t.civilDefenseDescription },
            {
              name: t.toxicologyCenter,
              number: "0800 722 6001",
              description: t.toxicologyCenterDescription,
            },
          ].map((contact, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg text-black dark:text-foreground">{contact.name}</p>
                    <p className="text-2xl font-bold text-primary">{contact.number}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{contact.description}</p>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (currentView === "about") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
        <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentView("main")}
              className="text-primary-foreground hover:bg-white/20 p-2"
            >
              <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
            </Button>
            <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.aboutTitle}</h1>
          </div>
          <p className="text-gray-600 dark:text-primary-foreground/80 text-sm">{t.aboutSubtitle}</p>
        </div>

        <div className="p-6 pb-32 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div>
                <p className="font-bold text-lg text-black dark:text-foreground">{t.appTitle}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t.appSubtitle}</p>
              </div>
              <div>
                <p className="font-medium text-black dark:text-foreground">{t.version}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">2.0.0</p>
              </div>
              <div>
                <p className="font-medium text-black dark:text-foreground">{t.extensionProject}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.extensionProjectDescription}
                </p>
              </div>
              <div>
                <p className="font-medium text-black dark:text-foreground">{t.developmentTeam}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.developmentTeamDescription}
                </p>
              </div>
              <div>
                <p className="font-medium text-black dark:text-foreground">{t.objective}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.objectiveDescription}
                </p>
              </div>
              <div>
                <p className="font-medium text-black dark:text-foreground">{t.credits}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.creditsDescription}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      <div className="bg-primary text-primary-foreground p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-primary-foreground hover:bg-white/20 p-2">
            <ArrowLeft className="w-5 h-5 text-black dark:text-primary-foreground" />
          </Button>
          <h1 className="text-xl font-bold text-black dark:text-primary-foreground">{t.settingsTitle}</h1>
        </div>
        <p className="text-gray-600 dark:text-primary-foreground/80 text-sm">{t.settingsSubtitle}</p>
      </div>

      <div className="p-4 pb-32 space-y-4">
        {/* Theme Settings */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-black dark:text-foreground">{t.theme}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.themeDescription}</p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        {/* Accessibility */}
        <Card
          className="cursor-pointer hover:bg-accent/50 transition-colors"
          onClick={() => setCurrentView("accessibility")}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-black dark:text-foreground">{t.accessibility}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.accessibilityDescription}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* Language */}
        <Card
          className="cursor-pointer hover:bg-accent/50 transition-colors"
          onClick={() => setCurrentView("language")}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-black dark:text-foreground">{t.language}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.languageDescription}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* Emergency Numbers */}
        <Card
          className="cursor-pointer hover:bg-accent/50 transition-colors"
          onClick={() => setCurrentView("emergency")}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-black dark:text-foreground">{t.emergencyNumbersTitle}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.emergencyNumbersDescription}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* About App */}
        <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setCurrentView("about")}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Info className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-black dark:text-foreground">{t.aboutApp}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.aboutAppDescription}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
