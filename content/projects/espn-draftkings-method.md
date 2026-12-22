---
title: "DraftKings on ESPN: how I counted"
date: 2026-12-21
draft: false
summary:
  "The method and the data behind “DraftKings on ESPN, minute by minute.”"
layout: interactive
assets: /projects/espn-draftkings
image: projects/espn-draftkings/media/mcafeecut.jpg
kicker: "ESPN, minute by minute · Method"
headline: "How I counted"
dek:
  "How every gambling moment in two weeks of ESPN was found, checked and
  counted, with the full data to download."
coverage: "Two weeks of ESPN, Nov. 23 to Dec. 6"
---

<!--
Companion page to content/projects/espn-draftkings.md. Same chart shortcodes.
The ticker switch:
  [[with the ticker|without the ticker]] shows the first text normally and the
  second when the reader turns "Count the ticker" off. A whole paragraph that
  should only show one way: end it with {.w} (with ticker) or {.n} (without).
-->

This page is the companion to
[DraftKings on ESPN, minute by minute](/projects/espn-draftkings/). It explains
how I found, checked and counted every gambling moment in two weeks of ESPN and
links to the full data.

## What I tracked

Most of what ESPN airs these days is talk shows about sports rather than games
themselves. My pipeline processed 247 hours worth of programming:

- 93 hours of the daily studio show lineup led by _SportsCenter_, _Get Up_,
  _First Take_ and _The Pat McAfee Show_
- ~53 hours of sport specific pre and postgame shows such as _NFL Live_ and
  _College GameDay_
- 101 hours were games, mostly college basketball and college football. NFL and
  NBA games made up less than 14 hours.

{{< chart id="recorded" title="Two weeks of ESPN, as processed" sub="Every program from 8 a.m. to 2 a.m. Eastern, Nov. 23 to Dec. 6. Hover over a block to see the show." >}}
The thin gaps near 2 p.m. and 8 p.m. are short holes in my data between
programming blocks, about seven minutes each time. With the last 40 minutes of
Dec. 6, about four and a half hours of the window went unprocessed.
{{< /chart >}}

## What counts

I counted sportsbooks, casinos, daily fantasy and pick'em apps, lotteries, and
prediction markets as "gambling". Point spreads, over unders and moneylines
count as generic gambling moments, even if they don't have a specific company
attached. Wide shots of the Las Vegas skyline weren't counted, even when a
casino is visible.

A moment counts for DraftKings only when a viewer could tell it was DraftKings.
This boiled down to having the DraftKings name or logo visible on screen or
spoken aloud. That includes graphics credited “Odds by DraftKings,” ticker lines
carrying a DraftKings credit, the DraftKings cap and panel on the McAfee set,
spoken mentions and DraftKings commercials. Betting lines that name no company
are not counted for DraftKings or any other company. For whatever reason I could
not get the models to consistently recognize the black helmet with the
DraftKings crown on the McAfee set, so that was not counted either. This leaves
the McAfee figure a bit lower than it should be.

The win probability the BottomLine prints beside each line (“76% BPI chance to
win”) is ESPN's own forecast and is _not_ counted as gambling. Where it appears
alongside a spread and an over under, the moment counted is the betting line.

{{< chart id="gallery" title="What a gambling moment looks like" sub="Clips from the processing pipeline. Each tile rotates through several examples." >}}{{< /chart >}}

## Finding the moments

I tracked ESPN's main channel from 8 a.m. to 2 a.m. Eastern each day, Nov. 23
through Dec. 6, 2026. The day was split into programs when the program title
changed: 202 programs from 71 shows, 247.6 hours. Each program was analyzed from
its video, its audio and a transcript.

Several independent detectors each propose moments of one kind:

| Detector                    | What it does                                                                                                                                                                                                                                   | Tools                                               |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Speech                      | Transcribes the audio, finds windows with betting words, and asks a language model whether each one names a gambling company or reads a betting segment. Kept only at confidence 0.6 or higher, and only if the company is named in the quote. | Whisper large-v3-turbo, Gemma 4 (26B)               |
| Screen text and the ticker  | Reads the text on screen every second (during commercial breaks, only the ticker strip). Keeps text with a gambling company's name or a betting line. ESPN's BPI and FPI win probabilities are excluded.                                       | Apple's Vision text recognition (OCR)               |
| Signs, logos and set pieces | Looks at a frame every 20 seconds, and at each camera shot near a hit, for gambling signs and logos. Each sighting is confirmed by a second call that has to transcribe the wordmark.                                                          | Gemma 4 (26B and 31B)                               |
| Sign duration ("sign fill") | Once a sign is confirmed, checks a frame every 2 seconds for 40 seconds either side to measure how long it stayed on screen.                                                                                                                   | Gemini classifier, yes at probability 0.7 or higher |
| Commercials                 | Separates breaks from programming, then names the advertiser in every spot. A spot counts as gambling only if two separate models agree, or if it names a licensed operator or a problem gambling helpline.                                    | Gemma 4, a Gemini classifier, Gemini 3.8 Flash      |
| Betting segments            | Finds sponsored betting segments from their structure: a dense run of betting talk alongside a sponsored graphic.                                                                                                                              | Rules                                               |

