// Minimal example: run the wanted-kr-jobs-scraper Actor on the Apify API and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~wanted-kr-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Back-end developer jobs ("백엔드") in Seoul. Five postings keep this test quick and cheap: raise maxItems for a real export.
const input = {
    keywords: '백엔드',
    locations: ['seoul'],
    maxItems: 5,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

async function main() {
    // 1024 MB is enough for this Actor and keeps the start fee low.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} job postings`);
    for (const job of jobs) {
        // Wanted prints no salary on a posting: salaryMin and salaryMax are always null. The pay figure is the company's average yearly salary.
        const companyPay = job.companyAverageSalaryKrw ? `company average ${job.companyAverageSalaryKrw.toLocaleString('en-US')} KRW/year` : 'company pay not stated';
        const posted = (job.datePosted ?? '').slice(0, 10) || 'date not stated';
        const place = [job.city, job.region].filter(Boolean).join(', ') || 'place not stated';
        // experienceYearsMax is null when the site states no upper bound.
        const range = job.experienceYearsMax == null ? `${job.experienceYearsMin}+` : `${job.experienceYearsMin}-${job.experienceYearsMax}`;
        const years = job.experienceYearsMin == null ? 'experience not stated' : `${range} years`;
        console.log(`${job.title} | ${job.companyName ?? 'employer hidden'} | ${place} | ${job.employmentType} | ${years} | ${companyPay} | posted ${posted}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
