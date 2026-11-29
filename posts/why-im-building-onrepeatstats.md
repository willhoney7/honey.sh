---

title: "Why I'm building OnRepeatStats.com"
date: '2026-11-29'
project: onrepeatstats
description: "I switched to Apple Music and didn't want to lose 15 years of Spotify listening stats, so I built OnRepeat Stats: a private, Apple Music-first home for your whole listening history."
image: /images/posts/onrepeatstats/social.jpg
imageAlt: "OnRepeat Stats share cards: top albums, a monthly recap, and an artist's all-time stats"
tags:
  - dev
  - project

---

<figure class="post-figure">
  <video class="post-video" src="/images/posts/onrepeatstats/live-overview.mp4" width="724" height="248" autoplay muted loop playsinline></video>
  <figcaption>Live from Apple Music: each new play drops in and the totals update.</figcaption>
</figure>

A few years ago, I switched from Spotify to Apple Music. I haven't loved Spotify's direction (please stop shoving podcasts and audiobooks down my throat) but more than anything, I wanted Apple Music's expanded live catalog. They have a ton of excellent sets, like [Fred again.. & Thomas Bangalter's Alexandra Palace show](https://music.apple.com/us/album/alexandra-palace-london-feb-27-2026-dj-mix/1890298647) and [Porter Robinson's Secret Sky 2021](https://music.apple.com/us/album/secret-sky-2021-live/1564185584).

I was sad to leave behind my YEARS of listening stats (I downloaded Spotify in 2011). So, I wanted to build a world-class Apple Music-focused listening history platform that lets you bring in your history from various sources and combines it all.

# OnRepeat Stats

And so, [OnRepeat Stats](https://onrepeatstats.com) was born.

OnRepeat Stats supports importing your Last.fm, Apple Music, and Spotify extended listening histories. If you [email me](mailto:support@onrepeatstats.com) with a different file format, I'll build an importer for it.

To keep your stats up-to-date, you can connect Apple Music directly and each song you play will show up in your account as you play it. I can also support Spotify in a slightly roundabout way ([email me](mailto:support@onrepeatstats.com)).

# See it in action

<div class="carousel not-prose">
  <video src="/images/posts/onrepeatstats/00-app-preview.mp4" poster="/images/posts/onrepeatstats/00-app-preview-poster.webp" width="600" height="1300" aria-label="OnRepeat Stats app preview" autoplay muted loop playsinline controls></video>
  <img src="/images/posts/onrepeatstats/01-recap.webp" alt="OnRepeat Stats: Recap" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/02-charts.webp" alt="OnRepeat Stats: Charts" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/03-ready-to-share.webp" alt="OnRepeat Stats: Ready to share" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/04-memory-lane.webp" alt="OnRepeat Stats: Memory Lane" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/05-imports.webp" alt="OnRepeat Stats: Imports" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/06-all-time-race.webp" alt="OnRepeat Stats: All-time race" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/07-artist-story.webp" alt="OnRepeat Stats: Artist story" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/08-today.webp" alt="OnRepeat Stats: Today" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/09-clean-up.webp" alt="OnRepeat Stats: Clean up" width="800" height="1739" loading="lazy">
  <img src="/images/posts/onrepeatstats/10-widgets.webp" alt="OnRepeat Stats: Widgets" width="800" height="1739" loading="lazy">
</div>

# Why OnRepeat Stats and not something else

There are some great platforms out there, but none fit what _I_ want. 

## Privacy-first where I own the data

The [app's privacy policy](https://onrepeatstats.com/privacy) is uncompromising. **You own your data and it is private by default**. You can download all your data at any point.

If (and only if) you want, you can publish your profile. [Here's mine!](https://onrepeatstats.com/u/will)

I am not in the business of aggregating stats or building social networks. 

## Accurately bring in multiple sources

Last.fm is the OG platform for listening stats, but did you know that you can't accurately import data older than two weeks? So, if you haven't been using it already, you have to start from zero. OnRepeat keeps the original timestamps from your Last.fm, Spotify, and Apple Music exports and removes duplicates where they overlap.

## An app I want to use

I wanted to use an app that felt great to use. After building products for 15+ years, I've gotten particular.

## Cleaning up my stats

I've literally become a better father from this. No longer do I have to debate playing Frozen on my account. It plays upon request, and I've just hidden it from my stats in the app.

## API + MCP

I really wanted API and MCP support to dig through my data however I want (and maybe support some cool future stuff 👀).

# Behind the scenes

OnRepeat Stats is a native iOS application built in Swift. Your entire history is saved on your device so that you can review your stats quickly and have complete control over your data.  

It uses Cloudflare Workers and each person's history is stored in a Durable Object on the server. This means your data never mixes with anyone else. You essentially have your own database. The server copy ensures your data is always backed up and provides a spot for your live updates.

The website is built with [Remix 3](https://remix.run).

Claude was instrumental in building everything. I've never had the bandwidth to fully support a side project while also working a full-time job. Building this app took all of my product and engineering skills, while Claude handled most of the actual code-writing. 

# Check it out

OnRepeat Stats is on the App Store now and you can [find it here](https://onrepeatstats.com/app). It requires a $9.99/year subscription to unlock all the features. You can download the app and check it out with some demo data before subscribing. Feel free to [email me](mailto:support@onrepeatstats.com) if you have any suggestions.
