# How to Scrape Wanted.co.kr: South Korea Startup and Tech Job Postings with Employer, Experience, Contract, Full Text and Company Pay Figures (Wanted API)

> **Run it now, no code: [wanted-kr-jobs-scraper on the Apify Store](https://apify.com/bibian/wanted-kr-jobs-scraper)** &nbsp;|&nbsp; $0.002 per job posting ($2.00 per 1,000) &nbsp;|&nbsp; no login, no proxy to set up

Wanted scraper: South Korea startup and tech job postings from wanted.co.kr with employer, place, experience, contract, full text and the company's average salary, as JSON, CSV or Excel, with no login. [Wanted](https://www.wanted.co.kr/) (원티드) is the job board of Korean startups, scale-ups and tech companies: it listed about 14,000 open postings in Korea on 7 December 2026. The site shows its postings as a searchable list, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per posting with the employer and its Wanted page, the district and the province, the experience asked in years, the contract (`정규직`, `계약직`, `인턴`), the job group and job tags, the publication and closing dates, the apply page of the employer when it has one, the full text in sections, and the figures the site shows for the company behind the posting: average yearly salary, headcount, sales and year of foundation. It filters by job group, province, keyword, experience, company size and contract, or reads any list address copied from the site. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: Wanted scraper, Wanted Korea API, wanted.co.kr job postings dataset, Korean startup jobs data, how to scrape Wanted, 원티드 채용 data, jobs in Seoul data, developer jobs in Korea, Korean company average salary, Korea tech jobs export, monitor new Korean jobs daily.

## What you get from the Wanted scraper

- **Filter like on the site, or paste a list.** Pick job groups (software development, marketing, sales, design, finance...), provinces, an experience level, a company size and a contract, type keywords in Korean or English, or paste the address of any list of the site (every job, a job group, one job of a group, with the filters of the page). With nothing typed in, the run reads the newest postings of the whole country.
- **The full posting on every row.** By default the Actor opens each posting page to add the publication date, the closing time, the contract, the remote flag, the job tags, the apply link, whether foreigners may apply, the preferred languages and the full text in sections (`[포지션 소개]`, `[주요업무]`, `[자격요건]`...). The ten-posting tests below took 14 to 17 seconds. Without opening the postings, the site serves 100 postings per request.
- **Company pay and size next to every posting.** Wanted prints no salary on a posting, so `salaryMin` and `salaryMax` are always `null` and nothing is guessed. The pay information the site does give is on the company page, read once per company: `companyAverageSalaryKrw` (average yearly salary, from national pension records), `companyEmployeeCount`, `companyRevenueKrw`, `companyFoundedYear` and `companySizeLabel`.
- **Experience as numbers.** `experienceYearsMin` and `experienceYearsMax` are the years the posting asks (`null` for no upper bound), with the site's word in `experienceLevel` (`신입` entry level, `신입·경력`, `경력`).
- **Foreign-friendly roles.** `acceptsForeigners` and `preferredLanguages` say whether the employer opened the posting to foreign applicants and which languages it prefers.
- **A daily watch that charges only for what is new.** Tick `onlyNew` and schedule the Actor: each run delivers, and bills, only the postings no earlier run of that search delivered.
- **No contact data.** The Actor never reads a recruiter name, an e-mail address or a phone number, removes contact lines from the texts, and leaves out a company named like a private person.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (five postings from a live run on 8 December 2026, 06:34 UTC, descriptions shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json).

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the Wanted fields come after them.

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`wanted.co.kr:<number>`), the posting number of the site, and `wanted.co.kr`; the same from one run to the next |
| `url`, `title` | The posting's page on Wanted (the link to cite) and the title as published |
| `companyName`, `confidentialCompany`, `companyUrl` | The employer; `null` with `true` when its name is withheld or when it is named like a private person; its company page on Wanted |
| `locationLabel`, `city`, `region`, `postalCode`, `country` | The place as the site prints it (`서울 강남구`), the district (`강남구`), the province or metropolitan city (`서울`, `경기`), `null` (the site gives no postal code), and `KR` |
| `remote` | `remote`, `hybrid`, `onsite` or `unknown`: the site's remote work flag gives `remote`, a hybrid word in the title or the text gives `hybrid`, otherwise `unknown` |
| `employmentType`, `employmentTypeLabel` | `full_time`, `contract`, `internship`, or `unknown` when the posting is not opened; the site's word (`정규직`, `계약직`, `인턴`) |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod` | Always `null`: Wanted prints no salary on its postings. See the company figures below |
| `datePosted`, `validThrough` | The publication day as the site writes it (`2026-12-08`, with opened postings) and the closing time when the posting has one (`2027-01-07T00:00:00+09:00`, Korean time); most postings run until filled and have `null` |
| `experienceLevel`, `experienceYearsMin`, `experienceYearsMax` | `신입`, `신입·경력` or `경력`, as the site words it, and the years it asks; `experienceYearsMax` is `null` when the site states no upper bound |
| `industry`, `skills` | The industry of the employer (`IT, 컨텐츠`, `제조`, `판매, 유통`) and `[]` (the site lists job tags, not skills: see `jobRoles`) |
| `jobCategory`, `jobRoles` | The job group (`개발`, `마케팅·광고`) and the job tags of the posting (`자바 개발자`, `프론트엔드 개발자`) |
| `regionKey`, `districtKey` | The site's keys for the place (`seoul`, `seoul.gangnam-gu`): the keys you can put in a list address |
| `address`, `rewardLabel` | The street address of the employer, and the hiring reward the site advertises (`100만원`) |
| `applyUrl`, `acceptsForeigners`, `preferredLanguages` | With opened postings: the employer's own apply page when it sends candidates there, whether foreign applicants are welcome, the languages preferred (`영어`) |
| `companyId`, `companyReplyRate` | The company number on Wanted and the response rate the site shows for it, in percent |
| `companyAverageSalaryKrw`, `companyEmployeeCount`, `companyFoundedYear`, `companyRevenueKrw`, `companySizeLabel`, `companyWebsite` | With company figures: the average yearly salary and headcount the site shows for the company (national pension records), its year of foundation, yearly sales in won, its size band (`51~300명`) and its website; `null` when the site has no figure |
| `description` | With full descriptions: the plain text, in sections |
| `searchUrl`, `scrapedAt` | The list address you pasted when the posting came from one, and the extraction time |

