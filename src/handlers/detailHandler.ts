import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting trial data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const title = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    
    // Fallback to URL matching if the NCT selector fails
    let nctId = await page.locator(SELECTORS.DETAIL_NCT).first().textContent().catch(() => '') || '';
    if (!nctId) {
        const urlMatch = request.url.match(/NCT\d+/);
        if (urlMatch) nctId = urlMatch[0];
    }

    const status = await page.locator(SELECTORS.DETAIL_STATUS).first().textContent().catch(() => '') || '';
    const studyType = await page.locator(SELECTORS.DETAIL_STUDY_TYPE).first().textContent().catch(() => '') || '';
    const phase = await page.locator(SELECTORS.DETAIL_PHASE).first().textContent().catch(() => '') || '';
    const sponsor = await page.locator(SELECTORS.DETAIL_SPONSOR).first().textContent().catch(() => '') || '';
    const conditions = await page.locator(SELECTORS.DETAIL_CONDITIONS).first().textContent().catch(() => '') || '';
    const enrollment = await page.locator(SELECTORS.DETAIL_ENROLLMENT).first().textContent().catch(() => '') || '';
    const startDate = await page.locator(SELECTORS.DETAIL_START_DATE).first().textContent().catch(() => '') || '';
    const completionDate = await page.locator(SELECTORS.DETAIL_END_DATE).first().textContent().catch(() => '') || '';

    const data: OutputData = {
        url: request.url,
        nctId: nctId.replace(/\s+/g, ' ').trim(),
        title: title.replace(/\s+/g, ' ').trim(),
        status: status.replace(/\s+/g, ' ').trim(),
        studyType: studyType.replace(/\s+/g, ' ').trim(),
        phase: phase.replace(/\s+/g, ' ').trim(),
        sponsor: sponsor.replace(/\s+/g, ' ').trim(),
        conditions: conditions.replace(/\s+/g, ' ').trim(),
        enrollment: enrollment.replace(/\s+/g, ' ').trim(),
        startDate: startDate.replace(/\s+/g, ' ').trim(),
        completionDate: completionDate.replace(/\s+/g, ' ').trim(),
        scrapedAt: new Date().toISOString(),
    };

    if (data.title || data.nctId) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'lead-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.nctId} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
