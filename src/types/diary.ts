export type MoodOption = '' | 'SI' | 'NO' | 'COSI_COSI';
export type YesNoOption = '' | 'SI' | 'NO';
export type CityChoice = '' | 'BREMA' | 'PARIGI' | 'TUTTE_E_DUE';

export interface DiaryState {
  // 1. Copertina
  nome: string;
  dateViaggio: string;

  // 2. Prima di partire
  valigiaParole: string[];

  // 3. Brema - Scoperta e Foto
  bremaChecklist: string[];
  bremaFoto1Cosa: string;
  bremaFoto1Parola: string;
  bremaFoto2Cosa: string;
  bremaFoto2Piaciuto: MoodOption;

  // 4. Brema - Italiano
  bremaItSonoA: string;
  bremaItRappresenta: string;
  bremaItVedo: string;
  bremaItPiaciutoPerche: string;

  // 5. Brema - English & Español
  bremaEnThisIsA: string;
  bremaEnItIs: string;
  bremaEnILike: string;
  bremaEnFrase: string;
  bremaEsEstaEsUna: string;
  bremaEsLaCiudadEs: string;
  bremaEsMeGusta: string;
  bremaEsFrase: string;

  // 6. Parigi - Scoperta e Foto
  parigiChecklist: string[];
  parigiFoto1Cosa: string;
  parigiFoto1Parola: string;
  parigiFoto2Cosa: string;
  parigiFoto2Piaciuto: MoodOption;

  // 7. Parigi - Italiano
  parigiItSonoA: string;
  parigiItRappresenta: string;
  parigiItVedo: string;
  parigiItCosaPiuBella: string;

  // 8. Parigi - English & Español
  parigiEnItIsVery: string;
  parigiEnILike: string;
  parigiEnFavouritePlace: string;
  parigiEnMatched: string[];
  parigiEnFrase: string;
  parigiEsEsMuy: string;
  parigiEsMeGusta: string;
  parigiEsLugarFavorito: string;
  parigiEsFrase: string;

  // 9. Matematica
  distCasaBrema: string;
  distBremaParigi: string;
  distParigiCasa: string;
  distPiuLungaScelta: string;
  distPiuGrande: string;
  distPiuPiccola: string;
  distBremaParigiPiuLungaDi: string;
  math1Risposta: string;
  math2Risposta: string;
  math3Risposta: string;
  math4Risposta: string;

  // 10. Missione speciale & Ricordo
  missioneBremaMusicanti: YesNoOption;
  missioneBremaCibo: YesNoOption;
  missioneBremaCiboCosa: string;
  missioneParigiTorre: YesNoOption;
  missioneParigiCibo: YesNoOption;
  missioneParigiCiboCosa: string;

  ricordoCittaPreferita: CityChoice;
  ricordoPostoPreferito: string;
  ricordoCosaDivertente: string;
  ricordoCosaNuova: string;
  ricordoEmozioni: string[];
}

export const INITIAL_DIARY_STATE: DiaryState = {
  nome: 'Marco',
  dateViaggio: '',
  valigiaParole: [],

  bremaChecklist: [],
  bremaFoto1Cosa: '',
  bremaFoto1Parola: '',
  bremaFoto2Cosa: '',
  bremaFoto2Piaciuto: '',

  bremaItSonoA: 'Brema',
  bremaItRappresenta: '',
  bremaItVedo: '',
  bremaItPiaciutoPerche: '',

  bremaEnThisIsA: '',
  bremaEnItIs: '',
  bremaEnILike: '',
  bremaEnFrase: '',
  bremaEsEstaEsUna: '',
  bremaEsLaCiudadEs: '',
  bremaEsMeGusta: '',
  bremaEsFrase: '',

  parigiChecklist: [],
  parigiFoto1Cosa: '',
  parigiFoto1Parola: '',
  parigiFoto2Cosa: '',
  parigiFoto2Piaciuto: '',

  parigiItSonoA: 'Parigi',
  parigiItRappresenta: '',
  parigiItVedo: '',
  parigiItCosaPiuBella: '',

  parigiEnItIsVery: '',
  parigiEnILike: '',
  parigiEnFavouritePlace: '',
  parigiEnMatched: [],
  parigiEnFrase: '',
  parigiEsEsMuy: '',
  parigiEsMeGusta: '',
  parigiEsLugarFavorito: '',
  parigiEsFrase: '',

  distCasaBrema: '',
  distBremaParigi: '',
  distParigiCasa: '',
  distPiuLungaScelta: '',
  distPiuGrande: '',
  distPiuPiccola: '',
  distBremaParigiPiuLungaDi: '',
  math1Risposta: '',
  math2Risposta: '',
  math3Risposta: '',
  math4Risposta: '',

  missioneBremaMusicanti: '',
  missioneBremaCibo: '',
  missioneBremaCiboCosa: '',
  missioneParigiTorre: '',
  missioneParigiCibo: '',
  missioneParigiCiboCosa: '',

  ricordoCittaPreferita: '',
  ricordoPostoPreferito: '',
  ricordoCosaDivertente: '',
  ricordoCosaNuova: '',
  ricordoEmozioni: [],
};

export type PhotoKey =
  | 'copertina'
  | 'brema_1'
  | 'brema_2'
  | 'brema_preferita'
  | 'parigi_1'
  | 'parigi_2'
  | 'parigi_preferita'
  | 'missione_brema'
  | 'missione_parigi'
  | 'ricordo_finale';

export type PhotosMap = Partial<Record<PhotoKey, string>>;

export interface StepInfo {
  id: number;
  shortTitle: string;
  fullTitle: string;
  emoji: string;
}

export const DIARY_STEPS: StepInfo[] = [
  { id: 0, shortTitle: 'Copertina', fullTitle: 'Il mio viaggio in Europa', emoji: '🌍' },
  { id: 1, shortTitle: 'Valigia', fullTitle: 'Prima di partire', emoji: '🎒' },
  { id: 2, shortTitle: 'Brema Foto', fullTitle: 'Alla scoperta di Brema', emoji: '🇩🇪' },
  { id: 3, shortTitle: 'Brema IT', fullTitle: 'Italiano • Brema', emoji: '✍️' },
  { id: 4, shortTitle: 'Brema Lingue', fullTitle: 'English & Español • Brema', emoji: '🗣️' },
  { id: 5, shortTitle: 'Parigi Foto', fullTitle: 'Alla scoperta di Parigi', emoji: '🇫🇷' },
  { id: 6, shortTitle: 'Parigi IT', fullTitle: 'Italiano • Parigi', emoji: '✨' },
  { id: 7, shortTitle: 'Parigi Lingue', fullTitle: 'English & Español • Parigi', emoji: '🗼' },
  { id: 8, shortTitle: 'Numeri', fullTitle: 'Matematica e Linea del 20', emoji: '🔢' },
  { id: 9, shortTitle: 'Ricordo', fullTitle: 'Missione Speciale e Ricordo', emoji: '⭐' },
];