Five real rows from the pre-filled test run (software development jobs, newest first, titles shortened):

| Title | Employer | Place | Experience | Company average salary (KRW per year) | Company headcount | Published |
|---|---|---|---|---|---|---|
| Technical Product Owner | 코그넥스코리아 | 서울 서초구 | 경력, 5 years or more | 59,320,000 | 87 | 2026-12-08 |
| 메일개발팀 백엔드(BE) 개발자 - 캘린더 | 다음 | 경기 성남시 | 경력, 4 to 12 years | 60,320,000 | 246 | 2026-12-08 |
| 로봇 핸드 임베디드 엔지니어 | 씨메스로보틱스 | 서울 강남구 | 경력, 3 to 10 years | not shown | 201 | 2026-12-08 |
| 메일개발팀 프론트엔드(FE) 개발자 - 캘린더 | 다음 | 경기 성남시 | 경력, 4 to 12 years | 60,320,000 | 246 | 2026-12-08 |
| CTO (최고기술책임자) / 제조 AI OS 기술 총괄 | 아이제라 | 서울 금천구 | 경력, 10 to 19 years | not shown | 34 | 2026-12-08 |

All five are `full_time`. The pay columns belong to the company, not to the posting: two postings of the same company (the second and the fourth row) show the same figures, and two companies have no average salary on their page, which is common for young companies.

## Use cases

