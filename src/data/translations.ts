export type LanguageCode = 'en' | 'ar' | 'it' | 'ru';

export interface UITranslations {
  nav: {
    catalog: string;
    compare: string;
    search: string;
  };
  filters: {
    level: string;
    tone: string;
    family: string;
    all: string;
    clearAll: string;
    searchPlaceholder: string;
  };
  tones: Record<string, string>;
  detail: {
    level: string;
    tone: string;
    family: string;
    coverage: string;
    relatedColors: string;
    addToCompare: string;
    shareColor: string;
    mixPredictor: string;
    mixDescription: string;
  };
  comparison: {
    title: string;
    empty: string;
    clearAll: string;
    maxReached: string;
    remove: string;
    viewComparison: string;
  };
  levelNames: Record<number, string>;
  hero: {
    title: string;
    subtitle: string;
  };
}

const translations: Record<LanguageCode, UITranslations> = {
  en: {
    nav: { catalog: 'Catalog', compare: 'Compare', search: 'Search' },
    filters: {
      level: 'Level',
      tone: 'Tone',
      family: 'Family',
      all: 'All',
      clearAll: 'Clear All',
      searchPlaceholder: 'Search by code, name...',
    },
    tones: {
      NATURAL: 'Natural',
      ASH: 'Ash',
      GOLD: 'Gold',
      COPPER: 'Copper',
      RED: 'Red',
      VIOLET: 'Violet',
    },
    detail: {
      level: 'Level',
      tone: 'Tone',
      family: 'Family',
      coverage: 'Coverage',
      relatedColors: 'Related Colors',
      addToCompare: 'Add to Compare',
      shareColor: 'Share Color',
      mixPredictor: 'Mix Predictor',
      mixDescription: 'Predicted result when mixing with other tones',
    },
    comparison: {
      title: 'Color Comparison',
      empty: 'No colors selected for comparison',
      clearAll: 'Clear All',
      maxReached: 'Maximum 8 colors for comparison',
      remove: 'Remove',
      viewComparison: 'View Comparison',
    },
    levelNames: {
      1: 'Black',
      2: 'Very Dark Brown',
      3: 'Dark Brown',
      4: 'Medium Brown',
      5: 'Light Brown',
      6: 'Dark Blonde',
      7: 'Blonde',
      8: 'Light Blonde',
      9: 'Very Light Blonde',
      10: 'Extra Light Blonde',
    },
    hero: {
      title: 'COLOR CATALOG 2026',
      subtitle: 'Professional Color Reference Guide',
    },
  },
  ar: {
    nav: { catalog: 'الكتالوج', compare: 'مقارنة', search: 'بحث' },
    filters: {
      level: 'المستوى',
      tone: 'النغمة',
      family: 'العائلة',
      all: 'الكل',
      clearAll: 'مسح الكل',
      searchPlaceholder: 'البحث بالكود أو الاسم...',
    },
    tones: {
      NATURAL: 'طبيعي',
      ASH: 'رمادي',
      GOLD: 'ذهبي',
      COPPER: 'نحاسي',
      RED: 'أحمر',
      VIOLET: 'بنفسجي',
    },
    detail: {
      level: 'المستوى',
      tone: 'النغمة',
      family: 'العائلة',
      coverage: 'التغطية',
      relatedColors: 'الألوان المشابهة',
      addToCompare: 'إضافة للمقارنة',
      shareColor: 'مشاركة اللون',
      mixPredictor: 'توقع الخلط',
      mixDescription: 'النتيجة المتوقعة عند الخلط مع نغمات أخرى',
    },
    comparison: {
      title: 'مقارنة الألوان',
      empty: 'لم يتم اختيار ألوان للمقارنة',
      clearAll: 'مسح الكل',
      maxReached: 'الحد الأقصى 8 ألوان للمقارنة',
      remove: 'إزالة',
      viewComparison: 'عرض المقارنة',
    },
    levelNames: {
      1: 'أسود',
      2: 'بني غامق جداً',
      3: 'بني غامق',
      4: 'بني متوسط',
      5: 'بني فاتح',
      6: 'أشقر داكن',
      7: 'أشقر',
      8: 'أشقر فاتح',
      9: 'أشقر فاتح جداً',
      10: 'أشقر فاتح Extra',
    },
    hero: {
      title: 'كتالوج الألوان 2026',
      subtitle: 'دليل الألوان المهنية',
    },
  },
  it: {
    nav: { catalog: 'Catalogo', compare: 'Confronta', search: 'Cerca' },
    filters: {
      level: 'Livello',
      tone: 'Tonalita',
      family: 'Famiglia',
      all: 'Tutti',
      clearAll: 'Cancella Tutto',
      searchPlaceholder: 'Cerca per codice, nome...',
    },
    tones: {
      NATURAL: 'Naturale',
      ASH: 'Cenere',
      GOLD: 'Dorato',
      COPPER: 'Rame',
      RED: 'Rosso',
      VIOLET: 'Violetto',
    },
    detail: {
      level: 'Livello',
      tone: 'Tonalita',
      family: 'Famiglia',
      coverage: 'Copertura',
      relatedColors: 'Colori Correlati',
      addToCompare: 'Aggiungi al Confronto',
      shareColor: 'Condividi Colore',
      mixPredictor: 'Predittore Mix',
      mixDescription: 'Risultato previsto mescolando con altre tonalita',
    },
    comparison: {
      title: 'Confronto Colori',
      empty: 'Nessun colore selezionato',
      clearAll: 'Cancella Tutto',
      maxReached: 'Massimo 8 colori per confronto',
      remove: 'Rimuovi',
      viewComparison: 'Vedi Confronto',
    },
    levelNames: {
      1: 'Nero',
      2: 'Bruno',
      3: 'Castano Scuro',
      4: 'Castano',
      5: 'Castano Chiaro',
      6: 'Biondo Scuro',
      7: 'Biondo',
      8: 'Biondo Chiaro',
      9: 'Biondo Chiarissimo',
      10: 'Biondo Chiarissimo Extra',
    },
    hero: {
      title: 'CATALOGO COLORI 2026',
      subtitle: 'Guida Professionale ai Colori',
    },
  },
  ru: {
    nav: { catalog: 'Каталог', compare: 'Сравнить', search: 'Поиск' },
    filters: {
      level: 'Уровень',
      tone: 'Тон',
      family: 'Семейство',
      all: 'Все',
      clearAll: 'Очистить Все',
      searchPlaceholder: 'Поиск по коду, названию...',
    },
    tones: {
      NATURAL: 'Натуральный',
      ASH: 'Пепельный',
      GOLD: 'Золотистый',
      COPPER: 'Медный',
      RED: 'Красный',
      VIOLET: 'Фиолетовый',
    },
    detail: {
      level: 'Уровень',
      tone: 'Тон',
      family: 'Семейство',
      coverage: 'Покрытие',
      relatedColors: 'Связанные Цвета',
      addToCompare: 'Добавить к Сравнению',
      shareColor: 'Поделиться Цветом',
      mixPredictor: 'Прогноз Смешивания',
      mixDescription: 'Прогноз результата при смешивании с другими тонами',
    },
    comparison: {
      title: 'Сравнение Цветов',
      empty: 'Нет выбранных цветов',
      clearAll: 'Очистить Все',
      maxReached: 'Максимум 8 цветов для сравнения',
      remove: 'Удалить',
      viewComparison: 'Смотреть Сравнение',
    },
    levelNames: {
      1: 'Черный',
      2: 'Очень темно-коричневый',
      3: 'Темно-коричневый',
      4: 'Средне-коричневый',
      5: 'Светло-коричневый',
      6: 'Темный блонд',
      7: 'Блонд',
      8: 'Светлый блонд',
      9: 'Очень светлый блонд',
      10: 'Экстра светлый блонд',
    },
    hero: {
      title: 'КАТАЛОГ ЦВЕТОВ 2026',
      subtitle: 'Профессиональный Справочник по Цветам',
    },
  },
};

