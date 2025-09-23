export type Language = 'pt' | 'es' | 'en'

export interface Translation {
  // Header
  appTitle: string
  appSubtitle: string
  
  // Navigation
  home: string
  categories: string
  favorites: string
  search: string
  settings: string
  
  // Bottom Navigation
  categoriesAccess: string
  
  // Home Screen
  emergencyNumbers: string
  emergencyDescription: string
  mainCategories: string
  featuredTips: string
  searchPlaceholder: string
  
  // Settings
  settingsTitle: string
  settingsSubtitle: string
  theme: string
  themeDescription: string
  accessibility: string
  accessibilityDescription: string
  language: string
  languageDescription: string
  emergencyNumbersTitle: string
  emergencyNumbersDescription: string
  aboutApp: string
  aboutAppDescription: string
  
  // Accessibility
  accessibilityTitle: string
  accessibilitySubtitle: string
  fontSize: string
  currentSize: string
  brightness: string
  brightnessValue: string
  voiceReading: string
  voiceReadingDescription: string
  restoreDefaults: string
  voiceTip: string
  
  // Emergency Contacts
  samu: string
  firefighters: string
  militaryPolice: string
  civilPolice: string
  civilDefense: string
  toxicologyCenter: string
  samuDescription: string
  firefightersDescription: string
  militaryPoliceDescription: string
  civilPoliceDescription: string
  civilDefenseDescription: string
  toxicologyCenterDescription: string
  
  // About
  aboutTitle: string
  aboutSubtitle: string
  version: string
  extensionProject: string
  extensionProjectDescription: string
  developmentTeam: string
  developmentTeamDescription: string
  objective: string
  objectiveDescription: string
  credits: string
  creditsDescription: string
  
  // Categories
  firstAid: string
  firstAidDescription: string
  commonDiseases: string
  commonDiseasesDescription: string
  mentalHealth: string
  mentalHealthDescription: string
  prevention: string
  preventionDescription: string
  
  // First Aid Tips
  cutsAndScrapes: string
  cutsAndScrapesDescription: string
  minorBurns: string
  minorBurnsDescription: string
  choking: string
  chokingDescription: string
  fainting: string
  faintingDescription: string
  
  // Screen Titles
  categoriesListTitle: string
  categoriesListSubtitle: string
  categoryScreenTitle: string
  searchScreenTitle: string
  searchScreenSubtitle: string
  favoritesScreenTitle: string
  favoritesScreenSubtitle: string
  noFavoritesMessage: string
  noSearchResultsMessage: string
  searchInputPlaceholder: string
  
  // Common
  back: string
  loading: string
  error: string
  noResults: string
  
  // Detail Screen
  instructions: string
  importantNote: string
  importantNoteText: string
}

