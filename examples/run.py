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
