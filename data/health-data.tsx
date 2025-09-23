import {
  Cross,
  Heart,
  Brain,
  Shield,
  Stethoscope,
  Thermometer,
  Pill,
  Badge as Bandage,
  Activity,
  Droplets,
  Wind,
  Citrus as Virus,
  HomeIcon,
  AlertTriangle,
  Apple,
  Dumbbell,
  Baby,
  Users,
} from "lucide-react"
import type { HealthData, Category } from "@/types/health"

export const healthData: HealthData = {
  "primeiros-socorros": {
    title: "Primeiros Socorros",
    icon: <Cross className="w-6 h-6" />,
    color: "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
    description: "Cuidados emergenciais básicos",
    tips: [
      {
        id: "1",
        title: "Cortes e Arranhões",
        description: "Como tratar ferimentos superficiais",
        content:
          "1. Lave as mãos antes de tocar no ferimento\n2. Limpe o ferimento com água limpa\n3. Aplique pressão para parar o sangramento\n4. Cubra com curativo limpo\n5. Procure ajuda médica se necessário\n\nSinais de alerta:\n• Sangramento que não para\n• Ferimento muito profundo\n• Sinais de infecção",
        icon: <Bandage className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "2",
        title: "Queimaduras Leves",
        description: "Tratamento para queimaduras de primeiro grau",
        content:
          "1. Resfrie a área com água fria por 10-15 minutos\n2. Não use gelo diretamente\n3. Aplique pomada específica se disponível\n4. Cubra com gaze estéril\n5. Evite estourar bolhas\n\nNão faça:\n• Não aplique pasta de dente\n• Não use manteiga ou óleo\n• Não fure bolhas",
        icon: <Thermometer className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "3",
        title: "Engasgo",
        description: "Manobra de Heimlich para desobstrução",
        content:
          "Para adultos conscientes:\n1. Fique atrás da pessoa\n2. Coloque os braços ao redor da cintura\n3. Feche uma mão em punho\n4. Posicione acima do umbigo\n5. Faça compressões rápidas para cima\n\nPara bebês:\n• Vire de bruços no seu antebraço\n• Dê 5 pancadas nas costas\n• Vire e faça compressões no peito",
        icon: <AlertTriangle className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
      {
        id: "4",
        title: "Desmaio",
        description: "Como agir quando alguém desmaia",
        content:
          "1. Verifique se a pessoa responde\n2. Coloque-a deitada de costas\n3. Eleve as pernas (se não houver lesão)\n4. Afrouxe roupas apertadas\n5. Mantenha as vias aéreas livres\n\nQuando chamar emergência:\n• Não recupera consciência em 1 minuto\n• Tem convulsões\n• Dificuldade para respirar\n• Ferimento na cabeça",
        icon: <Activity className="w-5 h-5" />,
        category: "primeiros-socorros" as Category,
      },
    ],
  },
  "doencas-comuns": {
    title: "Doenças Comuns",
    icon: <Stethoscope className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    description: "Sintomas e cuidados para doenças frequentes",
    tips: [
      {
        id: "5",
        title: "Resfriado Comum",
        description: "Sintomas e cuidados básicos",
        content:
          "Sintomas:\n• Coriza e congestão nasal\n• Espirros frequentes\n• Dor de garganta leve\n• Tosse seca\n• Mal-estar geral\n\nCuidados:\n1. Descanse bastante\n2. Beba muitos líquidos\n3. Use soro fisiológico no nariz\n4. Mantenha ambiente umidificado\n5. Procure médico se sintomas piorarem\n\nDuração: 7-10 dias normalmente",
        icon: <Droplets className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
      {
        id: "6",
        title: "Dor de Cabeça",
        description: "Alívio para dores de cabeça tensionais",
        content:
          "Tipos comuns:\n• Tensional (mais comum)\n• Enxaqueca\n• Por sinusite\n\nAlívio imediato:\n1. Descanse em ambiente escuro e silencioso\n2. Aplique compressa fria na testa\n3. Massageie as têmporas suavemente\n4. Mantenha-se hidratado\n5. Evite estresse e ruídos\n\nQuando procurar médico:\n• Dor súbita e intensa\n• Febre alta\n• Rigidez no pescoço",
        icon: <Brain className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
      {
        id: "7",
        title: "Gripe",
        description: "Diferenças da gripe comum e cuidados",
        content:
          "Sintomas da gripe:\n• Febre alta (acima de 38°C)\n• Dores no corpo\n• Fadiga intensa\n• Tosse seca\n• Dor de garganta\n\nCuidados:\n1. Repouso absoluto\n2. Hidratação constante\n3. Alimentação leve\n4. Medicação conforme orientação médica\n5. Isolamento para evitar contágio\n\nPrevenção:\n• Vacinação anual\n• Higiene das mãos\n• Evitar aglomerações",
        icon: <Thermometer className="w-5 h-5" />,
        category: "doencas-comuns" as Category,
      },
    ],
  },
  "saude-mental": {
    title: "Saúde Mental",
    icon: <Brain className="w-6 h-6" />,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    description: "Cuidados com o bem-estar emocional",
    tips: [
      {
        id: "8",
        title: "Técnicas de Respiração",
        description: "Exercícios para reduzir ansiedade",
        content:
          "Respiração 4-4-6:\n1. Inspire lentamente pelo nariz por 4 segundos\n2. Segure a respiração por 4 segundos\n3. Expire pela boca por 6 segundos\n4. Repita 5-10 vezes\n5. Pratique diariamente\n\nBenefícios:\n• Reduz ansiedade\n• Melhora o foco\n• Diminui o estresse\n• Promove relaxamento\n\nDica: Pratique em momentos de calma para facilitar o uso em crises.",
        icon: <Wind className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
      {
        id: "9",
        title: "Gerenciamento do Estresse",
        description: "Estratégias para lidar com o estresse diário",
        content:
          "Identificação:\n1. Reconheça os sinais de estresse\n2. Identifique os fatores desencadeantes\n3. Observe padrões de comportamento\n\nEstratégias de enfrentamento:\n1. Pratique exercícios regulares\n2. Mantenha rotina de sono adequada\n3. Converse com pessoas de confiança\n4. Pratique mindfulness\n5. Busque ajuda profissional quando necessário\n\nTécnicas rápidas:\n• Respiração profunda\n• Caminhada de 10 minutos\n• Música relaxante",
        icon: <Heart className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
      {
        id: "10",
        title: "Ansiedade",
        description: "Como reconhecer e lidar com crises de ansiedade",
        content:
          "Sintomas comuns:\n• Coração acelerado\n• Sudorese\n• Tremores\n• Falta de ar\n• Pensamentos acelerados\n\nDurante uma crise:\n1. Respire lenta e profundamente\n2. Nomeie 5 coisas que você vê\n3. 4 coisas que você ouve\n4. 3 coisas que você sente\n5. Lembre-se: vai passar\n\nPrevenção:\n• Exercícios regulares\n• Sono adequado\n• Limite de cafeína\n• Técnicas de relaxamento",
        icon: <Activity className="w-5 h-5" />,
        category: "saude-mental" as Category,
      },
    ],
  },
  prevencao: {
    title: "Prevenção",
    icon: <Shield className="w-6 h-6" />,
    color: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
    description: "Medidas preventivas para manter a saúde",
    tips: [
      {
        id: "11",
        title: "Higiene das Mãos",
        description: "Importância da lavagem correta das mãos",
        content:
          "Quando lavar:\n• Antes das refeições\n• Após usar o banheiro\n• Ao chegar em casa\n• Após tossir ou espirrar\n• Antes de tocar o rosto\n\nComo lavar corretamente:\n1. Molhe as mãos com água limpa\n2. Aplique sabão e esfregue por 20 segundos\n3. Limpe entre os dedos e unhas\n4. Enxágue bem com água\n5. Seque com toalha limpa\n\nÁlcool gel: Use quando não há água e sabão disponíveis.",
        icon: <Droplets className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
      {
        id: "12",
        title: "Vacinação",
        description: "Mantenha seu calendário vacinal em dia",
        content:
          "Importância:\n• Proteção individual\n• Proteção coletiva (imunidade de rebanho)\n• Prevenção de surtos\n• Erradicação de doenças\n\nCuidados:\n1. Consulte regularmente seu cartão de vacinas\n2. Mantenha as vacinas em dia\n3. Procure postos de saúde para orientação\n4. Não esqueça das doses de reforço\n5. Informe-se sobre novas vacinas disponíveis\n\nVacinas essenciais para adultos:\n• Influenza (anual)\n• COVID-19\n• Hepatite B\n• Tétano",
        icon: <Pill className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
      {
        id: "13",
        title: "Alimentação Saudável",
        description: "Dicas para uma dieta equilibrada",
        content:
          "Princípios básicos:\n• Variedade de alimentos\n• Moderação nas porções\n• Regularidade nas refeições\n• Hidratação adequada\n\nO que incluir:\n1. Frutas e vegetais (5 porções/dia)\n2. Grãos integrais\n3. Proteínas magras\n4. Laticínios com baixo teor de gordura\n5. Gorduras saudáveis (azeite, abacate)\n\nO que evitar:\n• Açúcar em excesso\n• Alimentos ultraprocessados\n• Gorduras trans\n• Excesso de sal",
        icon: <Heart className="w-5 h-5" />,
        category: "prevencao" as Category,
      },
    ],
  },
  "covid-19": {
    title: "COVID-19",
    icon: <Virus className="w-6 h-6" />,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    description: "Informações sobre prevenção e cuidados",
    tips: [
      {
        id: "14",
        title: "Sintomas da COVID-19",
        description: "Como identificar os sinais da doença",
        content:
          "Sintomas mais comuns:\n• Febre\n• Tosse seca\n• Fadiga\n• Perda de olfato/paladar\n• Dor de garganta\n\nSintomas menos comuns:\n• Dor de cabeça\n• Dores no corpo\n• Diarreia\n• Erupção cutânea\n• Conjuntivite\n\nSintomas graves (procure ajuda imediata):\n• Dificuldade para respirar\n• Dor no peito\n• Confusão mental\n• Lábios ou rosto azulados\n\nO que fazer:\n• Faça teste se tiver sintomas\n• Isole-se\n• Monitore os sintomas",
        icon: <Thermometer className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
      {
        id: "15",
        title: "Prevenção da COVID-19",
        description: "Medidas para evitar o contágio",
        content:
          "Medidas essenciais:\n1. Use máscara em locais fechados\n2. Mantenha distância de pessoas doentes\n3. Lave as mãos frequentemente\n4. Evite tocar o rosto\n5. Mantenha ambientes ventilados\n\nVacinação:\n• Mantenha esquema vacinal completo\n• Tome doses de reforço quando indicado\n• Consulte profissional de saúde\n\nEm casa:\n• Limpe superfícies regularmente\n• Não compartilhe utensílios\n• Isole pessoas doentes\n• Monitore sintomas da família",
        icon: <Virus className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
      {
        id: "16",
        title: "Isolamento Domiciliar",
        description: "Como se isolar corretamente em casa",
        content:
          "Quando se isolar:\n• Teste positivo para COVID-19\n• Sintomas compatíveis\n• Contato próximo com caso confirmado\n\nComo se isolar:\n1. Fique em quarto separado\n2. Use banheiro exclusivo (se possível)\n3. Use máscara ao sair do quarto\n4. Mantenha janelas abertas\n5. Não compartilhe objetos pessoais\n\nCuidados com a família:\n• Mantenham distância\n• Usem máscaras\n• Limpem superfícies\n• Monitorem sintomas\n\nDuração: 5-10 dias conforme orientação médica",
        icon: <HomeIcon className="w-5 h-5" />,
        category: "covid-19" as Category,
      },
    ],
  },
  "nutricao-bem-estar": {
    title: "Nutrição e Bem-Estar",
    icon: <Apple className="w-6 h-6" />,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    description: "Alimentação saudável e qualidade de vida",
    tips: [
      {
        id: "17",
        title: "Hidratação Adequada",
        description: "Importância da água para o organismo",
        content:
          "Benefícios da hidratação:\n• Regula temperatura corporal\n• Transporta nutrientes\n• Elimina toxinas\n• Mantém pele saudável\n• Melhora função cerebral\n\nQuantidade recomendada:\n• Adultos: 2-3 litros por dia\n• Aumente em dias quentes\n• Aumente durante exercícios\n\nSinais de desidratação:\n• Sede excessiva\n• Urina escura\n• Fadiga\n• Dor de cabeça\n• Boca seca\n\nDicas:\n• Beba água ao acordar\n• Tenha sempre uma garrafa\n• Inclua frutas ricas em água",
        icon: <Droplets className="w-5 h-5" />,
        category: "nutricao-bem-estar" as Category,
      },
      {
        id: "18",
        title: "Superalimentos",
        description: "Alimentos ricos em nutrientes essenciais",
        content:
          "Principais superalimentos:\n• Açaí: antioxidantes\n• Quinoa: proteína completa\n• Chia: ômega-3 e fibras\n• Castanha-do-pará: selênio\n• Abacate: gorduras boas\n\nBenefícios:\n1. Fortalecem o sistema imunológico\n2. Combatem o envelhecimento\n3. Melhoram energia e disposição\n4. Auxiliam na prevenção de doenças\n5. Promovem saciedade\n\nComo incluir:\n• Smoothies matinais\n• Saladas coloridas\n• Lanches saudáveis\n• Substituições inteligentes",
        icon: <Apple className="w-5 h-5" />,
        category: "nutricao-bem-estar" as Category,
      },
    ],
  },
  "atividade-fisica": {
    title: "Atividade Física",
    icon: <Dumbbell className="w-6 h-6" />,
    color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400",
    description: "Exercícios e movimento para saúde",
    tips: [
      {
        id: "19",
        title: "Exercícios em Casa",
        description: "Rotina básica sem equipamentos",
        content:
          "Aquecimento (5 min):\n• Marcha no lugar\n• Movimentos circulares dos braços\n• Alongamento leve\n\nExercícios principais:\n1. Agachamentos: 3x15\n2. Flexões (joelhos se necessário): 3x10\n3. Prancha: 3x30 segundos\n4. Polichinelos: 3x20\n5. Abdominais: 3x15\n\nResfriamento (5 min):\n• Alongamentos\n• Respiração profunda\n\nFrequência: 3-4x por semana\nDuração: 20-30 minutos\n\nDica: Comece devagar e aumente gradualmente",
        icon: <Activity className="w-5 h-5" />,
        category: "atividade-fisica" as Category,
      },
      {
        id: "20",
        title: "Caminhada Saudável",
        description: "Benefícios e dicas para caminhar",
        content:
          "Benefícios da caminhada:\n• Fortalece o coração\n• Melhora circulação\n• Reduz estresse\n• Queima calorias\n• Fortalece ossos e músculos\n\nComo começar:\n1. Inicie com 10-15 minutos\n2. Aumente 5 minutos por semana\n3. Meta: 30 minutos diários\n4. Use calçados adequados\n5. Mantenha postura ereta\n\nDicas importantes:\n• Hidrate-se antes e depois\n• Escolha horários mais frescos\n• Varie os percursos\n• Caminhe com companhia\n• Use protetor solar",
        icon: <Heart className="w-5 h-5 text-black" />,
        category: "atividade-fisica" as Category,
      },
    ],
  },
  "saude-mulher": {
    title: "Saúde da Mulher",
    icon: <Heart className="w-6 h-6 text-pink-500 dark:text-pink-400" />,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400",
    description: "Cuidados específicos da saúde feminina",
    tips: [
      {
        id: "21",
        title: "Autoexame das Mamas",
        description: "Como realizar o autoexame mensal",
        content:
          "Quando fazer:\n• 7-10 dias após menstruação\n• Mulheres na menopausa: mesmo dia do mês\n• Frequência: mensalmente\n\nComo fazer:\n1. Em pé, observe no espelho\n2. Levante os braços e observe\n3. Deitada, palpe com movimentos circulares\n4. Examine toda a mama e axila\n5. Verifique se há secreção no mamilo\n\nO que observar:\n• Nódulos ou caroços\n• Mudanças na pele\n• Alterações no formato\n• Secreção anormal\n\nImportante: Procure médico se notar alterações",
        icon: <Heart className="w-5 h-5 text-pink-500 dark:text-pink-400" />,
        category: "saude-mulher" as Category,
      },
      {
        id: "22",
        title: "Cuidados na Gravidez",
        description: "Dicas essenciais para gestantes",
        content:
          "Cuidados básicos:\n• Pré-natal regular\n• Alimentação equilibrada\n• Suplementação (ácido fólico)\n• Hidratação adequada\n• Exercícios leves\n\nO que evitar:\n• Álcool e cigarro\n• Medicamentos sem orientação\n• Exercícios intensos\n• Estresse excessivo\n• Alimentos crus\n\nSinais de alerta:\n• Sangramento\n• Dores intensas\n• Febre alta\n• Vômitos excessivos\n• Diminuição dos movimentos fetais\n\nImportante: Sempre consulte seu obstetra",
        icon: <Baby className="w-5 h-5" />,
        category: "saude-mulher" as Category,
      },
    ],
  },
  "saude-crianca": {
    title: "Saúde da Criança",
    icon: <Baby className="w-6 h-6" />,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
    description: "Cuidados pediátricos essenciais",
    tips: [
      {
        id: "23",
        title: "Febre em Crianças",
        description: "Como medir e quando se preocupar",
        content:
          "Como medir:\n• Use termômetro digital\n• Axilar: mais seguro para bebês\n• Retal: mais preciso (até 2 anos)\n• Oral: crianças maiores\n\nQuando é febre:\n• Axilar: acima de 37,5°C\n• Retal: acima de 38°C\n• Oral: acima de 37,8°C\n\nCuidados:\n1. Mantenha hidratação\n2. Roupas leves\n3. Banho morno\n4. Medicação conforme orientação\n5. Monitore outros sintomas\n\nProcure médico se:\n• Bebê menor de 3 meses\n• Febre acima de 39°C\n• Convulsões\n• Dificuldade respiratória",
        icon: <Thermometer className="w-5 h-5" />,
        category: "saude-crianca" as Category,
      },
      {
        id: "24",
        title: "Vacinação Infantil",
        description: "Importância do calendário vacinal",
        content:
          "Vacinas essenciais:\n• BCG (nascimento)\n• Hepatite B (nascimento)\n• Pentavalente (2, 4, 6 meses)\n• Rotavírus (2, 4 meses)\n• Pneumocócica (2, 4, 6, 12 meses)\n• Meningocócica (3, 5, 12 meses)\n• Tríplice viral (12 meses, 15 meses)\n\nImportância:\n• Proteção individual\n• Proteção coletiva\n• Prevenção de epidemias\n• Erradicação de doenças\n\nCuidados pós-vacina:\n• Observe reações locais\n• Febre leve é normal\n• Mantenha cartão atualizado\n• Siga o calendário rigorosamente",
        icon: <Pill className="w-5 h-5" />,
        category: "saude-crianca" as Category,
      },
    ],
  },
  "saude-idoso": {
    title: "Saúde do Idoso",
    icon: <Users className="w-6 h-6" />,
    color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400",
    description: "Cuidados especiais para terceira idade",
    tips: [
      {
        id: "25",
        title: "Prevenção de Quedas",
        description: "Como tornar o ambiente mais seguro",
        content:
          "Fatores de risco:\n• Fraqueza muscular\n• Problemas de visão\n• Medicamentos\n• Ambiente inadequado\n• Doenças crônicas\n\nPrevenção no ambiente:\n1. Remova tapetes soltos\n2. Instale barras de apoio\n3. Melhore a iluminação\n4. Use calçados adequados\n5. Mantenha caminhos livres\n\nExercícios preventivos:\n• Fortalecimento muscular\n• Exercícios de equilíbrio\n• Caminhadas regulares\n• Tai chi ou yoga\n\nEm caso de queda:\n• Não se levante rapidamente\n• Peça ajuda\n• Procure avaliação médica",
        icon: <Shield className="w-5 h-5" />,
        category: "saude-idoso" as Category,
      },
      {
        id: "26",
        title: "Medicação Segura",
        description: "Uso correto de medicamentos",
        content:
          "Organização:\n• Use porta-comprimidos\n• Mantenha lista atualizada\n• Horários regulares\n• Não misture medicamentos\n• Guarde adequadamente\n\nCuidados importantes:\n1. Siga prescrição médica\n2. Não interrompa tratamentos\n3. Informe sobre todos os remédios\n4. Cuidado com interações\n5. Verifique validade\n\nSinais de alerta:\n• Tontura excessiva\n• Confusão mental\n• Náuseas persistentes\n• Reações alérgicas\n\nDica: Sempre leve a lista de medicamentos nas consultas",
        icon: <Pill className="w-5 h-5" />,
        category: "saude-idoso" as Category,
      },
    ],
  },
}

// Helper function to get all tips
export const getAllTips = () => {
  return Object.values(healthData).flatMap((category) => category.tips)
}

// Helper function to get tips by category
export const getTipsByCategory = (categoryKey: Category) => {
  return healthData[categoryKey]?.tips || []
}

// Helper function to search tips
export const searchTips = (query: string) => {
  const allTips = getAllTips()
  return allTips.filter(
    (tip) =>
      tip.title.toLowerCase().includes(query.toLowerCase()) ||
      tip.description.toLowerCase().includes(query.toLowerCase()) ||
      tip.content.toLowerCase().includes(query.toLowerCase()),
  )
}
