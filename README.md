# ClinicalTrials.gov Scraper

**Scrape the premier global registry for clinical studies.**

The ClinicalTrials.gov Scraper is built for pharmaceutical companies, biotech startups, and healthcare researchers who need to programmatically monitor competitor pipelines, track clinical recruitment statuses, and analyze detailed study protocols.

## What can this Crawler do?

- ✅ **Trial Extraction** - Extracts NCT Identifiers, trial titles, and direct URLs.
- ✅ **Status Tracking** - Captures the current recruitment and overall study status.
- ✅ **Protocol Details** - Extracts study phases, conditions treated, and study types.
- ✅ **Sponsorship** - Identifies the lead sponsor or collaborator running the trial.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape ClinicalTrials.gov?

ClinicalTrials.gov is the definitive source for ongoing and completed medical research. Scraping it helps you:

- 🎯 **Pharma Intelligence** - Monitor competitor drug development pipelines and phase progressions.
- 📊 **Recruitment Analytics** - Track enrollment counts and start/completion dates across specific medical conditions (e.g., Oncology, Neurology).
- 📍 **Partner Discovery** - Identify biotech firms or academic institutions actively sponsoring trials in your research domain.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to the trial | "https://clinicaltrials.gov/study/NCT01234567" |
| **nctId** | Registry identifier | "NCT01234567" |
| **title** | Trial headline | "A Study of Drug X in Breast Cancer" |
| **status** | Overall status | "Recruiting" |
| **phase**| Trial phase | "Phase 2" |
| **sponsor**| Lead organization | "Acme Pharmaceuticals" |
| **conditions**| Targeted diseases | "Breast Cancer, Solid Tumors" |
| **enrollment** | Target subjects | "250" |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide ClinicalTrials.gov search URLs (e.g. `https://clinicaltrials.gov/search?cond=Cancer`).
3. **Configure options** - Set the maximum number of trials to extract.
4. **Start the scraper** - Click Start. (Standard Apify proxies are sufficient).

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$2.00 per 1,000 trials** extracted.

## Is it legal?

Yes. ClinicalTrials.gov data is fundamentally in the public domain and provided by the U.S. National Library of Medicine. Ensure you respect reasonable rate limits so as not to disrupt the public service.

---

**License**: Apache-2.0 | **Version**: 1.0
