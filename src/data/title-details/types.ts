export interface TitleDetails {
  /** First US release, ISO date. For series, the first episode. */
  releaseDate: string;
  /** Film directors, or the series' creator / head writer. */
  directors: string[];
  /** Film running time, or the total of all episodes for a series. */
  runtimeMinutes: number;
  /** Series only. */
  episodes?: number;
  /** Two to four plain sentences. May spoil this title's setup, not its ending. */
  story: string;
  /** Mid- and post-credit scenes in order. Empty when there are none, left out when we do not know. */
  creditScenes?: string[];
}

export type TitleDetailsMap = Record<string, TitleDetails>;
