# Growth master plan

Goal: turn the portfolio into a place people find through search, AI answers and social posts, use for free, and from which some of them start a project. The existing design stays as it is.

## How the parts work together

1. Articles, prompts, tools and the AI directory answer searches.
2. Related links lead from each of them to a film, a project and a service.
3. A call to action that fits the page leads to the contact form.
4. Resources and the links page receive visitors from social posts.
5. `/stats` shows which page and which campaign each request came from.

## Phases

All fifteen phases of the brief are tracked in [IMPLEMENTATION-STATUS.md](IMPLEMENTATION-STATUS.md).

## First 90 days after publishing

| Days | Work | Look at |
| --- | --- | --- |
| 1 to 7 | Submit the sitemap index in Search Console and Bing, run `npm run indexnow`, inspect ten key pages, turn on the measurement ids you want | Indexing errors |
| 8 to 30 | Post one resource a week, each linked to its page with UTM tags. Fix pages reported as "crawled, not indexed" | Indexed pages, impressions, tool completions |
| 31 to 60 | Improve pages ranked 8 to 20 for their main query. Add prompts and articles only for queries that show impressions | Clicks, queries per page, copies |
| 61 to 90 | Expand the two best topics, refresh the directory and comparisons, pitch the tools with embed codes to relevant sites by hand | Requests per topic and campaign, links earned |

No traffic target is set here, because there is no Search Console history for these pages yet. Set one from the first 30 days of data.