- **Watch the Korean startup job market.** Who is hiring, in which district, for which role and how many years of experience, newest postings first, with the publication date on every row.
- **Benchmark pay by company.** Wanted prints no salary on a posting, but it shows each company's average yearly salary and headcount: they sit next to every posting, in won, as numbers.
- **Source foreign-friendly roles.** `acceptsForeigners` and `preferredLanguages` say which employers opened a posting to foreign applicants and which languages they prefer.
- **Build a recruitment or sales lead list.** Every posting names the company behind it with its Wanted page, industry, size, year of foundation and website.
- **Feed a job alert or an aggregator.** A stable `id`, the publication date (`datePosted`) and the posting's page (`url`) on every row, and `onlyNew` so each scheduled run only pays for fresh postings.
- **Copy a list from the site.** Run a filter on wanted.co.kr (a job, a place, an experience level), copy the address bar into **Search URLs** and get what the page lists.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | List pages of wanted.co.kr: every job (`/wdlist`), a job group (`/wdlist/518`) or one job of a group (`/wdlist/518/872`), with the filters of the page: `locations`, `years`, `employee_count`, `job_sort`. The country is always South Korea. A parameter the Actor does not know is named in the log; the search page, a posting page, a company page or another site is refused with a clear message. |
| `keywords` | Words of the job title, in Korean or English: `백엔드`, `python`, `마케터`. Several searches at once: separate them with a comma. |
| `categories` | Job groups, by the number of the site (the first number of a `/wdlist/<group>` address): `518` software development, `523` marketing and advertising, `530` sales, `511` design, `507` management and business, `508` finance... Empty means every group. For one job inside a group, paste its list address. |
| `locations` | Provinces and metropolitan cities by key: `seoul`, `busan`, `daegu`, `incheon`, `gyeonggi`, `jeju`... Empty means the whole country. For a district, paste a list address with a `locations` parameter such as `seoul.gangnam-gu`. |
| `experience` | `any`, or `0` (entry level) to `10` (ten years or more): postings that accept applicants with this many years of experience. |
| `companySize` | The site's filter on the number of people at the company: `1~4`, `5~10`, `11~50`, `51~200`, `201~500`, `501~1000`, `1001~5000`, `5001~10000`, `10001~`. |
| `employmentTypes` | Keep only `full_time`, `contract` or `internship`. The contract is on the posting page, so every posting is opened to know it: a narrow filter reads more pages than it saves. |
| `sortBy` | `latest` (default) or `popularity`, for the searches you fill in. A pasted address keeps its own order. |
| `maxItems` | The run stops once this many postings are saved (default 50; the country held about 14,000 postings on 7 December 2026). |
| `onlyNew` | For scheduled runs: skip postings an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDetails` | On by default: open each posting page to add the publication date, the closing time, the contract, the remote flag, the job tags, the apply link, the foreigner flag and the preferred languages. |
| `includeDescriptions` | On by default: the text of each posting in sections. It comes with the posting page, at no extra request. |
| `includeCompanyStats` | On by default: open the page of each company, once per company, to add the average salary, the headcount, the sales and the year of foundation. |

With the three last options off, no posting is opened: 100 postings per request, the list line only. The fields make a search of their own when you fill them in next to a pasted address; they do not narrow it. Leave everything empty to read the newest postings of the whole country.

Ready-to-copy inputs. The three searches below were run on the Apify cloud on 8 December 2026 (06:34 to 06:38 UTC) with `maxItems` lowered to 10 (5 for the last one) and nothing else changed.

The software development list of the site, newest first, pasted (this is the pre-filled input of the Actor, and the run behind [`sample-output.json`](sample-output.json)). The test returned 10 postings with text and company figures in 14 seconds for $0.0225 at the free-plan price: 8 in Seoul and 2 in Gyeonggi, all `full_time` and all `경력` (experienced), from 8 companies (two companies posted two roles each), all published on 8 December, 2 open to foreign applicants. The company average salary was shown for 6 of the 10 rows and the headcount for 9:

```json
{
  "searchUrls": [
    "https://www.wanted.co.kr/wdlist/518?country=kr&job_sort=job.latest_order&years=-1&locations=all"
  ],
  "maxItems": 50
}
```

Entry-level marketing postings in companies of 51 to 200 people, charged only for what is new (set it on a daily schedule). The test returned 10 postings in 17 seconds for $0.0225, from 10 different companies: 9 in Seoul and 1 in Gyeonggi, 9 `full_time` and 1 `internship`, all `신입·경력` (open to entry level), published between 1 and 7 December, 3 open to foreign applicants. It was the first run of that search, so the memory was empty and nothing was skipped; by design the next run leaves those ten out. Mind the size filter: it uses the site's own band, and the headcount on the company page differs for some rows (see the notes below):

```json
{
  "categories": ["523"],
  "experience": "0",
  "companySize": "51~200",
  "onlyNew": true,
  "maxItems": 200
}
```

Back-end developers in Seoul, matched on the title: this is the input of [`examples/run.js`](examples/run.js) and [`examples/run.py`](examples/run.py), run for real with `maxItems` at 5. The test returned 5 postings in 8 seconds for $0.0125: all in Seoul, all `full_time`, from 3 companies, published on 7 and 8 December, with a company average salary on 3 of the 5 rows:

```json
{
  "keywords": "백엔드",
  "locations": ["seoul"],
  "maxItems": 50
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/wanted-kr-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the software development list of the site and 50 postings; pick job groups, provinces or keywords and the run searches that instead.
2. Add keywords, job groups, provinces, an experience level or a company size, or paste a Wanted list address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results**.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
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
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the wanted-kr-jobs-scraper Actor on the Apify API and print five job postings.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~wanted-kr-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Job titles are Korean: the Windows console code page cannot print them, so write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Back-end developer jobs ("백엔드") in Seoul. Five postings keep this test quick and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "백엔드",
    "locations": ["seoul"],
    "maxItems": 5,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


# 1024 MB is enough for this Actor and keeps the start fee low.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} job postings")
for job in jobs:
    # Wanted prints no salary on a posting: salaryMin and salaryMax are always None. The pay figure is the company's average yearly salary.
    if job.get("companyAverageSalaryKrw"):
        company_pay = f"company average {job['companyAverageSalaryKrw']:,} KRW/year"
    else:
        company_pay = "company pay not stated"
    posted = (job.get("datePosted") or "")[:10] or "date not stated"
    place = ", ".join(part for part in (job.get("city"), job.get("region")) if part) or "place not stated"
    # experienceYearsMax is None when the site states no upper bound.
    if job.get("experienceYearsMin") is None:
        years = "experience not stated"
    elif job.get("experienceYearsMax") is None:
        years = f"{job['experienceYearsMin']}+ years"
    else:
        years = f"{job['experienceYearsMin']}-{job['experienceYearsMax']} years"
    print(f"{job['title']} | {job.get('companyName') or 'employer hidden'} | {place} | {job.get('employmentType')} | {years} | {company_pay} | posted {posted}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because Korean titles hold characters the default code page cannot print.

## Pricing

Pay per result: **$0.002 per job posting** ($2.00 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.0016 per posting, $1.60 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). A run that saves 100 postings costs about $0.20 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the three test runs on 1 GB all finished without trouble. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (8 December 2026); the [Store page](https://apify.com/bibian/wanted-kr-jobs-scraper) is the reference.

## Limits and honest notes

- **There is no salary on a posting.** Wanted has no pay field on a posting (its own structured data states 0), so the four salary fields are `null` on every row: 20 of 20 in the two ten-posting tests. The text of a posting sometimes states a pay: it is in `description`, as written. The only pay figure is the company's average yearly salary, and it is empty for companies without one on their page (4 of the 10 rows of the pre-filled run, 2 of the 10 of the marketing run).
- **The company figures are the site's, not an audit.** They come from the company page, read once per company. In the tests the same average salary showed up for different companies (60,320,000 won for three of them): treat the figure as the site's indication, and check a company page before you rely on it for one company.
- **The size filter follows the site's own band.** In the marketing test asked for 51 to 200 people, the headcount on the company page was 51, 78, 83, 85 and 109 for five rows but 11, 43, 214 and 571 for four others (one row has none): the filter and the company page do not count people the same way.
- **`remote` was `unknown` on all 20 rows of the tests.** The site's remote flag is rare; a posting that says nothing stays `unknown`, which is not a statement that it is on site.
- **Some fields are mostly empty.** `applyUrl` was `null` on 20 of 20 rows (it is filled only when the employer sends candidates to its own page), `preferredLanguages` was empty on 15 of 20, `validThrough` on 12 of 20 (most postings run until filled), and `companyRevenueKrw` on 6 of 20. `postalCode` and `skills` are always empty. `rewardLabel` read `100만원` on all 20 rows, so do not use it to tell postings apart.
- **A thin run without postings opened.** With `includeDetails`, `includeDescriptions` and `includeCompanyStats` off, the Actor keeps the list line only: the contract is `unknown`, and the publication date, the remote flag, the job tags and the text are empty.
- **The contract filter opens every posting.** The site's list ignores it, so the Actor applies `employmentTypes` itself, on the posting page.
- **South Korea only.** A pasted address with another country is read as Korea, and the log says so.
- **Texts are in Korean.** Titles and descriptions are as published, mostly in Korean, some in English. The fields (`remote`, `employmentType`) are in English.
- **Contacts.** The Actor never reads a recruiter name, an e-mail address or a phone number, and removes contact lines from the texts on a best-effort basis: a name in a sentence with no contact word around it cannot be told from any other proper noun. A company named like a private person is delivered as `confidentialCompany: true` with no name, address or company figures. The five rows of the sample were checked by hand and by pattern, and hold none.
- **Speed.** The list is read at one call per second at most, the posting and company pages at two per second at most: about 1 minute per 50 postings with text and company figures.
- **Credit.** Wanted is a site of its own operator. The `url` field is the link to the posting on the site.
- This is an unofficial tool, not affiliated with Wanted. Check the rules that apply to your use of the data, for example the Korean Personal Information Protection Act.

## FAQ

**Do I need an account, a proxy or a browser?**
No. The Actor reads the public pages and the public list of the site, and switches to Apify Proxy by itself if a request is refused.

**Why is there no salary on the postings?**
Wanted does not collect one: the posting form has no pay field. The company's average salary is the figure it publishes.

**Where does the company average salary come from?**
From the company's page on Wanted, which cites national pension records. `companyAverageSalaryKrw` is a yearly figure in won, for the whole company, not for the role.

**Can I get postings outside Korea?**
No: the Actor reads South Korea only.

**How many postings can one run read?**
All of them: about 14,000 on 7 December 2026. A run is limited by its time (about 1 minute per 50 postings with text and company figures) and by `maxItems`.

**How do I get only new postings every day?**
Tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Can I paste a list from the site?**
Yes: every job, a job group or one job of a group, with the filters of the page (`locations`, `years`, `employee_count`, `job_sort`).

**Can I export to Excel or a database?**
Yes: JSON, CSV, Excel and XML downloads, the Apify API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [Saramin Scraper · Korea Jobs & Salaries](https://apify.com/bibian/saramin-jobs-scraper): saramin.co.kr, one of the largest job boards in South Korea, with the salary in won and its period when the posting states one.
- [Wellfound Scraper: Startup Jobs, Salary & Equity, URL Search](https://apify.com/bibian/wellfound-jobs-scraper): startup jobs on Wellfound.
- [Asia Pacific Jobs Scraper · AU, NZ & Singapore](https://apify.com/bibian/asia-pacific-jobs-scraper): SEEK (Australia, New Zealand) and MyCareersFuture (Singapore) in one run.

## Feedback

Need another board, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
