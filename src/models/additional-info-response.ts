import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { belgiumAdditionalInfoSchema, type BelgiumAdditionalInfo } from "./belgium-additional-info.js";
import { brazilAdditionalInfoSchema, type BrazilAdditionalInfo } from "./brazil-additional-info.js";
import { canadaAdditionalInfoSchema, type CanadaAdditionalInfo } from "./canada-additional-info.js";
import { chileAdditionalInfoSchema, type ChileAdditionalInfo } from "./chile-additional-info.js";
import { colombiaAdditionalInfoSchema, type ColombiaAdditionalInfo } from "./colombia-additional-info.js";
import { egyptAdditionalInfoSchema, type EgyptAdditionalInfo } from "./egypt-additional-info.js";
import { estoniaAdditionalInfoSchema, type EstoniaAdditionalInfo } from "./estonia-additional-info.js";
import { franceAdditionalInfoSchema, type FranceAdditionalInfo } from "./france-additional-info.js";
import { georgiaAdditionalInfoSchema, type GeorgiaAdditionalInfo } from "./georgia-additional-info.js";
import { germanyAdditionalInfoSchema, type GermanyAdditionalInfo } from "./germany-additional-info.js";
import { greeceAdditionalInfoSchema, type GreeceAdditionalInfo } from "./greece-additional-info.js";
import { indiaAdditionalInfoSchema, type IndiaAdditionalInfo } from "./india-additional-info.js";
import { indonesiaAdditionalInfoSchema, type IndonesiaAdditionalInfo } from "./indonesia-additional-info.js";
import { israelAdditionalInfoSchema, type IsraelAdditionalInfo } from "./israel-additional-info.js";
import { italyAdditionalInfoSchema, type ItalyAdditionalInfo } from "./italy-additional-info.js";
import { kenyaAdditionalInfoSchema, type KenyaAdditionalInfo } from "./kenya-additional-info.js";
import { malaysiaAdditionalInfoSchema, type MalaysiaAdditionalInfo } from "./malaysia-additional-info.js";
import { mexicoAdditionalInfoSchema, type MexicoAdditionalInfo } from "./mexico-additional-info.js";
import { monacoAdditionalInfoSchema, type MonacoAdditionalInfo } from "./monaco-additional-info.js";
import {
  philippinesAdditionalInfoSchema,
  type PhilippinesAdditionalInfo,
} from "./philippines-additional-info.js";
import { polandAdditionalInfoSchema, type PolandAdditionalInfo } from "./poland-additional-info.js";
import { romaniaAdditionalInfoSchema, type RomaniaAdditionalInfo } from "./romania-additional-info.js";
import {
  saudiArabiaAdditionalInfoSchema,
  type SaudiArabiaAdditionalInfo,
} from "./saudi-arabia-additional-info.js";
import {
  southKoreaAdditionalInfoSchema,
  type SouthKoreaAdditionalInfo,
} from "./south-korea-additional-info.js";
import { spainAdditionalInfoSchema, type SpainAdditionalInfo } from "./spain-additional-info.js";
import { turkeyAdditionalInfoSchema, type TurkeyAdditionalInfo } from "./turkey-additional-info.js";
import { ukraineAdditionalInfoSchema, type UkraineAdditionalInfo } from "./ukraine-additional-info.js";
import {
  uzbekistanAdditionalInfoSchema,
  type UzbekistanAdditionalInfo,
} from "./uzbekistan-additional-info.js";
import { vietnamAdditionalInfoSchema, type VietnamAdditionalInfo } from "./vietnam-additional-info.js";

