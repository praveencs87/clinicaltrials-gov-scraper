import { PlaywrightCrawler } from 'crawlee';
import { Actor } from 'apify';
import { ScraperInput, CONFIG, SELECTORS } from './config.js';
import { handleDetailPage } from './handlers/detailHandler.js';

export async function createCrawler(input: ScraperInput) {
    const state = { extractedCount: 0 };
    
    const { chromium } = await import('playwright');
    
    return new PlaywrightCrawler({
        proxyConfiguration: await Actor.createProxyConfiguration(
            input.proxyConfiguration || { useApifyProxy: true }
        ),
        
        maxConcurrency: CONFIG.MAX_CONCURRENCY,
        maxRequestRetries: CONFIG.MAX_RETRIES,
        requestHandlerTimeoutSecs: CONFIG.REQUEST_TIMEOUT / 1000,
        
        browserPoolOptions: {
            useFingerprints: true,
        },
        
        launchContext: {
            launcher: chromium,
            launchOptions: {
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-blink-features=AutomationControlled',
                ],
            },
        },

        requestHandler: async (context: any) => {
            const { request, page, log, enqueueLinks } = context;
            
            if (input.maxItems && state.extractedCount >= input.maxItems) {
                log.info('Max items reached, skipping request.');
                return;
            }

            log.info(`Processing: ${request.url}`);

            const title = await page.title();
            if (title.includes('Attention Required') || title.includes('Just a moment') || title.includes('Cloudflare') || title.includes('PerimeterX') || title.includes('Datadome')) {
                throw new Error('Blocked by WAF. Retrying...');
            }

            // ClinicalTrials.gov study detail pages always contain /study/NCT
            if (request.userData.label === 'DETAIL' || /\/study\/NCT\d+/.test(request.url)) {
                await handleDetailPage(context, input, state);
            } else {
                // Handle search page
                log.info(`Parsing search results page: ${request.url}`);
                
                try {
                    await page.waitForLoadState('networkidle', { timeout: 15000 });
                } catch (e) {
                    log.warning('Network idle timeout on search page.');
                }
                
                // The new modern site often requires slight scrolling to render list items
                for (let i = 0; i < 3; i++) {
                    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
                    await page.waitForTimeout(1000);
                }

                // Enqueue detail pages
                const enqueued = await enqueueLinks({
                    selector: SELECTORS.LISTING_LINK,
                    label: 'DETAIL',
                    baseUrl: new URL(request.url).origin,
                    globs: ['**/study/NCT**']
                });
                
                log.info(`Enqueued ${enqueued.processedRequests.length} trials from search page.`);

                // Pagination logic
                if (!input.maxItems || state.extractedCount + enqueued.processedRequests.length < input.maxItems) {
                    try {
                        const nextUrl = await page.evaluate((selector: string) => {
                            const btn = document.querySelector(selector);
                            // It might be a link or a button that updates the URL state
                            if (btn && btn.tagName === 'A') {
                                return (btn as HTMLAnchorElement).href;
                            }
                            return null;
                        }, SELECTORS.PAGINATION_NEXT);
                        
                        if (nextUrl) {
                            log.info(`Enqueuing next page: ${nextUrl}`);
                            await enqueueLinks({
                                urls: [nextUrl],
                                label: 'SEARCH'
                            });
                        } else {
                            log.info('Pagination logic for modern site might require API interception or click emulation.');
                        }
                    } catch (e) {
                        log.warning('Could not process pagination.');
                    }
                }
            }
        },

        failedRequestHandler: async ({ request, log }: any, error: any) => {
            log.error(`Request failed completely: ${request.url}`, {
                error: error.message,
            });
        },
    });
}
