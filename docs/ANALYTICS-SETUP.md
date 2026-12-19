# Platform measurement

The first-party tracker sends events to /api/t. The client wrappers live in lib/analytics.ts and components/track/Tracker.tsx. Check the stored event in the private stats panel as well as the network response before using a metric.

| Event | What the interface measures |
| --- | --- |
| tool_view, tool_start | Opening a tool and editing or applying a preset. The tool key is used for deduplication within a page load. |
| tool_complete | A result action such as copying output. A visitor can read a generated result without triggering this event. |
| prompt_view, prompt_copy, prompt_download, prompt_share | Library activity. Some tools also use these actions, so separate by tool or page. |
| resource_view, resource_download | Resource page view and download click. Verify successful file delivery separately. |
| ai_tool_view, comparison_view, outbound_click | Directory visits and clicks through to the referenced service. |
| video_page_view, video_play, video_complete | Film page and player events. |
| newsletter_signup | Successful form response. Count confirmed, active subscribers separately from form responses. |

## Optional integrations

Set NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_CLARITY_ID only for the intended properties. Analytics.tsx waits for granted consent before loading these scripts. NEXT_PUBLIC_VERCEL_ANALYTICS and NEXT_PUBLIC_VERCEL_SPEED_INSIGHTS use the value 1 to enable their respective scripts unless statistics were declined. Rebuild after changing public variables.

Use a clean browser context for each consent state. Check network requests before a choice, after accepting and after declining. Use synthetic inputs and check that event attributes contain identifiers or counters only. Avoid passing free text, email addresses, shared result fragments or model inputs to track().
