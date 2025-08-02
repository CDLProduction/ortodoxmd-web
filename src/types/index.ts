// Calea fisierului: src/types/index.ts

// Bible
export interface BibleVerseDTO {
  id: number;
  verseNumber: number;
  textRo: string;
}

export interface BibleChapterDTO {
  chapterNumber: number;
  verses: BibleVerseDTO[];
}

export interface BibleBookDTO {
  id: number;
  nameRo: string;
  testamentId: number;
  chapters: BibleChapterDTO[];
}

// Calendar & Saints
export interface SaintSummary {
  id: number;
  nameAndDescriptionRo: string;
  lifeDescriptionRo: string;
  iconId: number;
}

export interface CalendarDay {
  date: string;
  isFastingDay: boolean;
  fastingType: string;
  fastingDescriptionRo: string;

  summaryTitleRo: string;
  saints: SaintSummary[];
}

export interface SaintDetails {
    id: number;
    nameAndDescriptionRo: string;
    lifeDescriptionRo: string;
    iconId: number;
}

// Prayers
export interface Prayer {
  id: number;
  titleRo: string;
  textRo: string;
  category: string;
  subPrayers: Prayer[];
}

// Sacraments (Randuiala)
export interface Sacrament {
    id: number;
    titleRo: string;
    descriptionRo: string;
    category: string;
}

// Monasteries (Harta)
export interface Monastery {
    id: number;
    nameRo: string;
    descriptionRo: string;
    latitude: number;
    longitude: number;
}

// Apologetics
export interface ApologeticsItem {
    id: number;
    questionRo: string;
    answerRo: string;
    category: string;
}