### From detections to moments

A "moment" is defined as one continuous stretch of a sign or logo on screen, one
graphic, one ticker pass that includes odds for games, one spoken mention, or
one commercial. A camera cutting away from a sign and back to it counts as two
moments. Rows of the same sign that touch or overlap are merged into one. Two
detectors often see the same thing. The screen text detector reads a betting
graphic, and the sign detector can spot the DraftKings logo on the same graphic.
When that happens, the appearance is counted once. Gambling minutes are the
clock time with at least one gambling moment on screen or in the audio, with
overlapping moments counted just once.

For the "1 in 3" and "2 in 3" figures, I cut every program into consecutive
stretches of 10 minutes from its first minute, dropping the last partial
stretch, and counted the stretches with at least one moment that started inside
them. That was 34% for DraftKings and 66% for any gambling. The moments come in
bursts. The typical gap between one DraftKings moment and the next is just under
two minutes, so the average rate (one every 12.8 minutes) overstates how evenly
they are spread.

## Checking them

Before the final check below, here is who or what settled each of the 13,602
moments the table then counted:

| How a moment was settled                                                                                                                                       | Moments |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------: |
| I watched it and ruled on it myself                                                                                                                            |     150 |
| It inherited one of my rulings. It was either the same sign I already ruled on, a moment overlapping one I'd ruled on, or a rule I gave for a group of moments |     352 |
| Unnamed ticker lines held out for me, released in bulk after the ones I'd checked held up (98 of 101 confirmed)                                                |     556 |
| Claude agents reviewed it in a separate batch review on Dec. 14                                                                                                |     495 |
| An AI reviewer (Claude Opus 5.5, shown up to four frames and the detection) confirmed it with high confidence                                                  |   1,359 |
| A fixed rule: an unnamed betting line read from the ticker, or an "Odds by DraftKings" ticker credit                                                           |   5,313 |
| Not reviewed                                                                                                                                                   |   5,377 |

The AI reviewer could only confirm. Rejections and less confident calls were
sent back to the review queue. In a calibration, the confirmations it made with
high confidence agreed with my own ruling 99.2% of the time (84 cases).

The 5,377 moments that were never reviewed are 3,595 ticker lines, 1,409
stretches of a sign that had already been confirmed, 154 appearances of props on
the McAfee desk and 219 others. Their checks are the final look below and the
audit.

Of the 10,841 commercials, I reviewed 261 (253 confirmed, 8 corrected). The rest
were labeled by the models alone.

### Final check

After the export, I looked at every counted moment once, in a review page built
for speed. Signs, graphics, props and commercials showed the frame the detector
fired on, with the company's name boxed where the screen text could be read.
Spoken mentions showed the words around the name. Ticker lines showed each
distinct betting line once (9,686 lines, 1,617 distinct). I flagged 75 that
looked wrong.

At the same time, the AI reviewer (Claude Opus 5.5) was sent the 1,781 moments
outside the ticker that no one had reviewed, plus a random 400 of the unreviewed
ticker lines. It confirmed all 400 ticker lines. It suggested removing 107
moments and naming DraftKings on 26 that named no company. A second model, Qwen,
gave its own answer on the removals. I watched each of those 133 suggestions
with both models' reasons beside it. I removed 71, kept 36 and accepted all 26
DraftKings names. Opus also corrected the company on 185 more moments, most of
them MGM signs it read as the wrong MGM brand, and a Sixers arena board that
reads Betway, not bet365. Those name fixes were applied in bulk.

I ruled on seven of my own flags. The other 68 went to both models, and 23 of
them were moments I had already ruled on. Of the remaining 45, a moment was
removed if either model agreed it was wrong (14), renamed if Opus named a
different company (24), and kept only if both confirmed it (7).

