import type { Language } from './translations'

export interface HealthDataTranslations {
  categories: {
    [key: string]: {
      title: string
      description: string
    }
  }
  tips: {
    [key: string]: {
      title: string
      description: string
      content: string
    }
  }
}

export const healthDataTranslations: Record<Language, HealthDataTranslations> = {
  pt: {
    categories: {
      "primeiros-socorros": {
        title: "Primeiros Socorros",
        description: "Cuidados emergenciais básicos"
      },
      "doencas-comuns": {
        title: "Doenças Comuns",
        description: "Sintomas e cuidados para doenças frequentes"
      },
      "saude-mental": {
        title: "Saúde Mental",
        description: "Cuidados com o bem-estar emocional"
      },
      "prevencao": {
        title: "Prevenção",
        description: "Medidas preventivas para manter a saúde"
      }
    },
    tips: {
      "1": {
        title: "Cortes e Arranhões",
        description: "Como tratar ferimentos superficiais",
        content: "1. Lave as mãos antes de tocar no ferimento\n2. Limpe o ferimento com água limpa\n3. Aplique pressão para parar o sangramento\n4. Cubra com curativo limpo\n5. Procure ajuda médica se necessário\n\nSinais de alerta:\n• Sangramento que não para\n• Ferimento muito profundo\n• Sinais de infecção"
      },
      "2": {
        title: "Queimaduras Leves",
        description: "Tratamento para queimaduras de primeiro grau",
        content: "1. Resfrie a área com água fria por 10-15 minutos\n2. Não use gelo diretamente\n3. Aplique pomada específica se disponível\n4. Cubra com gaze estéril\n5. Evite estourar bolhas\n\nNão faça:\n• Não aplique pasta de dente\n• Não use manteiga ou óleo\n• Não fure bolhas"
      },
      "3": {
        title: "Engasgo",
        description: "Manobra de Heimlich para desobstrução",
        content: "Para adultos conscientes:\n1. Fique atrás da pessoa\n2. Coloque os braços ao redor da cintura\n3. Feche uma mão em punho\n4. Posicione acima do umbigo\n5. Faça compressões rápidas para cima\n\nPara bebês:\n• Vire de bruços no seu antebraço\n• Dê 5 pancadas nas costas\n• Vire e faça compressões no peito"
      },
      "4": {
        title: "Desmaio",
        description: "Como agir quando alguém desmaia",
        content: "1. Verifique se a pessoa responde\n2. Coloque-a deitada de costas\n3. Eleve as pernas (se não houver lesão)\n4. Afrouxe roupas apertadas\n5. Mantenha as vias aéreas livres\n\nQuando chamar emergência:\n• Não recupera consciência em 1 minuto\n• Tem convulsões\n• Dificuldade para respirar\n• Ferimento na cabeça"
      },
      "5": {
        title: "Resfriado Comum",
        description: "Sintomas e cuidados básicos",
        content: "Sintomas:\n• Coriza e congestão nasal\n• Espirros frequentes\n• Dor de garganta leve\n• Tosse seca\n• Mal-estar geral\n\nCuidados:\n1. Descanse bastante\n2. Beba muitos líquidos\n3. Use soro fisiológico no nariz\n4. Mantenha ambiente umidificado\n5. Procure médico se sintomas piorarem\n\nDuração: 7-10 dias normalmente"
      },
      "6": {
        title: "Dor de Cabeça",
        description: "Alívio para dores de cabeça tensionais",
        content: "Tipos comuns:\n• Tensional (mais comum)\n• Enxaqueca\n• Por sinusite\n\nAlívio imediato:\n1. Descanse em ambiente escuro e silencioso\n2. Aplique compressa fria na testa\n3. Massageie as têmporas suavemente\n4. Mantenha-se hidratado\n5. Evite estresse e ruídos\n\nQuando procurar médico:\n• Dor súbita e intensa\n• Febre alta\n• Rigidez no pescoço"
      },
      "7": {
        title: "Gripe",
        description: "Diferenças da gripe comum e cuidados",
        content: "Sintomas da gripe:\n• Febre alta (acima de 38°C)\n• Dores no corpo\n• Fadiga intensa\n• Tosse seca\n• Dor de garganta\n\nCuidados:\n1. Repouso absoluto\n2. Hidratação constante\n3. Alimentação leve\n4. Medicação conforme orientação médica\n5. Isolamento para evitar contágio\n\nPrevenção:\n• Vacinação anual\n• Higiene das mãos\n• Evitar aglomerações"
      }
    }
  },
  es: {
    categories: {
      "primeiros-socorros": {
        title: "Primeros Auxilios",
        description: "Cuidados de emergencia básicos"
      },
      "doencas-comuns": {
        title: "Enfermedades Comunes",
        description: "Síntomas y cuidados para enfermedades frecuentes"
      },
      "saude-mental": {
        title: "Salud Mental",
        description: "Cuidados del bienestar emocional"
      },
      "prevencao": {
        title: "Prevención",
        description: "Medidas preventivas para mantener la salud"
      }
    },
    tips: {
      "1": {
        title: "Cortes y Rasguños",
        description: "Cómo tratar heridas superficiales",
        content: "1. Lávese las manos antes de tocar la herida\n2. Limpie la herida con agua limpia\n3. Aplique presión para detener el sangrado\n4. Cubra con un vendaje limpio\n5. Busque ayuda médica si es necesario\n\nSeñales de alerta:\n• Sangrado que no se detiene\n• Herida muy profunda\n• Signos de infección"
      },
      "2": {
        title: "Quemaduras Leves",
        description: "Tratamiento para quemaduras de primer grado",
        content: "1. Enfríe el área con agua fría durante 10-15 minutos\n2. No use hielo directamente\n3. Aplique pomada específica si está disponible\n4. Cubra con gasa estéril\n5. Evite reventar ampollas\n\nNo haga:\n• No aplique pasta de dientes\n• No use mantequilla o aceite\n• No pinche las ampollas"
      },
      "3": {
        title: "Atragantamiento",
        description: "Maniobra de Heimlich para desobstrucción",
        content: "Para adultos conscientes:\n1. Póngase detrás de la persona\n2. Coloque los brazos alrededor de la cintura\n3. Cierre una mano en puño\n4. Posicione por encima del ombligo\n5. Haga compresiones rápidas hacia arriba\n\nPara bebés:\n• Voltee boca abajo en su antebrazo\n• Dé 5 golpes en la espalda\n• Voltee y haga compresiones en el pecho"
      },
      "4": {
        title: "Desmayo",
        description: "Cómo actuar cuando alguien se desmaya",
        content: "1. Verifique si la persona responde\n2. Acuéstela boca arriba\n3. Eleve las piernas (si no hay lesión)\n4. Afloje la ropa apretada\n5. Mantenga las vías respiratorias libres\n\nCuándo llamar emergencia:\n• No recupera conciencia en 1 minuto\n• Tiene convulsiones\n• Dificultad para respirar\n• Lesión en la cabeza"
      },
      "5": {
        title: "Resfriado Común",
        description: "Síntomas y cuidados básicos",
        content: "Síntomas:\n• Secreción y congestión nasal\n• Estornudos frecuentes\n• Dolor de garganta leve\n• Tos seca\n• Malestar general\n\nCuidados:\n1. Descanse mucho\n2. Beba muchos líquidos\n3. Use suero fisiológico en la nariz\n4. Mantenga el ambiente humidificado\n5. Consulte al médico si los síntomas empeoran\n\nDuración: 7-10 días normalmente"
      },
      "6": {
        title: "Dolor de Cabeza",
        description: "Alivio para dolores de cabeza tensionales",
        content: "Tipos comunes:\n• Tensional (más común)\n• Migraña\n• Por sinusitis\n\nAlivio inmediato:\n1. Descanse en ambiente oscuro y silencioso\n2. Aplique compresa fría en la frente\n3. Masajee las sienes suavemente\n4. Manténgase hidratado\n5. Evite estrés y ruidos\n\nCuándo consultar médico:\n• Dolor súbito e intenso\n• Fiebre alta\n• Rigidez en el cuello"
      },
      "7": {
        title: "Gripe",
        description: "Diferencias de la gripe común y cuidados",
        content: "Síntomas de la gripe:\n• Fiebre alta (por encima de 38°C)\n• Dolores corporales\n• Fatiga intensa\n• Tos seca\n• Dolor de garganta\n\nCuidados:\n1. Reposo absoluto\n2. Hidratación constante\n3. Alimentación ligera\n4. Medicación según orientación médica\n5. Aislamiento para evitar contagio\n\nPrevención:\n• Vacunación anual\n• Higiene de manos\n• Evitar aglomeraciones"
      }
    }
  },
  en: {
    categories: {
      "primeiros-socorros": {
        title: "First Aid",
        description: "Basic emergency care"
      },
      "doencas-comuns": {
        title: "Common Diseases",
        description: "Symptoms and care for frequent diseases"
      },
      "saude-mental": {
        title: "Mental Health",
        description: "Emotional wellness care"
      },
      "prevencao": {
        title: "Prevention",
        description: "Preventive measures to maintain health"
      }
    },
    tips: {
      "1": {
        title: "Cuts and Scrapes",
        description: "How to treat superficial wounds",
        content: "1. Wash your hands before touching the wound\n2. Clean the wound with clean water\n3. Apply pressure to stop bleeding\n4. Cover with clean bandage\n5. Seek medical help if necessary\n\nWarning signs:\n• Bleeding that doesn't stop\n• Very deep wound\n• Signs of infection"
      },
      "2": {
        title: "Minor Burns",
        description: "Treatment for first-degree burns",
        content: "1. Cool the area with cold water for 10-15 minutes\n2. Don't use ice directly\n3. Apply specific ointment if available\n4. Cover with sterile gauze\n5. Avoid popping blisters\n\nDon't do:\n• Don't apply toothpaste\n• Don't use butter or oil\n• Don't puncture blisters"
      },
      "3": {
        title: "Choking",
        description: "Heimlich maneuver for obstruction",
        content: "For conscious adults:\n1. Stand behind the person\n2. Place arms around the waist\n3. Make a fist with one hand\n4. Position above the navel\n5. Make quick upward compressions\n\nFor babies:\n• Turn face down on your forearm\n• Give 5 back blows\n• Turn and do chest compressions"
      },
      "4": {
        title: "Fainting",
        description: "How to act when someone faints",
        content: "1. Check if the person responds\n2. Lay them on their back\n3. Elevate legs (if no injury)\n4. Loosen tight clothing\n5. Keep airways clear\n\nWhen to call emergency:\n• Doesn't regain consciousness in 1 minute\n• Has seizures\n• Difficulty breathing\n• Head injury"
      },
      "5": {
        title: "Common Cold",
        description: "Symptoms and basic care",
        content: "Symptoms:\n• Runny nose and nasal congestion\n• Frequent sneezing\n• Mild sore throat\n• Dry cough\n• General malaise\n\nCare:\n1. Rest plenty\n2. Drink lots of fluids\n3. Use saline solution in nose\n4. Keep environment humidified\n5. See doctor if symptoms worsen\n\nDuration: 7-10 days normally"
      },
      "6": {
        title: "Headache",
        description: "Relief for tension headaches",
        content: "Common types:\n• Tension (most common)\n• Migraine\n• Sinus\n\nImmediate relief:\n1. Rest in dark and quiet environment\n2. Apply cold compress to forehead\n3. Gently massage temples\n4. Stay hydrated\n5. Avoid stress and noise\n\nWhen to see doctor:\n• Sudden and intense pain\n• High fever\n• Neck stiffness"
      },
      "7": {
        title: "Flu",
        description: "Differences from common cold and care",
        content: "Flu symptoms:\n• High fever (above 38°C)\n• Body aches\n• Intense fatigue\n• Dry cough\n• Sore throat\n\nCare:\n1. Absolute rest\n2. Constant hydration\n3. Light diet\n4. Medication as per medical guidance\n5. Isolation to prevent contagion\n\nPrevention:\n• Annual vaccination\n• Hand hygiene\n• Avoid crowds"
      }
    }
  }
}