export const translations: Record<Language, Translation> = {
  pt: {
    // Header
    appTitle: "Guia de Saúde Básica",
    appSubtitle: "Seu guia de saúde e bem-estar",
    
    // Navigation
    home: "Início",
    categories: "Categorias",
    favorites: "Favoritos",
    search: "Buscar",
    settings: "Configurações",
    
    // Bottom Navigation
    categoriesAccess: "Acesse mais categorias através do menu \"Categorias\" na barra inferior",
    
    // Home Screen
    emergencyNumbers: "Números de Emergência",
    emergencyDescription: "SAMU, Bombeiros, Polícia e mais",
    mainCategories: "Categorias Principais",
    featuredTips: "Dicas em Destaque",
    searchPlaceholder: "Buscar dicas de saúde...",
    
    // Settings
    settingsTitle: "Configurações",
    settingsSubtitle: "Gerencie suas preferências",
    theme: "Tema",
    themeDescription: "Claro ou escuro",
    accessibility: "Acessibilidade",
    accessibilityDescription: "Fonte, contraste e voz",
    language: "Idioma",
    languageDescription: "Português, Espanhol, Inglês",
    emergencyNumbersTitle: "Números de Emergência",
    emergencyNumbersDescription: "SAMU, Bombeiros, Polícia",
    aboutApp: "Sobre o App",
    aboutAppDescription: "Projeto, créditos e versão",
    
    // Accessibility
    accessibilityTitle: "Acessibilidade",
    accessibilitySubtitle: "Ajuste as opções de acessibilidade",
    fontSize: "Tamanho da Fonte",
    currentSize: "Tamanho atual",
    brightness: "Brilho da Tela",
    brightnessValue: "Brilho",
    voiceReading: "Leitura em Voz Alta",
    voiceReadingDescription: "Ativar narração de textos",
    restoreDefaults: "Restaurar Configurações Padrão",
    voiceTip: "Dica: Clique duas vezes em qualquer texto para ouvi-lo quando a leitura em voz alta estiver ativada",
    
    // Emergency Contacts
    samu: "SAMU",
    firefighters: "Bombeiros",
    militaryPolice: "Polícia Militar",
    civilPolice: "Polícia Civil",
    civilDefense: "Defesa Civil",
    toxicologyCenter: "Centro de Informações Toxicológicas",
    samuDescription: "Serviço de Atendimento Móvel de Urgência",
    firefightersDescription: "Corpo de Bombeiros",
    militaryPoliceDescription: "Emergências policiais",
    civilPoliceDescription: "Delegacia de polícia",
    civilDefenseDescription: "Emergências ambientais",
    toxicologyCenterDescription: "Intoxicações e envenenamentos",
    
    // About
    aboutTitle: "Sobre o App",
    aboutSubtitle: "Informações do aplicativo",
    version: "Versão",
    extensionProject: "Projeto Extensionista",
    extensionProjectDescription: "Desenvolvido como parte de um projeto de extensão universitária com foco em democratizar o acesso à informação de saúde básica.",
    developmentTeam: "Equipe de Desenvolvimento",
    developmentTeamDescription: "Estudantes de Ciências da Computação",
    objective: "Objetivo",
    objectiveDescription: "Fornecer informações confiáveis sobre saúde básica, primeiros socorros e prevenção de doenças para a comunidade.",
    credits: "Créditos",
    creditsDescription: "Agradecemos a dedicação de todo grupo, ao suporte do professor e a colaboração de todos os envolvidos.",
    
    // Categories
    firstAid: "Primeiros Socorros",
    firstAidDescription: "Cuidados emergenciais básicos",
    commonDiseases: "Doenças Comuns",
    commonDiseasesDescription: "Sintomas e cuidados para doenças frequentes",
    mentalHealth: "Saúde Mental",
    mentalHealthDescription: "Cuidados com o bem-estar emocional",
    prevention: "Prevenção",
    preventionDescription: "Medidas preventivas para manter a saúde",
    
    // First Aid Tips
    cutsAndScrapes: "Cortes e Arranhões",
    cutsAndScrapesDescription: "Como tratar ferimentos superficiais",
    minorBurns: "Queimaduras Leves",
    minorBurnsDescription: "Tratamento para queimaduras de primeiro grau",
    choking: "Engasgo",
    chokingDescription: "Manobra de Heimlich para desobstrução",
    fainting: "Desmaio",
    faintingDescription: "Como agir quando alguém desmaia",
    
    // Screen Titles
    categoriesListTitle: "Todas as Categorias",
    categoriesListSubtitle: "Explore todos os tópicos de saúde",
    categoryScreenTitle: "Categoria",
    searchScreenTitle: "Buscar",
    searchScreenSubtitle: "Encontre dicas específicas de saúde",
    favoritesScreenTitle: "Favoritos",
    favoritesScreenSubtitle: "Suas dicas salvas",
    noFavoritesMessage: "Você ainda não tem dicas favoritas. Toque na estrela para adicionar dicas aos favoritos.",
    noSearchResultsMessage: "Nenhuma dica encontrada. Tente usar outras palavras-chave.",
    searchInputPlaceholder: "Digite para buscar...",
    
    // Common
    back: "Voltar",
    loading: "Carregando...",
    error: "Erro",
    noResults: "Nenhum resultado",
    
    // Detail Screen
    instructions: "Instruções",
    importantNote: "Nota Importante",
    importantNoteText: "Em casos de emergência médica, ligue 192 (SAMU) ou procure o hospital mais próximo.",
  },
  
  es: {
    // Header
    appTitle: "Guía de Salud Básica",
    appSubtitle: "Tu guía de salud y bienestar",
    
    // Navigation
    home: "Inicio",
    categories: "Categorías",
    favorites: "Favoritos",
    search: "Buscar",
    settings: "Configuraciones",
    
    // Bottom Navigation
    categoriesAccess: "Accede a más categorías a través del menú \"Categorías\" en la barra inferior",
    
    // Home Screen
    emergencyNumbers: "Números de Emergencia",
    emergencyDescription: "SAMU, Bomberos, Policía y más",
    mainCategories: "Categorías Principales",
    featuredTips: "Consejos Destacados",
    searchPlaceholder: "Buscar consejos de salud...",
    
    // Settings
    settingsTitle: "Configuraciones",
    settingsSubtitle: "Gestiona tus preferencias",
    theme: "Tema",
    themeDescription: "Claro u oscuro",
    accessibility: "Accesibilidad",
    accessibilityDescription: "Fuente, contraste y voz",
    language: "Idioma",
    languageDescription: "Portugués, Español, Inglés",
    emergencyNumbersTitle: "Números de Emergencia",
    emergencyNumbersDescription: "SAMU, Bomberos, Policía",
    aboutApp: "Acerca de la App",
    aboutAppDescription: "Proyecto, créditos y versión",
    
    // Accessibility
    accessibilityTitle: "Accesibilidad",
    accessibilitySubtitle: "Ajusta las opciones de accesibilidad",
    fontSize: "Tamaño de Fuente",
    currentSize: "Tamaño actual",
    brightness: "Brillo de Pantalla",
    brightnessValue: "Brillo",
    voiceReading: "Lectura en Voz Alta",
    voiceReadingDescription: "Activar narración de textos",
    restoreDefaults: "Restaurar Configuraciones Predeterminadas",
    voiceTip: "Consejo: Haz doble clic en cualquier texto para escucharlo cuando la lectura en voz alta esté activada",
    
    // Emergency Contacts
    samu: "SAMU",
    firefighters: "Bomberos",
    militaryPolice: "Policía Militar",
    civilPolice: "Policía Civil",
    civilDefense: "Defensa Civil",
    toxicologyCenter: "Centro de Información Toxicológica",
    samuDescription: "Servicio de Atención Móvil de Urgencia",
    firefightersDescription: "Cuerpo de Bomberos",
    militaryPoliceDescription: "Emergencias policiales",
    civilPoliceDescription: "Comisaría de policía",
    civilDefenseDescription: "Emergencias ambientales",
    toxicologyCenterDescription: "Intoxicaciones y envenenamientos",
    
    // About
    aboutTitle: "Acerca de la App",
    aboutSubtitle: "Información de la aplicación",
    version: "Versión",
    extensionProject: "Proyecto de Extensión",
    extensionProjectDescription: "Desarrollado como parte de un proyecto de extensión universitaria con enfoque en democratizar el acceso a información de salud básica.",
    developmentTeam: "Equipo de Desarrollo",
    developmentTeamDescription: "Estudiantes de Ciencias de la Computación",
    objective: "Objetivo",
    objectiveDescription: "Proporcionar información confiable sobre salud básica, primeros auxilios y prevención de enfermedades para la comunidad.",
    credits: "Créditos",
    creditsDescription: "Agradecemos la dedicación de todo el grupo, el apoyo del profesor y la colaboración de todos los involucrados.",
    
    // Categories
    firstAid: "Primeros Auxilios",
    firstAidDescription: "Cuidados de emergencia básicos",
    commonDiseases: "Enfermedades Comunes",
    commonDiseasesDescription: "Síntomas y cuidados para enfermedades frecuentes",
    mentalHealth: "Salud Mental",
    mentalHealthDescription: "Cuidados del bienestar emocional",
    prevention: "Prevención",
    preventionDescription: "Medidas preventivas para mantener la salud",
    
    // First Aid Tips
    cutsAndScrapes: "Cortes y Rasguños",
    cutsAndScrapesDescription: "Cómo tratar heridas superficiales",
    minorBurns: "Quemaduras Leves",
    minorBurnsDescription: "Tratamiento para quemaduras de primer grado",
    choking: "Atragantamiento",
    chokingDescription: "Maniobra de Heimlich para desobstrucción",
    fainting: "Desmayo",
    faintingDescription: "Cómo actuar cuando alguien se desmaya",
    
    // Screen Titles
    categoriesListTitle: "Todas las Categorías",
    categoriesListSubtitle: "Explora todos los temas de salud",
    categoryScreenTitle: "Categoría",
    searchScreenTitle: "Buscar",
    searchScreenSubtitle: "Encuentra consejos específicos de salud",
    favoritesScreenTitle: "Favoritos",
    favoritesScreenSubtitle: "Tus consejos guardados",
    noFavoritesMessage: "Aún no tienes consejos favoritos. Toca la estrella para agregar consejos a favoritos.",
    noSearchResultsMessage: "No se encontraron consejos. Intenta usar otras palabras clave.",
    searchInputPlaceholder: "Escribe para buscar...",
    
    // Common
    back: "Volver",
    loading: "Cargando...",
    error: "Error",
    noResults: "Sin resultados",
    
    // Detail Screen
    instructions: "Instrucciones",
    importantNote: "Nota Importante",
    importantNoteText: "En casos de emergencia médica, llama al número de emergencias o acude al hospital más cercano.",
  },
  
  en: {
    // Header
    appTitle: "Basic Health Guide",
    appSubtitle: "Your health and wellness guide",
    
    // Navigation
    home: "Home",
    categories: "Categories",
    favorites: "Favorites",
    search: "Search",
    settings: "Settings",
    
    // Bottom Navigation
    categoriesAccess: "Access more categories through the \"Categories\" menu in the bottom bar",
    
    // Home Screen
    emergencyNumbers: "Emergency Numbers",
    emergencyDescription: "SAMU, Firefighters, Police and more",
    mainCategories: "Main Categories",
    featuredTips: "Featured Tips",
    searchPlaceholder: "Search health tips...",
    
    // Settings
    settingsTitle: "Settings",
    settingsSubtitle: "Manage your preferences",
    theme: "Theme",
    themeDescription: "Light or dark",
    accessibility: "Accessibility",
    accessibilityDescription: "Font, contrast and voice",
    language: "Language",
    languageDescription: "Portuguese, Spanish, English",
    emergencyNumbersTitle: "Emergency Numbers",
    emergencyNumbersDescription: "SAMU, Firefighters, Police",
    aboutApp: "About App",
    aboutAppDescription: "Project, credits and version",
    
    // Accessibility
    accessibilityTitle: "Accessibility",
    accessibilitySubtitle: "Adjust accessibility options",
    fontSize: "Font Size",
    currentSize: "Current size",
    brightness: "Screen Brightness",
    brightnessValue: "Brightness",
    voiceReading: "Voice Reading",
    voiceReadingDescription: "Enable text narration",
    restoreDefaults: "Restore Default Settings",
    voiceTip: "Tip: Double-click on any text to hear it when voice reading is enabled",
    
    // Emergency Contacts
    samu: "SAMU",
    firefighters: "Firefighters",
    militaryPolice: "Military Police",
    civilPolice: "Civil Police",
    civilDefense: "Civil Defense",
    toxicologyCenter: "Toxicology Information Center",
    samuDescription: "Mobile Emergency Care Service",
    firefightersDescription: "Fire Department",
    militaryPoliceDescription: "Police emergencies",
    civilPoliceDescription: "Police station",
    civilDefenseDescription: "Environmental emergencies",
    toxicologyCenterDescription: "Poisoning and intoxications",
    
    // About
    aboutTitle: "About App",
    aboutSubtitle: "Application information",
    version: "Version",
    extensionProject: "Extension Project",
    extensionProjectDescription: "Developed as part of a university extension project focused on democratizing access to basic health information.",
    developmentTeam: "Development Team",
    developmentTeamDescription: "Computer Science Students",
    objective: "Objective",
    objectiveDescription: "Provide reliable information about basic health, first aid and disease prevention to the community.",
    credits: "Credits",
    creditsDescription: "We thank the dedication of the entire group, the teacher's support and the collaboration of everyone involved.",
    
    // Categories
    firstAid: "First Aid",
    firstAidDescription: "Basic emergency care",
    commonDiseases: "Common Diseases",
    commonDiseasesDescription: "Symptoms and care for frequent diseases",
    mentalHealth: "Mental Health",
    mentalHealthDescription: "Emotional wellness care",
    prevention: "Prevention",
    preventionDescription: "Preventive measures to maintain health",
    
    // First Aid Tips
    cutsAndScrapes: "Cuts and Scrapes",
    cutsAndScrapesDescription: "How to treat superficial wounds",
    minorBurns: "Minor Burns",
    minorBurnsDescription: "Treatment for first-degree burns",
    choking: "Choking",
    chokingDescription: "Heimlich maneuver for obstruction",
    fainting: "Fainting",
    faintingDescription: "How to act when someone faints",
    
    // Screen Titles
    categoriesListTitle: "All Categories",
    categoriesListSubtitle: "Explore all health topics",
    categoryScreenTitle: "Category",
    searchScreenTitle: "Search",
    searchScreenSubtitle: "Find specific health tips",
    favoritesScreenTitle: "Favorites",
    favoritesScreenSubtitle: "Your saved tips",
    noFavoritesMessage: "You don't have any favorite tips yet. Tap the star to add tips to favorites.",
    noSearchResultsMessage: "No tips found. Try using other keywords.",
    searchInputPlaceholder: "Type to search...",
    
    // Common
    back: "Back",
    loading: "Loading...",
    error: "Error",
    noResults: "No results",
    
    // Detail Screen
    instructions: "Instructions",
    importantNote: "Important Note",
    importantNoteText: "In medical emergencies, call emergency services or go to the nearest hospital.",
  },
}