---
title: "I Swapped the Cat in My Menu Bar for a Horse"
date: "2027-01-02"
published_date: "2027-01-02"
language: "en"
original_language: "ko"
category: "development-log"
draft: false
curated: true
article_schema: false
tags: ["red-horse-rodeo", "macos", "menu-bar", "cpu-monitor"]
description: "I wanted to keep my music setup on macOS Sequoia. Here’s how I ended up with a bucking horse in the menu bar and a dashboard for CPU, memory and network activity."
seo_title: "I Swapped the Cat in My Menu Bar for a Horse | Jovaris Audio"
seo_description: "I wanted to keep my music setup on macOS Sequoia. Here’s how I ended up with a bucking horse in the menu bar and a dashboard for CPU, memory and network activity."
translation_of: "red-horse-rodeo"
translation_reviewed: true
---

Jovaris Audio Devlog 03 · Red Horse Rodeo

I used to have a cat running across my Mac’s menu bar. It was an app called RunCat. The busier the CPU got, the faster the cat ran.

A notification kept popping up. I got the impression it wanted me to upgrade to macOS Tahoe.

I can’t tell you exactly what it said. I didn’t read it properly.

I’d just got everything working

I use Logic and Pro Tools, an audio interface and quite a few plug-ins. An OS update can go perfectly well, but if one plug-in won’t load when I open yesterday’s session, that’s the first thing I have to deal with.

More recently, I saw a post from someone who said they couldn’t use their Acustica Audio plug-ins because of Tahoe. I don’t know what went wrong on their Mac.

I’d already made one app, What’s Going On?, in the course of reinstalling all those sample libraries and plug-ins. Now that everything was working, upgrading the OS to keep a cat running seemed a bit much.

I stopped using RunCat.

How long could it take?

Activity Monitor already shows CPU usage. If I could get that number from macOS, I figured I could make something run faster when the number went up and slower when it went down.

So what should I have running up there?

I’d already used an ox for What’s Going On?. A horse seemed like the obvious next choice.

I like horses, too.

Enter the cowboy

ChatGPT was the one who told me there were rodeo events where you ride a bucking horse. That’s how a cowboy ended up on mine.

In the early drawings, the horse lifts its front legs and kicks up its hind legs. The rider gets bounced around quite a bit.

One of the design boards says Rodeo Meter. It shows the horse and rider at menu bar size, alongside a sketch of a panel with the CPU percentage.

I settled on Red Horse Rodeo. By October 6, 2026, I had version 1.0.1 changing the speed of the animation with the CPU load.

That was the part I thought would be quick.

How busy, exactly?

When I was making What’s Going On?, I was more interested in whether Finder had finished copying my files than in how much CPU I was using.

Then I made a CPU monitor.

You can get a rough idea by watching the horse. You can watch it all day and still have no idea what the percentage is. In 1.0.2, I added a small panel that opens when you click the horse, along with a more detailed dashboard.

I added memory usage, memory pressure and network transfer speeds. At one point I was using over 70% of my memory and the display still read NEUTRAL. That got me looking into the difference between how much memory was in use and how hard the Mac was working to meet demand.

The dashboard keeps about half an hour of CPU, memory and network history while the app is running. Quit the app and the history is gone.

I wanted to see it all without scrolling. I didn’t particularly want a bigger window, either.

Fifteen seconds

By the 1.0.4 closed test, the small panel would close itself after 15 seconds unless I turned on Keep Open. I’d also worked on fitting the graphs to the dashboard.

Then I opened the About window for 1.0.4. It said 1.0.1.

I’d typed the version number right into the window. I changed it to read the version from the app.

Could you get rid of the white bits?

There was a little bit of white outside each rounded corner of the black app icon. It was part of the original image. I kept the horse, the rider and the black background, made the corners transparent and updated the DMG and ZIP.

My next request was to install the one with the new icon on my own Mac, too.

I released 1.1.0 on November 15, 2026, and put out 1.1.1 the same day. I installed and checked the later 1.1.2 build on my Mac. It was ad hoc signed and wasn’t notarized by Apple.

My Mac was still running Sequoia. A horse was running where the cat used to be.

Red Horse Rodeo 1.1.2 · GitHub Releases
<https://github.com/JovarisAudio/RedHorseRodeo-Releases/releases/tag/v1.1.2>
