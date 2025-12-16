export type LanguageCode = 'ar' | 'en' | 'it' | 'de' | 'fr' | 'es';

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Document {
  id: string;
  title: string;
  source: string;
  date: string;
  type: 'Report' | 'Legal' | 'Statement';
  url: string;
}

export interface StatData {
  month: string;
  signatures: number;
  countries: number;
}

export enum ActionStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ActivistProfile {
  id: string;
  name: string;
  status: string;
  image: string;
  desc: string;
}

export interface PressRelease {
  id: string;
  date: string;
  title: string;
  source: string;
  link: string;
}

export interface PieChartData {
  name: string;
  value: number;
  fill: string;
}

export interface RoadmapStep {
  id: number;
  title: string;
  status: 'completed' | 'current' | 'upcoming';
  date: string;
}

export interface TranslationDictionary {
  [key: string]: {
    dir: 'rtl' | 'ltr';
    heroTitle: string;
    heroSubtitle: string;
    heroDesc: string;
    joinCampaign: string;
    viewEvidence: string;
    emergencyUpdate: string;
    emergencyAction: string;
    navTimeline: string;
    navDocs: string;
    navStats: string;
    navAction: string;
    timelineTitle: string;
    timelineDesc: string;
    docsTitle: string;
    docsDesc: string;
    statsTitle: string;
    statsDesc: string;
    actionTitle: string;
    actionDesc: string;
    formName: string;
    formCountry: string;
    formOfficial: string;
    formOfficialHint: string;
    generateBtn: string;
    generating: string;
    legalLetterLabel: string;
    copy: string;
    sendEmail: string;
    footerPrivacy: string;
    footerTracking: string;
    footerData: string;
    footerContact: string;

    statDays: string;
    statReports: string;
    statSigners: string;
    quoteText: string;
    quoteAuthor: string;
    quoteRole: string;
    contextTitle: string;
    contextSubtitle: string;
    mapTitle: string;
    facesTitle: string;
    resourcesTitle: string;
    resourcesText: string;
    pressTitle: string;
    latestReleases: string;
    mediaKit: string;
    downloadKit: string;
    roadmapTitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    evidenceTitle: string;
    evidenceSubtitle: string;
    legalAnalysisTitle: string;
    legalAnalysisText: string;
  };
}