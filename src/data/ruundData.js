export const ruundData = {
  vocabulary: {
    greetings: [
      { ruund: "Di Jin dam", french: "Je m'appelle", english: "My name is", category: "greetings" },
      { ruund: "Tukumani ndjan", french: "On se verra", english: "See you later", category: "greetings" },
      { ruund: "Kuvadik kuwap", french: "Bon anniversaire", english: "Happy birthday", category: "greetings" },
      { ruund: "Tshimwish wish", french: "Meilleur vœux", english: "Best wishes", category: "greetings" },
      { ruund: "Kwikil mutap", french: "Y'as pas moyen", english: "No way", category: "greetings" },
      { ruund: "Kwijimbul", french: "Identifiez-vous", english: "Identify yourself", category: "greetings" },
    ],
    water: [
      { ruund: "Mem", french: "L'eau", english: "Water", category: "water" },
      { ruund: "Kuvit mem", french: "Puiser de l'eau", english: "Draw water", category: "water" },
      { ruund: "Kwichil mem", french: "Verser de l'eau", english: "Pour water", category: "water" },
      { ruund: "Kowal", french: "Se laver", english: "Wash (oneself)", category: "water" },
      { ruund: "Kowish", french: "Laver quelque chose ou quelqu'un", english: "Wash something/someone", category: "water" },
      { ruund: "Kuna", french: "Boire", english: "Drink", category: "water" },
      { ruund: "Impu", french: "Soif", english: "Thirst", category: "water" },
      { ruund: "Mem maswan", french: "L'eau chaude", english: "Hot water", category: "water" },
      { ruund: "Mem matalel", french: "L'eau fraîche", english: "Cold water", category: "water" },
      { ruund: "Mem maluwurikina", french: "L'eau tiède", english: "Warm water", category: "water" },
      { ruund: "Kwisay", french: "Nager", english: "Swim", category: "water" },
    ],
    food: [
      { ruund: "Ruku", french: "Fufu", english: "Fufu", category: "food" },
      { ruund: "Mayij", french: "Condiment", english: "Condiment", category: "food" },
      { ruund: "Matamb", french: "Feuille de Manioc", english: "Cassava leaves", category: "food" },
      { ruund: "Muleny", french: "Légume", english: "Vegetable", category: "food" },
      { ruund: "Umbu", french: "Champignon", english: "Mushroom", category: "food" },
      { ruund: "Kabak", french: "Maïs", english: "Corn", category: "food" },
      { ruund: "Mukank", french: "Manioc", english: "Cassava", category: "food" },
      { ruund: "Dikond", french: "Banane", english: "Banana", category: "food" },
      { ruund: "Mbij", french: "Viande", english: "Meat", category: "food" },
      { ruund: "Insh", french: "Poisson", english: "Fish", category: "food" },
      { ruund: "Nyimu", french: "Arachide", english: "Peanut", category: "food" },
      { ruund: "Sabol", french: "Oignon", english: "Onion", category: "food" },
      { ruund: "Mupach", french: "Mangue", english: "Mango", category: "food" },
    ],
    numbers: [
      { ruund: "kamwing", french: "un", english: "one", number: 1 },
      { ruund: "kad", french: "deux", english: "two", number: 2 },
      { ruund: "kasatu", french: "trois", english: "three", number: 3 },
      { ruund: "kanying", french: "quatre", english: "four", number: 4 },
      { ruund: "katan", french: "cinq", english: "five", number: 5 },
      { ruund: "musamban", french: "six", english: "six", number: 6 },
      { ruund: "sambwad", french: "sept", english: "seven", number: 7 },
      { ruund: "chinaan", french: "huit", english: "eight", number: 8 },
      { ruund: "chidiiv", french: "neuf", english: "nine", number: 9 },
      { ruund: "dikum", french: "dix", english: "ten", number: 10 },
    ],
    verbs: [
      {
        ruund: "Chisal kuyang",
        french: "Aller",
        english: "To go",
        category: "verbs",
        conjugations: {
          niyiil: "je vais (I go)",
          uyiil: "tu vas (you go)",
          wuyiil: "il/elle va (he/she goes)",
          twuyilany: "nous allons (we go)",
          uyilany: "vous allez (you all go)",
          ayiil: "ils/elles vont (they go)"
        }
      },
      { ruund: "Kusend", french: "Prendre", english: "To take", category: "verbs" },
      { ruund: "Kunon", french: "Ramasser", english: "To pick up", category: "verbs" },
      { ruund: "Kukimb", french: "Chercher", english: "To search", category: "verbs" },
      { ruund: "Kuburen", french: "Manquer", english: "To miss", category: "verbs" },
      { ruund: "Kuswan", french: "La douleur, être chaud", english: "Pain, to be hot", category: "verbs" },
      { ruund: "Kuswanish", french: "Chauffer", english: "To heat", category: "verbs" },
      { ruund: "Kuyil", french: "Bouillir", english: "To boil", category: "verbs" },
      { ruund: "Kutalal", french: "Être froid", english: "To be cold", category: "verbs" },
      { ruund: "Kusuril", french: "Transpirer", english: "To sweat", category: "verbs" },
      { ruund: "Kuwuchik", french: "Tremper", english: "To soak", category: "verbs" },
      { ruund: "Kutut", french: "Faire la lessive", english: "To do laundry", category: "verbs" },
    ]
  },
  conversations: [
    {
      id: 1,
      title: "At the Water Source",
      difficulty: "Beginner",
      context: "Two people meeting at a water source during the day",
      dialogue: [
        {
          speaker: "Maku",
          ruund: "Kaj mudosha mwan au ku mem, mashik ma kumukwat ukuyel chikalal.",
          french: "Kaj vient d'arriver à l'eau, le froid le fait trembler.",
          english: "Kaj just arrived at the water, the cold makes him shiver."
        },
        {
          speaker: "Kaj",
          ruund: "Makwe! Ou mwan wa Yay Kaleng ou uzupel nakash, wichilang kal mem muchikumbu mwawonsu mwatalal chakwele!",
          french: "Oui! Ou Yay Kaleng ou uzupel nakash, versez l'eau pour nous, l'eau fraîche est bonne!",
          english: "Yes! Or Yay Kaleng, pour the water for us, fresh water is good!"
        },
        {
          speaker: "Yay Kaleng",
          ruund: "Ey Kaj, lik kumutotwal mwan ku mutu, wichil mem ma ngaked kimadap meyey!",
          french: "Ey Kaj, viens m'aider à porter l'eau, versez l'eau avec soin!",
          english: "Hey Kaj, come help me carry the water, pour it carefully!"
        }
      ]
    },
    {
      id: 2,
      title: "Daily Greetings",
      difficulty: "Beginner",
      context: "Morning greeting between friends",
      dialogue: [
        {
          speaker: "Person A",
          ruund: "Di Jin dam Maku",
          french: "Je m'appelle Maku",
          english: "My name is Maku"
        },
        {
          speaker: "Person B",
          ruund: "Di Jin dam Kaj",
          french: "Je m'appelle Kaj",
          english: "My name is Kaj"
        },
        {
          speaker: "Person A",
          ruund: "Tukumani ndjan",
          french: "On se verra",
          english: "See you later"
        }
      ]
    }
  ],
  grammar: [
    {
      id: 1,
      topic: "Verb Conjugation - To Go (Chisal kuyang)",
      difficulty: "Beginner",
      description: "Learn how to conjugate the verb 'to go' in different persons and tenses",
      rules: [
        {
          person: "I (Niyiil)",
          example: "Niyiil ku Shikwol",
          translation: "I go to school"
        },
        {
          person: "You (Uyiil)",
          example: "Uyiil kwisu?",
          translation: "Where do you go?"
        },
        {
          person: "He/She (Wuyiil)",
          example: "Wuyiil ku mudimu",
          translation: "He goes to work"
        },
        {
          person: "We (Twuyilany)",
          example: "Twuyilany kwisu?",
          translation: "Where do we go?"
        },
        {
          person: "You all (Uyilany)",
          example: "Uyilany ku mudimu",
          translation: "You all go to work"
        },
        {
          person: "They (Ayiil)",
          example: "Ayiil ku Shikwol",
          translation: "They go to school"
        }
      ]
    },
    {
      id: 2,
      topic: "Sentence Structure",
      difficulty: "Beginner",
      description: "Basic sentence patterns in Ruund",
      rules: [
        {
          pattern: "Subject + Verb + Object",
          example: "Yang udoshan kabak mu chir",
          translation: "Go harvest the corn in the field"
        },
        {
          pattern: "Subject + Verb + Adjective",
          example: "Nikatin kuda nyimu nakash",
          translation: "I like to eat peanuts very much"
        },
        {
          pattern: "Subject + Verb + Location",
          example: "Niyiil ku Shikwol",
          translation: "I go to school"
        }
      ]
    }
  ],
  phrases: [
    {
      ruund: "Tching uket, wabomb lel n'a waken",
      french: "C'est seulement si tu as, que tu peux rassembler avec les autres",
      english: "It is only if you have that you can gather with others",
      context: "Wisdom saying"
    },
    {
      ruund: "Shat kuman",
      french: "L'homme qui a tout vu sur la terre",
      english: "The man who has seen everything on earth",
      context: "Describing a wise person"
    },
    {
      ruund: "Mwatshama",
      french: "Je te dis",
      english: "I tell you",
      context: "Common expression"
    }
  ]
};
