export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    nctId: string;
    title: string;
    status: string;
    studyType: string;
    phase: string;
    sponsor: string;
    conditions: string;
    enrollment: string;
    startDate: string;
    completionDate: string;
    scrapedAt: string;
}

export const SELECTORS = {
    LISTING_LINK: 'a.study-link, a[href^="/study/NCT"]',
    DETAIL_TITLE: 'h1.study-title, h1[class*="Title"]',
    DETAIL_NCT: '.nct-id, [data-testid="nct-number"]',
    DETAIL_STATUS: '.study-status, [data-testid="overall-status"]',
    DETAIL_STUDY_TYPE: '.study-type, [data-testid="study-type"]',
    DETAIL_PHASE: '.study-phase, [data-testid="study-phase"]',
    DETAIL_SPONSOR: '.sponsor, [data-testid="sponsor-name"]',
    DETAIL_CONDITIONS: '.conditions, [data-testid="conditions"]',
    DETAIL_ENROLLMENT: '.enrollment, [data-testid="enrollment-count"]',
    DETAIL_START_DATE: '.start-date, [data-testid="start-date"]',
    DETAIL_END_DATE: '.completion-date, [data-testid="primary-completion-date"]',
    PAGINATION_NEXT: 'button[aria-label="Next page"], a.next-page'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
