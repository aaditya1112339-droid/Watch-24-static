export type Watch24Page =
  | 'dashboard'
  | 'world-map'
  | 'headlines'
  | 'countries'
  | 'events'
  | 'disasters'
  | 'weather'
  | 'statistics'
  | 'future-outlook'
  | 'ai-assistant'
  | 'saved'
  | 'settings'
  | 'admin';

export type SeverityLevel = 'Major' | 'Moderate' | 'Minor';

export type NewsScope = 'national' | 'regional' | 'local' | 'global';

export type NewsCategory =
  | 'National headlines'
  | 'Regional news'
  | 'Local city news'
  | 'Politics'
  | 'Technology'
  | 'Science'
  | 'Business'
  | 'Economy'
  | 'Environment'
  | 'Natural disasters'
  | 'International relations'
  | 'Sports'
  | 'Entertainment'
  | 'Health'
  | 'Education';

export interface PublisherRecord {
  id: string;
  name: string;
  countryCode: string; // ISO-2 or 'GLOBAL'
  countryName: string;
  region: 'Asia' | 'Europe' | 'America' | 'Africa' | 'Oceania' | 'Global';
  scope: NewsScope;
  city?: string;
  language: string; // ISO-639-1 e.g. 'en', 'es', 'fr', 'ja', 'pt', 'ar', 'hi', 'ne', 'id', 'sw', 'ko', 'de'
  languageName: string;
  feedType: 'rss' | 'gdelt' | 'api';
  feedUrl: string;
  reliabilityScore: number; // 0-100
  accessRestrictions: string;
  enabled: boolean;
  lastFetchedAt: string | null;
  lastStatus: 'ok' | 'error' | 'pending';
  errorCount: number;
  articleCount: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  videoUrl?: string;
  publisher: string;
  publisherId?: string;
  publishedAt: string;
  language: string;
  languageCode?: string;
  description: string;
  aiSummary?: string;
  imageUrl?: string;
  countryCode?: string;
  countryName?: string;
  city?: string;
  scope?: NewsScope;
  region?: 'Asia' | 'Europe' | 'America' | 'Africa' | 'Oceania' | 'Global';
  category: NewsCategory;
  severity: SeverityLevel;
  importanceScore: number;
  balancedScore?: number;
  reliabilityScore?: number;
  sourceCount: number;
  lat?: number;
  lng?: number;
  sourceFeed: string;
  isReferenceSnapshot?: boolean;
}

export interface GlobalEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: SeverityLevel;
  locationName: string;
  countryCode: string;
  countryName: string;
  region: 'Asia' | 'Europe' | 'America' | 'Africa' | 'Oceania';
  lat: number;
  lng: number;
  publishedAt: string;
  updatedAt: string;
  importanceScore: number;
  sourceCount: number;
  agency: string;
  sourceUrl: string;
  imageUrl?: string;
  relatedArticles: NewsArticle[];
  isReferenceSnapshot?: boolean;
}

export interface DisasterAlert {
  id: string;
  type: 'Earthquake' | 'Flood' | 'Cyclone' | 'Landslide' | 'Wildfire' | 'Tsunami' | 'Volcano' | 'Drought';
  title: string;
  description: string;
  severity: SeverityLevel;
  alertColor: 'Red' | 'Orange' | 'Green';
  agency: 'USGS' | 'GDACS';
  locationName: string;
  countryName: string;
  lat: number;
  lng: number;
  magnitude?: number;
  depthKm?: number;
  tsunamiWarning?: boolean;
  publishedAt: string;
  sourceUrl: string;
  isReferenceSnapshot?: boolean;
}

export interface WeatherForecastDay {
  date: string;
  weatherCode: number;
  condition: string;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  windSpeedMax: number;
}

export interface WeatherHourlyPoint {
  time: string;
  temperature: number;
  precipitationProbability: number;
  weatherCode: number;
}

export interface WeatherReport {
  locationName: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  observedAt: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  precipitation: number;
  surfacePressure: number;
  weatherCode: number;
  condition: string;
  advisories: string[];
  daily: WeatherForecastDay[];
  hourly: WeatherHourlyPoint[];
  source: string;
}