In all, the final check removed 87 moments, merged 23 that were one sign split
in two, corrected the company on 236 and shortened one commercial that had run
on into the next ad. The count fell from 13,602 to 13,492 moments, and
DraftKings rose from 1,403 to 1,413, because the DraftKings names it added
outnumbered the DraftKings moments it removed. A quick look like this catches
moments that were obviously wrong. It wouldn't have caught subtle errors or
misses.

### Removing double counts

The final check looked at moments one at a time, so it couldn't catch the same
appearance counted twice. Before publishing, I had Claude agents compare every
moment with the others around it and check the matches against the video. They
found 385 extra rows. Most were one betting graphic logged by two detectors, or
one graphic logged in several pieces while it stayed on screen.

I then had them look at the video between moments from the same company that were
close together, to see whether the logo had left the screen or the detector had
lost track of it. That turned up another 81 repeats. In all, 466 rows were
merged, about 3.5% of the table. DraftKings was hit hardest and lost 255, or 18%
of its count. Four shots of the Las Vegas skyline that had slipped through were
removed too.

That brought the final count to 13,022 moments, and 1,158 for
DraftKings. The first search also merged 166 rows in the list of commercials where one
spot had been split into pieces. The share of airtime with gambling on screen or
in the audio didn't change.

One judgment call remains. When the ticker shows a betting line and then an
“Odds powered by DraftKings” credit on the same card, I count the line and the
credit as two moments. That happens about 375 times.

## How accurate it is

To estimate error, I drew random segments of two minutes from each week, watched
each one, and marked every gambling moment the table got wrong or missed. I
could see the table while I watched, so this audit is better at catching false
moments than missed ones.

| Week              | Segments | Precision | Recall | Moments vs. my count | Minutes vs. my count |
| ----------------- | -------: | --------: | -----: | -------------------: | -------------------: |
| Nov. 23 to 29     |       60 |      100% |  98.6% |                −1.4% |                −2.9% |
| Nov. 30 to Dec. 6 |       90 |     99.5% |  96.4% |                −3.1% |                −1.4% |

In the second week the dataset had one false moment (a DraftKings segment on
_NBA Today_) and missed seven, five of them signs. The 95% intervals for the
moment counts are −5.3% to 0% and −7.7% to +0.4%. The audits scored the table as
it stood on Dec. 9 to 13, before the double counts above were merged. They
didn't catch those, so the moment counts in this table are a little too
favorable.

Two other caveats. The vision models don't always give the same answer twice. Of
69 programs I ran again from scratch, 23 produced an identical table. I also
never measured recall blind, without the table in view.

## Limits

Two weeks is a short window, and it included Thanksgiving and the Players Era
tournament in Las Vegas, which raised the share of signage. NFL games, NBA games
and the NBA and college basketball studio shows each had fewer than eight hours
of airtime. The method is built to undercount. Signs are the most common miss,
and spoken references that don't use a gambling company's name or betting
vocabulary are not found at all.

18 of the 200 gambling commercials, all for Underdog, were placed by the
streaming service I subscribe to, not by ESPN. They had buttons like “Skip” or
“Send to phone” on screen. I counted them because they ran during ESPN's
programming.

## The data

The numbers in the article and on this page come from a SQLite export of the
final table, built Dec. 15, with the final check above applied on Dec. 16 and
the double counts merged on Dec. 21. The three tables are here as CSV files:

- [moments.csv](/projects/espn-draftkings/data/moments.csv) (9 MB): all 13,022
  counted gambling moments. One row per moment, with the show, Eastern start
  time, length, kind (`ticker`, `sign`, `graphic`, `talk` or `commercial`), the
  company it named if any, whether it aired in a commercial break, who or what
  settled it after the final check, the detector that found it and the text it
  was found in, such as the screen text, the transcript around a spoken mention
  or the commercial's words.
- [programs.csv](/projects/espn-draftkings/data/programs.csv): the 202 programs,
  with show, type, sport, start time and length. `program_id` links the files.
- [commercials.csv](/projects/espn-draftkings/data/commercials.csv) (3 MB): all
  10,841 commercials, gambling or not, with the advertiser, category, whether it
  was gambling or an ESPN promo, and a short description.

DraftKings moments are the rows of moments.csv whose `company` is DraftKings
(1,158). Drop the rows whose kind is `ticker` to get the counts without the
ticker. Times are Eastern. `start_sec` and `end_sec` are seconds from the start
of each program.