export type AdditionalInfoResponse = {
  malaysiaAdditionalInfo?: MalaysiaAdditionalInfo;
  israelAdditionalInfo?: IsraelAdditionalInfo;
  estoniaAdditionalInfo?: EstoniaAdditionalInfo;
  canadaAdditionalInfo?: CanadaAdditionalInfo;
  brazilAdditionalInfo?: BrazilAdditionalInfo;
  spainAdditionalInfo?: SpainAdditionalInfo;
  kenyaAdditionalInfo?: KenyaAdditionalInfo;
  southKoreaAdditionalInfo?: SouthKoreaAdditionalInfo;
  turkeyAdditionalInfo?: TurkeyAdditionalInfo;
  georgiaAdditionalInfo?: GeorgiaAdditionalInfo;
  italyAdditionalInfo?: ItalyAdditionalInfo;
  romaniaAdditionalInfo?: RomaniaAdditionalInfo;
  ukraineAdditionalInfo?: UkraineAdditionalInfo;
  polandAdditionalInfo?: PolandAdditionalInfo;
  saudiArabiaAdditionalInfo?: SaudiArabiaAdditionalInfo;
  indiaAdditionalInfo?: IndiaAdditionalInfo;
  indonesiaAdditionalInfo?: IndonesiaAdditionalInfo;
  vietnamAdditionalInfo?: VietnamAdditionalInfo;
  egyptAdditionalInfo?: EgyptAdditionalInfo;
  greeceAdditionalInfo?: GreeceAdditionalInfo;
  uzbekistanAdditionalInfo?: UzbekistanAdditionalInfo;
  philippinesAdditionalInfo?: PhilippinesAdditionalInfo;
  belgiumAdditionalInfo?: BelgiumAdditionalInfo;
  chileAdditionalInfo?: ChileAdditionalInfo;
  franceAdditionalInfo?: FranceAdditionalInfo;
  monacoAdditionalInfo?: MonacoAdditionalInfo;
  germanyAdditionalInfo?: GermanyAdditionalInfo;
  mexicoAdditionalInfo?: MexicoAdditionalInfo;
  colombiaAdditionalInfo?: ColombiaAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalInfoResponseSchema: Schema<AdditionalInfoResponse> = s.object<AdditionalInfoResponse>(
  {
    malaysiaAdditionalInfo: s.optional(s.lazy(() => malaysiaAdditionalInfoSchema)),
    israelAdditionalInfo: s.optional(s.lazy(() => israelAdditionalInfoSchema)),
    estoniaAdditionalInfo: s.optional(s.lazy(() => estoniaAdditionalInfoSchema)),
    canadaAdditionalInfo: s.optional(s.lazy(() => canadaAdditionalInfoSchema)),
    brazilAdditionalInfo: s.optional(s.lazy(() => brazilAdditionalInfoSchema)),
    spainAdditionalInfo: s.optional(s.lazy(() => spainAdditionalInfoSchema)),
    kenyaAdditionalInfo: s.optional(s.lazy(() => kenyaAdditionalInfoSchema)),
    southKoreaAdditionalInfo: s.optional(s.lazy(() => southKoreaAdditionalInfoSchema)),
    turkeyAdditionalInfo: s.optional(s.lazy(() => turkeyAdditionalInfoSchema)),
    georgiaAdditionalInfo: s.optional(s.lazy(() => georgiaAdditionalInfoSchema)),
    italyAdditionalInfo: s.optional(s.lazy(() => italyAdditionalInfoSchema)),
    romaniaAdditionalInfo: s.optional(s.lazy(() => romaniaAdditionalInfoSchema)),
    ukraineAdditionalInfo: s.optional(s.lazy(() => ukraineAdditionalInfoSchema)),
    polandAdditionalInfo: s.optional(s.lazy(() => polandAdditionalInfoSchema)),
    saudiArabiaAdditionalInfo: s.optional(s.lazy(() => saudiArabiaAdditionalInfoSchema)),
    indiaAdditionalInfo: s.optional(s.lazy(() => indiaAdditionalInfoSchema)),
    indonesiaAdditionalInfo: s.optional(s.lazy(() => indonesiaAdditionalInfoSchema)),
    vietnamAdditionalInfo: s.optional(s.lazy(() => vietnamAdditionalInfoSchema)),
    egyptAdditionalInfo: s.optional(s.lazy(() => egyptAdditionalInfoSchema)),
    greeceAdditionalInfo: s.optional(s.lazy(() => greeceAdditionalInfoSchema)),
    uzbekistanAdditionalInfo: s.optional(s.lazy(() => uzbekistanAdditionalInfoSchema)),
    philippinesAdditionalInfo: s.optional(s.lazy(() => philippinesAdditionalInfoSchema)),
    belgiumAdditionalInfo: s.optional(s.lazy(() => belgiumAdditionalInfoSchema)),
    chileAdditionalInfo: s.optional(s.lazy(() => chileAdditionalInfoSchema)),
    franceAdditionalInfo: s.optional(s.lazy(() => franceAdditionalInfoSchema)),
    monacoAdditionalInfo: s.optional(s.lazy(() => monacoAdditionalInfoSchema)),
    germanyAdditionalInfo: s.optional(s.lazy(() => germanyAdditionalInfoSchema)),
    mexicoAdditionalInfo: s.optional(s.lazy(() => mexicoAdditionalInfoSchema)),
    colombiaAdditionalInfo: s.optional(s.lazy(() => colombiaAdditionalInfoSchema)),
  },
  { additionalProperties: s.json() },
);