export function getTranslations(lang: LanguageCode): UITranslations {
  return translations[lang];
}

export const FAMILY_NAMES: Record<string, Record<LanguageCode, string>> = {
  NATURALI: { en: 'Natural', ar: 'طبيعي', it: 'Naturali', ru: 'Натуральные' },
  'NATURALI PLUS': { en: 'Natural Plus', ar: 'طبيعي Plus', it: 'Naturali Plus', ru: 'Натуральные Plus' },
  CENERE: { en: 'Ash', ar: 'رمادي', it: 'Cenere', ru: 'Пепельные' },
  IRISE: { en: 'Irise', ar: 'إيريسيه', it: 'Irise', ru: 'Ирисированные' },
  BEIGE: { en: 'Beige', ar: 'بيج', it: 'Beige', ru: 'Бежевые' },
  DORATI: { en: 'Golden', ar: 'ذهبي', it: 'Dorati', ru: 'Золотистые' },
  TABACCO: { en: 'Tobacco', ar: 'تبغي', it: 'Tabacco', ru: 'Табачные' },
  TROPICALI: { en: 'Tropical', ar: 'استوائي', it: 'Tropicali', ru: 'Тропические' },
  RAME: { en: 'Copper', ar: 'نحاسي', it: 'Rame', ru: 'Медные' },
  BRONZO: { en: 'Bronze', ar: 'برونزي', it: 'Bronzo', ru: 'Бронзовые' },
  ROSSI: { en: 'Red', ar: 'أحمر', it: 'Rossi', ru: 'Красные' },
  VIOLA: { en: 'Violet', ar: 'بنفسجي', it: 'Viola', ru: 'Фиолетовые' },
};
