---
title: "DraftKings on ESPN, minute by minute"
date: 2026-12-21
draft: false
summary:
  "I logged two weeks of ESPN moment by moment. Most of the DraftKings I found
  was in the shows themselves."
layout: interactive
assets: /projects/espn-draftkings
image: projects/espn-draftkings/media/mcafeecut.jpg
kicker: "ESPN, minute by minute"
headline: "Is ESPN just a DraftKings infomercial now?"
dek:
  "One year after ESPN made DraftKings its official sportsbook, I logged 247
  hours of programming on the network. DraftKings turned up in 51 of 71 shows,
  roughly once every 13 minutes. The majority of appearances are not traditional
  commercial spots."
coverage: "Two weeks of ESPN, Nov. 23 to Dec. 6"
---

<!--
HOW TO EDIT THIS PAGE

Write ordinary Markdown. *italics*, **bold**, [links](https://...), ## headings.
Preview: `hugo server -D`, then http://localhost:1313/projects/espn-draftkings/

The double-curly-brace lines (chart, stats, stat, quote, codes) are charts,
clips and number rows. Move them freely; the text inside them (titles, captions,
numbers) is safe to edit. Don't change id="...".

The method and the full data live on the companion page,
content/projects/espn-draftkings-method.md.

{.lede} after the first paragraph gives it the big first letter.
-->

{{< chart id="daycut" >}}{{< /chart >}}

On ESPN's studio shows, DraftKings is rarely off screen for long. _The Pat
McAfee Show_ is filmed in “the DraftKings Thunderdome.” Betting boards on
_Monday Night Countdown_ proudly carry its name. They even have _Get Up_ host
Mike Greenberg, among others, reading DraftKings ads using show themed promo
codes. Studio shows throughout the day bring on a series of “betting experts” to
tell you which props to take. {.lede}

In November 2025,
[ESPN named DraftKings](https://www.espn.com/espn/story/_/id/46868973/espn-names-draftkings-official-sportsbook-odds-provider)
its “Official Sportsbook and Odds Provider,” replacing
[ESPN Bet](https://en.wikipedia.org/wiki/ESPN_Bet), the sportsbook Penn
Entertainment ran under ESPN's name.
[Disney said](https://thewaltdisneycompany.com/news/espn-draftkings/) DraftKings
products would be “exclusively integrated across ESPN's ecosystem.” And boy were
they!

To see what that looks like a year later, I tracked ESPN from 8 a.m. to 2 a.m.
Eastern for two weeks and used AI to help log every time gambling showed up on
screen or in the audio. A moment counts for DraftKings only when its name or
logo is there for a viewer to see or hear.
[How I counted, and the full data, are here](/projects/espn-draftkings-method/).

Top line stats
---

{{< stats id="dkstats" label="DraftKings" class="first" >}}
{{< stat value="1,158" red="true" >}}DraftKings moments in 247 hours of
ESPN{{< /stat >}} {{< stat value="1 in 3" >}}chance that a random 10 minute
segment of ESPN included a DraftKings moment{{< /stat >}}
{{< stat value="51 of 71" >}}shows had DraftKings at least once{{< /stat >}}
{{< stat value="1 in 14" >}}DraftKings moments was a commercial. The rest were
in the shows, the games or the ticker.{{< /stat >}} {{< /stats >}}

{{< stats id="allstats" label="All gambling, ticker included" >}}
{{< stat value="13,022" red="true" >}}gambling moments from any company,
counting each betting line on ESPN's ticker{{< /stat >}}
{{< stat value="2 in 3" >}}chance that a random 10 minute segment included a
gambling moment{{< /stat >}} {{< stat value="1 in 8" >}}minutes of airtime had
gambling on screen or in the audio{{< /stat >}} {{< stat value="9,639" >}}of the
moments were betting lines on the ticker{{< /stat >}} {{< /stats >}}

**AI Disclaimer** My pipeline made use of LLMs to detect gambling content and
categorize it. I checked large samples of the data by hand to verify
correctness, though errors almost definitely still exist.

**Acknowledgments** This piece builds on two earlier efforts to count gambling
on TV. _The Washington Post_
[used AI to analyze 50 televised games](https://www.washingtonpost.com/investigations/interactive/2026/05/19/post-ai-analysis-sports-tv-detected-an-excess-gambling-ads/)
back in May. This is a companion to that work that looks at the studio shows
around the games and the games themselves. The reporters who worked on that
piece (Jeremy B. Merrill, Jonathan O'Connell and Luke Connors) did a wonderful
job. You'll notice the presentation of my data borrows heavily from their work.
The University of Bristol's
[four years of counting gambling messages in Premier League coverage](https://www.bristol.ac.uk/media-library/sites/business-school/documents/EPL%20Premier%20League%20Report%202026_FINAL.pdf)
and its
[AI analysis of every match of the 2026 World Cup](https://www.bristol.ac.uk/media-library/sites/business-school/documents/World_Cup_Report_FINAL.pdf)
inspired many of my methods.

# Where are DraftKings and ESPN intertwined?

## It's on the set

On _The Pat McAfee Show_, the sportsbook is built into the set. The studio is
the DraftKings Thunderdome, a DraftKings branded baseball hat and panel sit on
the desk, and the show
[is an official DraftKings partner](https://x.com/PatMcAfeeShow/status/2061478591674667439)
separate from ESPN's deal. I counted 294 DraftKings moments in 13 hours of Pat
McAfee's show, and that's without counting the DraftKings crown in the show's
own logo.

{{< chart id="mcafeecut" >}}{{< /chart >}}

## It's on the graphics

On _Monday Night Countdown_, I counted 34 DraftKings moments an hour. The most
common was the DraftKings logo on the front of the anchors' desk. The pregame
show introduced one feature this way:

{{< chart id="tdclip" >}}{{< /chart >}}

## It's in the scripts

ESPN often airs a DraftKings offer with a promo code named after the show.
Sometimes the announcers read it during the game. More often it plays as a short
spot on the show's own set. In two weeks I heard a promo code named aloud 32
times, on seven shows and during four games.

{{< chart id="promocut" >}}{{< /chart >}}

{{< codes >}}Promo codes read on air, with how many times each turned up in
transcripts{{< /codes >}}

## It's part of the content itself

ESPN has its own betting analysts that shows bring on to make picks, usually in
a segment DraftKings sponsors. I counted 25 DraftKings betting segments in the
two weeks, about an hour of airtime. The hosts pick too: on Nov. 29, Greeny took
the Titans and 13 and a half points.

{{< chart id="picks" title="Picks, presented by DraftKings" sub="Turn the sound on to hear each one." >}}{{< /chart >}}

## And, yes, it's in the commercial breaks

DraftKings bought more gambling commercials than anyone else, 84 of the 200 I
found. That count includes about 20 of the short promo code reads above. Still,
commercials are only 84 of the 1,158 DraftKings moments. A viewer who skipped
every ad break would still have seen about 86% of the DraftKings moments.

{{< chart id="adwall" >}}{{< /chart >}}

## _The Pat McAfee Show_ and _Monday Night Countdown_ visualized

{{< chart id="runs" title="Every broadcast of both shows" sub="Each row is one broadcast, from the first minute on air. Every mark is one gambling moment. The number shows DraftKings moments out of all gambling moments." >}}
Hatched stretches are short gaps in my data between programming
blocks.{{< /chart >}}

The bigger picture {.kick .break}

## It's not just DraftKings

DraftKings is one company. Count every sportsbook, casino, lottery, pick'em app
and prediction market, plus the betting lines that name no specific company, and
ESPN carried 13,022 gambling moments in the same two weeks. That's 53 an hour,
and gambling was on screen or in the audio one out of every eight minutes.

{{< chart id="otherwall" >}}{{< /chart >}}

Some of it is in the games, like the sportsbook logos painted on courts and hung
around fields. During Thanksgiving week, ESPN aired the Players Era college
basketball tournament in Las Vegas, where BetMGM and MGM Resorts signs ringed
the court. Gambling was on screen for 38% of the airtime in those broadcasts.

{{< chart id="logocut" >}}{{< /chart >}}

Most of the rest is ESPN's ticker, which lists the point spread and the over
under beside every upcoming game, the same way it lists the start time. I
counted 9,639 of those lines in two weeks, over 70% of all the gambling moments.
A point spread isn't an ad, but it does show how much betting has become part of
the way a game is described.

{{< chart id="crawl" >}} Lines as they ran in ESPN's ticker. {{< /chart >}}

# Soapbox

## The sports gambling creep is deeper than ESPN

Most of the biggest names in sports media have a sportsbook partner.
[ESPN](https://thewaltdisneycompany.com/news/espn-draftkings/) and
[NBC Sports](https://www.nbcuniversal.com/article/nbcuniversal-and-draftkings-enter-multi-year-collaboration-across-expansive-sports-portfolio)
both have DraftKings deals. Amazon made FanDuel the
[official odds provider](https://www.fanduel.com/about/news/fanduel-and-amazon-announce-exclusive-odds-provider-partnership-for-nba-and-wnba-on-prime-video)
for its NBA and WNBA games on Prime Video.
[CBS Sports](https://www.cbssports.com/general/news/about-sports-betting-trading/)
says it partners with sportsbooks, prediction markets and daily fantasy
operators, and names DraftKings, FanDuel, Kalshi and Polymarket among them.
FanDuel
[partners with The Ringer](https://www.fanduel.com/about/news/spotify-s-the-ringer-and-fanduel-partner-on-sports-video-content-for-fanduel-tv)
and appears in countless podcasts over there,
[including "Ringer Wise Guys", formerly titled "The Ringer Gambling Show"](https://x.com/BillSimmons/status/2086831783828681208/).

Hell, even the leagues are getting in on the action. The NFL
[has deals with DraftKings, FanDuel, and Fanatics Betting](https://www.nfl.com/news/nfl-draftkings-fanduel-fanatics-sports-betting-partners).
The NBA names DraftKings and FanDuel as "Domestic Official Gaming Partners" and
lists many more authorized operators on
[its official NBABet page](https://www.nba.com/nbabet/official-nba-gaming-partners-and-operators).
That's on top of its
[Preferred Prediction Market Exchanges, Kalshi and Polymarket](https://www.nba.com/news/nba-establishes-integrity-framework-and-commercial-partnerships-for-prediction-markets).
NBA superstars have signed on too: LeBron James
[is a paid Polymarket endorser](https://www.cbssports.com/nba/news/lebron-james-polymarket-deal-nba-endorsements/),
and Giannis Antetokounmpo
[became a Kalshi shareholder](https://www.foxsports.com/articles/nba/giannis-antetokounmpo-joins-kalshi-as-a-shareholder-marking-a-new-venture-for-the-nba-star).
MLB and the NHL are in on it as well. MLB has sportsbook deals with
[FanDuel](https://www.mlb.com/press-release/press-release-mlb-names-fanduel-a-new-official-sports-betting-partner-in-north-a)
and
[BetMGM](https://sports.betmgm.com/en/blog/mgm-resorts-international-and-betmgm-renew-partnerships-with-major-league-baseball/)
and named
[Polymarket its exclusive prediction market partner](https://www.mlb.com/press-release/press-release-mlb-names-polymarket-exclusive-prediction-market-exchange-partner-and-signs-agreement-with-cftc-to-establish-integrity-framework).
The NHL partners with
[FanDuel and BetMGM](https://www.nhl.com/news/nhl-announces-north-american-partnership-with-fanduel-betmgm-332708246)
and
[both Kalshi and Polymarket](https://www.nhl.com/news/nhl-announces-landmark-multiyear-partnerships-with-kalshi-polymarket).

## My opinion

While I tried to make this report as objective as possible, my personal opinion
is that the current state of legalized sports gambling in the US is bad for us.
Having little casinos in our pockets and ads for them on our TVs all day is a
very effective way of turning sports fans, particularly young ones, into problem
gamblers. My main fear is that when today's 15 to 25 year olds hit 35, a big
chunk of the cash that should be a down payment on a house or a rainy day fund
will have gone to shareholders of DraftKings or Polymarket.

# More info on my methods

[The full method and data are on a separate page](/projects/espn-draftkings-method/).

I tracked ESPN's main channel from 8 a.m. to 2 a.m. Eastern, Nov. 23 to Dec. 6:
202 programs, 247 hours. Speech transcription, screen reading and vision models
flagged every gambling reference, and AI reviewers and I checked them. In random
spot checks, at least 99.5 percent of the moments I counted were real, and I
missed fewer than 4 percent.

## Limitations

My DraftKings count is narrow on purpose. Most betting lines on ESPN's ticker
name no company. Though they're provided by DraftKings as the official odds
partner, I did not count them for DraftKings.

I also looked at only these two weeks, a year into the deal. I can show how
DraftKings appears on ESPN now. I can't show how much of that the deal added.
