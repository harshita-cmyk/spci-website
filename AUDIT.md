# SPCI migration audit

The checkout was an empty main branch without a first commit, build, routes, components, tests or local assets. The public [sitemap](https://uclaspci.framer.website/sitemap.xml) and rendered links agree on six pages. See audit/{slug}{width}.jpg for Playwright MCP captures at 1440, 820 and 390 CSS pixels wide, height 900. Home also has a 1200 reference. Moving logos and delayed embeds vary by capture.

## Structure and interaction inventory

- All routes share the home logo, Our Team and Join Us links, a collapsed phone menu, a footer home logo, Instagram, LinkedIn, GroupMe and mail links, and LinkedIn credits for Harshita, Kimberley, Gina, Bailey and Matthew. Exclude Framer's floating builder promotion from the independent site.
- / has the logo, name and tagline, About SPCI with group photo, Who We Are Open To, What We Do, then General Meetings (points to /), Programs (/event), Community Events (points to /), moving partner logos and Join Us with Google Forms application. Hovering the three cards did not change their text. Confirm intended self-links with SPCI.
- /event has Event, Volunteering and Shadowing links and Event Calendar. Google Calendar uses Asia/Kolkata in the published URL. The embed appeared blank in the reference capture. Keep its URL and add a direct link.
- /volunteer and /shadowing each have a program description and a Fall 2026 signup notice. No active signup controls found.
- /joinus has Instagram, GroupMe, LinkedIn, email and Linktree buttons plus Board Applications and the shared form. Confirm 2026–27 copy against 2025–26 button before publication. There are no first-party forms, tabs or validation flows.
- /our-team has Our Purpose with Inclusive Care, Community and Education/Advocacy, then Board Members. Desktop has 11 portraits, 10 LinkedIn links and no destination for Mili. Phone adds Harshita Kukreja and changes Carlie Hovey from Media/Advocacy Director to Outreach Director. The final mobile portrait alt says Joanna Ho beside Kyubin Kim. Use desktop details plus the additional published member across widths pending review.

## Design and asset recovery

Use #fff8f4 canvas, #cdd5b2 navigation/footer, #fceded cards and #e06573 accent. Header is 60px with a 1000px inner row. Desktop hero mark is 252px. Kantumruy Pro headings are 36/36 bold with -3% tracking, body 24px with 1–1.4 line height. Inria Serif is used for 18px navigation and 35px activity cards. Inter appears on buttons and credits. Inter Tight loads on Team. Self-host fonts through Fontsource.

Recovered 27 image files in public/images including the circular logo, group photograph, Best Buddies, Special Olympics UCLA and UCLA Health marks, five contact icons and portrait variants. Footer line icons and menu need independent equivalents. Review image rights and descriptions with SPCI.

## Accessibility findings and sequence

1. Build the shell and home. Source footer precedes main content in several DOMs, logo and group images have empty alternatives, credits are 10px pale pink on coral, and white on coral has insufficient normal text contrast. Use semantic order, named links, skip navigation, visible focus, darker CTA fills and larger targets.
2. Reflow home before adding secondary pages. At 390px the hero title spans 1168px, What We Do starts at x=-363, About overlaps the next heading and the footer follows a large empty area. Tablet cards clip too. Stack fluidly and provide pause and reduced motion for partner movement.
3. Build event and both program pages, then Join and Team from structured data. Compare captures, check links, run keyboard and axe tests on each route.
4. Before signoff check VoiceOver and NVDA reading order, menu state, link purpose, alternative text, 200% text size, 400% zoom, forced colors, motion and touch on real devices. Validate Google Calendar and Forms separately. External links were inventoried without sending mail, joining groups or submitting forms.

## Implementation checklist

Compare each reference with audit/local-{slug}{width}.jpg. These are point-in-time visual checks. Automated tests use structural and behavioral assertions.

- [x] Home. Desktop height 3127px versus 3102px at 1440. Mobile reflow removes clipping and excess space. Added pause/resume, static reduced-motion logos, darker pills and larger credits.
- [x] Event. Both cards navigate. Verified the Google calendar loaded and displayed its public title. Added a full-width narrow layout after axe detected an inaccessible scroll area inside the 280px-wide embed. Named outer landmarks separately from Google's.
- [x] Volunteer and Shadowing. Both descriptions and notices match. Paragraph wrapping and vertical spacing vary with width.
- [x] Join. Restored the additional phone-only Join Us paragraph and second application button below Board Applications. The original board panel overlaps both the contact buttons and this paragraph.
- [x] Team. Unified roster as described above. LinkedIn prompts are visible. Profile crops, tablet columns and row heights differ.
- [x] Build and 32 Playwright checks passed in Chrome at 1440, 820, 390 and 320. Axe ran without exclusions. Also stepped through phone keyboard focus from Skip to content through both menu links and verified Escape returns focus to Menu.
- [ ] Confirm self-links, dates, roster, calendar timezone and alt text. The original footer icons are approximated with the Join assets. No known missing content photos. Verify motion timing, navigation transitions and remaining spacing against the reference. External destinations were inspected by href, not exhaustively activated.
- [ ] Complete the manual checks in step 4. No WCAG conformance claim. Chrome viewport checks do not cover assistive technology or actual browser zoom.

## Layout repair follow-up

The latest captures in [repair](audit/repair/) use live-, before-, check- (intermediate) and after- prefixes. Compared all six pages at 1440, 820 and 390 by 900. The earlier migration notes above describe the starting point.

- Home and shell. Replaced fixed activity heights, consolidated responsive footer rules, added shared type scales and applied the requested four-person credit. No malformed JSX nesting found.
- Team. Restored 24px names, 14px supporting text, consistent portrait proportions and three fluid tablet columns. Retained the unified roster.
- Join. Aligned application copy, restored Inter headings and compact phone labels, and gave contact rows room to grow. The phone sections remain in flow instead of overlapping like the reference.
- Event. Restored stacked tablet cards and phone calendar artwork and destination alongside the existing embed. MCP showed a cropped calendar with a frame viewport twice the CSS width. The project Chrome runner showed all seven days at all three widths. See chrome1440.jpg, chrome820.jpg and chrome390.jpg in repair.
- Both program pages. Preserved notices and shared typography. Vertical whitespace varies from the fixed source layouts.
- Production build and 36 Playwright checks passed, including unfiltered axe scans of six routes at 1440, 820, 390 and 320. At 200% root font size no document overflow was measured at 320, 820 or 1440. This does not replace browser zoom or screen-reader checks.

## Final QA and content integrity

This section supersedes earlier observations about profile links and test totals. See [QA screenshots](audit/qa/) and [keyboard focus](audit/qa/focus.jpg).

### Content decisions

- **Board application requires confirmation before publication.** The shared Application in src/Home.tsx lines 3–8 and 81 and both instances in Join in src/Pages.tsx use src/content.ts lines 26–29. Framer still says 2025-26 while src/content.ts lines 63–64 and the reference Join paragraph say 2026-2027. The [actual Google Form](https://docs.google.com/forms/d/e/1FAIpQLSf1TallYKtBYZKN9TKgniDzGkDATmAohyvOhNykUECPcGq-OQ/viewform) identifies itself as General Membership. [SPCI Linktree](https://linktr.ee/spci.ucla) lists general membership and no separate board form was evident. Confirm whether to promote membership or supply an active board URL and cycle. No dates or destinations were guessed. Also confirm the Fall 2026 notices in src/content.ts lines 74 and 82.
- **Roster** in src/content.ts lines 100–187. The [published team page](https://uclaspci.framer.website/our-team) includes Harshita on mobile only and differs on Carlie’s role. Retained all 12 existing records, including Harshita and Carlie’s Media/Advocacy Director role. SPCI should confirm the current roster and role. Matched all 11 stored LinkedIn destinations by name against published desktop and mobile anchors. Mili has no published anchor. No assertion about current ownership of external accounts.
- **Home activities** in src/Home.tsx lines 66 and 71. General Meetings and Community Events both target / on the [original](https://uclaspci.framer.website/) at both widths. No separate routes identified. Await confirmed destinations. Programs still goes to /event.
- **Resolved** the card interaction in Profile in src/Pages.tsx. Only the individually named icon links out. Existing portraits, roles, academic details and the four-person footer remain. Intentional differences include the consistent roster, darker controls, pause control, reflow and calendar fallback.

### Verification

- Production build passed. A first run lost the homepage execution context during navigation. A complete rerun passed 40/40 including all original 36 tests and four profile checks. No axe violations reported across 24 route/width combinations. No exclusions added.
- Inspected six routes at 1440, 820, 390 and 320 pixels against the repair baseline and reference captures. Waited for the calendar grid before recapturing Event. No new overlaps or page overflow observed. Chrome profile zoom at 200% and 400% gave 720 and 360 CSS pixels respectively from 1440. Document widths matched on all routes. See viewport-widths.txt for zoom factor, inner width, device pixel ratio and scroll width.
- Stepped through keyboard focus on all six pages via Playwright at 820px. Reviewed heading structure and a profile accessibility snapshot. Tested all 11 accessible names, Tab stops, focus outlines, 44px square targets and new-tab attributes at each width. Icon contrast against cream is 10.0:1 and against sage on focus/hover is 10.8:1. Menu Escape and focus return, skip link, motion controls and reduced motion were exercised by tests.
- Not verified with a live screen reader, physical devices or manual browser zoom controls. Browser zoom checks measured reflow programmatically. External form submission and full keyboard behavior inside Google Calendar were not tested. No first-party tabs or forms. This is not a WCAG conformance certification.