export interface CountryProfile {
  code: string; // ISO alpha-2
  iso3: string; // ISO alpha-3
  name: string;
  officialName: string;
  nativeNames?: string[];
  altSpellings?: string[];
  flag: string;
  flagUrl?: string;
  capital: string;
  continent: string;
  region: 'Asia' | 'Europe' | 'America' | 'Africa' | 'Oceania';
  subregion: string;
  lat: number;
  lng: number;
  areaKm2: number;
  languages: string[];
  currency: string;
  population: number;
  populationYear: string;
  birthRatePer1000: number | null;
  deathRatePer1000: number | null;
  lifeExpectancy: number | null;
  populationGrowthPct: number | null;
  gdpUsd: number | null;
  gdpPerCapitaUsd: number | null;
  gdpYear: string;
  summary: string;
  dataSource: string;
  historicalSeries?: Array<{
    year: string;
    population?: number;
    gdpUsd?: number;
    lifeExpectancy?: number;
  }>;
}

export interface WorldDemographics {
  worldPopulation: number;
  populationYear: string;
  birthRatePer1000: number;
  deathRatePer1000: number;
  lifeExpectancy: number;
  populationGrowthPct: number;
  worldGdpUsd: number;
  gdpYear: string;
  estimatedBirthsPerYear: number;
  estimatedBirthsPerMonth: number;
  estimatedBirthsPerDay: number;
  estimatedBirthsPerSecond: number;
  estimatedDeathsPerYear: number;
  estimatedDeathsPerMonth: number;
  estimatedDeathsPerDay: number;
  estimatedDeathsPerSecond: number;
  dataSource: string;
  methodologyNote: string;
  historicalSeries: Array<{
    year: string;
    population: number;
    gdpTrillions: number;
    birthRate: number;
    deathRate: number;
  }>;
}

export interface CoverageTransparency {
  countriesWithArticles: number;
  countriesWithPublishers: number;
  totalTrackedCountries: number;
  languagesAvailable: Array<{ code: string; name: string; count: number }>;
  activePublishersCount: number;
  healthyPublishersCount: number;
  totalPublishersCount: number;
  lastSuccessfulUpdate: string | null;
  regionalDistribution: Record<string, number>;
  limitationsNote: string;
}

export interface SearchTestCaseResult {
  id: string;
  category:
    | 'Public Figures'
    | 'Local Politics'
    | 'Local Business & Economy'
    | 'Regional Natural Disasters'
    | 'Local-Language Topics'
    | 'International Technology';
  query: string;
  targetCountry: string;
  languageHint: string;
  expandedTerms: string[];
  matchedCount: number;
  topMatchTitle: string | null;
  topMatchCountry: string | null;
  passed: boolean;
  notes: string;
}

export interface FutureOutlookAnalysis {
  topic: string;
  title: string;
  analysisDate: string;
  confidenceLevel: 'Moderate-High' | 'Moderate' | 'Exploratory / Low';
  verifiedFactBasis: string[];
  possibleScenarios: Array<{
    horizon: string;
    scenarioTitle: string;
    description: string;
    drivers: string[];
  }>;
  factVsSpeculationNote: string;
  sources: Array<{
    title: string;
    publisher: string;
    url: string;
  }>;
  provider?: 'gemini' | 'groq' | 'openrouter' | 'cloudflare';
  model?: string;
  fallbackUsed?: boolean;
}

export interface ChatSourceCitation {
  title: string;
  publisher: string;
  url: string;
  publishedAt?: string;
}

export interface ChatResponsePayload {
  retrievedFacts: string[];
  aiExplanation: string;
  citations: ChatSourceCitation[];
  generatedAt: string;
  provider?: 'gemini' | 'groq' | 'openrouter' | 'cloudflare';
  model?: string;
  fallbackUsed?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  countryCode: string;
  interests: NewsCategory[];
  createdAt: string;
}

export interface Advertisement {
  id: string;
  title: string;
  sponsor: string;
  description: string;
  targetUrl: string;
  placement: 'sidebar' | 'feed' | 'banner';
  active: boolean;
  clicks: number;
  impressions: number;
  createdAt: string;
}

export interface CategoryRecord {
  id: string;
  name: NewsCategory;
  slug: string;
  description: string;
  enabled: boolean;
}

export interface NewsSourceRecord {
  id: string;
  name: string;
  type: 'gdelt' | 'rss' | 'guardian' | 'usgs' | 'gdacs';
  url: string;
  enabled: boolean;
  lastFetchedAt: string | null;
  lastStatus: 'ok' | 'error' | 'pending';
  errorCount: number;
}

export interface ContentReport {
  id: string;
  targetType: 'article' | 'event';
  targetId: string;
  targetTitle: string;
  reason: string;
  reporterEmail: string;
  status: 'open' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface ApiLogEntry {
  id: string;
  source: string;
  endpoint: string;
  status: number;
  ok: boolean;
  latencyMs: number;
  errorMessage?: string;
  timestamp: string;
}

export interface AdminLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  details: string;
  timestamp: string;
}
