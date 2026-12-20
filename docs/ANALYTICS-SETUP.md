# Platform measurement

The first-party tracker sends events to /api/t. The client wrappers live in lib/analytics.ts and components/track/Tracker.tsx. Check the stored event in the private stats panel as well as the network response before using a metric.

| Event | What the interface measures |
| --- | --- |
| tool_view, tool_start | Opening a tool and editing or applying a preset. The tool key is used for deduplication within a page load. |
| tool_complete | A result action such as copying output. A visitor can read a generated result without triggering this event. |
| template_view, template_download, template_prompt_copy, template_fullscreen, template_share | Website templates. `template` names which one; `customised` says whether the name or colour was changed. The typed name is never sent. |
| prompt_view, prompt_copy, prompt_download, prompt_share | Library activity. Some tools also use these actions, so separate by tool or page. |
| resource_view, resource_download, resource_copy | Resource page view, download click (`where: library` from a hub card) and copy of the file shown on the page. Verify successful file delivery separately. |
| ai_tool_view, comparison_view, outbound_click | Directory visits and clicks through to the referenced service. |
| video_page_view, video_play, video_complete | Film page and player events. |
| newsletter_signup | Successful form response. Count confirmed, active subscribers separately from form responses. |

## Optional integrations

Set NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_CLARITY_ID only for the intended properties. Analytics.tsx waits for granted consent before loading these scripts. NEXT_PUBLIC_VERCEL_ANALYTICS and NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS use the value 1 to enable their respective scripts unless statistics were declined. Rebuild after changing public variables.

Use a clean browser context for each consent state. Check network requests before a choice, after accepting and after declining. Use synthetic inputs and check that event attributes contain identifiers or counters only. Avoid passing free text, email addresses, shared result fragments or model inputs to track().

## Names sent to GA4

`/stats` keeps its older names. `Tracker.tsx` sends the same action to GA4 under the name in the second column, without link targets, so an address or number never leaves the site.

| In /stats | In GA4 |
| --- | --- |
| case_open | project_view |
| service_open | service_view |
| cta_contact | contact_click |
| whatsapp | whatsapp_click |
| email | email_click |
| lang_switch | language_change |
| return_visit | return_visit |
| form_start, quick_open, audit_start, builder_start, checklist_start | form_start |
| form_sent, quick_sent, audit_sent, builder_sent, checklist_sent | generate_lead |
| article_read, internal_search and the platform events above | same name |

GA4 counts page_view itself. Keep "page changes based on browser history events" on in its enhanced measurement settings. Mark generate_lead as a key event.

## Campaign links

The first visit stores utm_source, utm_medium, utm_campaign, utm_content and utm_term as one label. Use them only on links outside the site, for example:

`https://www.ataberksoylu.com/tr/kaynaklar?utm_source=instagram&utm_medium=social&utm_campaign=shot-list`

## Connecting the services

1. Search Console: the verification file is already in `public/`. Submit `https://www.ataberksoylu.com/sitemap.xml`.
2. Bing Webmaster Tools: import the property from Search Console, or set NEXT_PUBLIC_BING_VERIFICATION.
3. GA4 and Clarity: create the property, put its id in Vercel, redeploy, accept cookies and check the network tab.
4. Vercel Analytics and Speed Insights: enable them in the project, then set their variables to 1.
