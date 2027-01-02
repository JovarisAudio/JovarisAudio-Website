---
title: "I Just Wanted to Know What My Mac Was Doing"
date: "2027-01-02"
published_date: "2027-01-02"
language: "en"
original_language: "ko"
category: "development-log"
draft: false
curated: true
article_schema: false
tags: ["whats-going-on", "macos", "menu-bar", "file-copy"]
description: "While reinstalling my sample libraries, I built a Mac menu bar app to check on file copies, downloads and cloud sync. Then I had to teach it to say “I don’t know.”"
seo_title: "I Just Wanted to Know What My Mac Was Doing | Jovaris Audio"
seo_description: "While reinstalling my sample libraries, I built a Mac menu bar app to check on file copies, downloads and cloud sync. Then I had to teach it to say “I don’t know.”"
translation_of: "whats-going-on"
translation_reviewed: true
---

Jovaris Audio Devlog 02 · What’s Going On?

I wiped my Mac and did a clean install of macOS Sequoia.

Nothing reminds me how much software I use to make music quite like having to install it all again.

I had sample libraries downloading, plug-ins waiting to be authorized and a batch of large files copying in Finder. I could install the developer tools while all that was going on. Meanwhile, my cloud storage apps were busy syncing.

I’d check Safari. Still downloading. The copy window in Finder was gone. To see how the sync was going, I had to click each app’s icon in the menu bar.

By the time I’d made the rounds, I figured the download might be done. Back to Safari.

Can I start the installation yet?

I could look up my CPU usage easily enough. What I wanted to know was whether I could get on with installing the sample library or whether I should leave the Mac to it a little longer.

I made An Q Xen because I wanted to close a bunch of Finder windows. This time I was tired of opening windows to check on things.

The project was called TransferApp. For all that, Finder still does the copying. My app watches.

Click the icon in the menu bar for a quick look. There’s a dashboard if you want the details.

I know I canceled it. Does the app?

A Finder progress window disappears when the copy finishes. It also disappears when I cancel the copy.

If I clicked Cancel, I know what happened. An app watching that window might only know it’s gone. That’s a pretty slim basis for telling me my files made it across.

What’s Going On? can read the progress information Finder makes available through macOS Accessibility. For Safari downloads, it looks for changes to files in a folder I select. With Dropbox, Google Drive and OneDrive, it looks for status messages and progress indicators the apps make available.

Sometimes all it can tell is that the app is open. And if I leave a disk image mounted after installing an app, I’d rather it didn’t tell me the installation was still going on.

I settled on three labels. Working means the app can confirm a job is in progress. Likely Working means there are signs of activity. Activity Unknown means it can see the app running but can’t tell what it’s up to.

I built an app to tell me what was going on and had to give it a way to say it didn’t know.

Why a cow?

Cows are my favorite animals. I grew up around them. I still find it relaxing to watch them. I especially like their eyes.

The ones I grew up with usually had dung stuck to their backsides and flies all over it. I don’t like the smell of cow dung either. It just doesn’t seem to bother me quite as much as it bothers other people.

They can move surprisingly fast, too.

I’ve also been eating beef, yukhoe and raw liver since I was about three, I think.

I was trying to decide between an English version of the Korean expression for working like an ox and the question “What’s going on?”

I called the app What’s Going On? and put the ox to work pulling a plow.

I wanted the whole animal in color, plow and all. The app icon had a cream-colored tile. For the menu bar I tried a transparent background against both light and dark screens. The ox was tiny. The plow was even smaller.

The switch was on

To read Finder’s progress information, my app needed Accessibility permission. I’d granted it. The app said I hadn’t.

I went back to System Settings. The switch was on.

It turned out the window telling me about the permission problem was hiding behind another window. So there I was, looking for a window belonging to the app I’d built to save myself the trouble of looking for windows.

In test version 1.0.6, I brought the prompt to the front and left a way to get back to the permission settings from both the menu bar and the dashboard.

I removed the old entry in System Settings and added the newly installed copy. This time I quit the app altogether and opened it again. The permission stuck on my Mac. An update can still mean having to grant it again.

Opening the installer

I packaged the test build as a DMG and a ZIP. In Finder, the filenames README and LICENSE landed on a dark patch of the disk image background. I moved them down to a lighter spot.

In another build, the background didn’t show up at all.

I released 1.1.0 on November 15, 2026. The later 1.1.1 build was ad hoc signed and wasn’t notarized by Apple.

When I was setting up my Mac, I kept opening Safari to check on my sample libraries.

Now I click the ox.

What’s Going On? 1.1.1 · GitHub Releases
<https://github.com/JovarisAudio/WhatsGoingOn-Releases/releases/tag/v1.1.1>
