import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language code used to return translated titles. */
export const LanguageCodeListAccountActivitiesRequest = {
  EnUs: "en-US",
  EnGb: "en-GB",
  IdId: "id-ID",
  DeDe: "de-DE",
  EsEs: "es-ES",
  FrFr: "fr-FR",
  JaJp: "ja-JP",
  ItIt: "it-IT",
  PtPt: "pt-PT",
  KoKr: "ko-KR",
  ZhCn: "zh-CN",
  ZhTw: "zh-TW",
  TrTr: "tr-TR",
} as const;
export type LanguageCodeListAccountActivitiesRequest =
  | (typeof LanguageCodeListAccountActivitiesRequest)[keyof typeof LanguageCodeListAccountActivitiesRequest]
  | (string & {});

export const languageCodeListAccountActivitiesRequestSchema: EnumSchema<LanguageCodeListAccountActivitiesRequest> =
  s.enumOf<LanguageCodeListAccountActivitiesRequest>(LanguageCodeListAccountActivitiesRequest);
