---
title: "Time Real Estate: Where US Working Hours Go"
date: 2026-12-26
draft: false
summary: "People in the US work about 6 billion hours a week. Thinking of those hours as land on a map makes two things clear: where the time actually sits, and how little of it anyone has measured."
tags: ["data", "work"]
kind: research
built: true
---

People in the US work about 6 billion hours in an average week, according to the Bureau of Labor Statistics 2025 household survey. When we talk about jobs or the economy, we usually look at headcount, wages, or GDP. Those numbers are useful, but they make it hard to picture where the actual time goes.

It helps to think of all those weekly working hours as land, what I have been calling time real estate. If you divide the total into a map where each occupation group gets a plot sized by the hours its workers put in, you can see the whole week at once. Management is the largest plot at 848 million hours a week. Office support comes next at 587 million, followed by sales at 507 million and transport and moving at 444 million. Farming is the smallest at 38 million.

I built an interactive version of that map at [sptr11.github.io/time-real-estate](https://sptr11.github.io/time-real-estate/). You can click into any of the 22 occupation groups to see the largest jobs inside it and look up how people in that line of work spend their day.

## Looking inside a plot

Sizing each group by hours only gets you halfway. The more interesting question is what people are actually doing inside those hours. A few time studies give surprisingly specific answers:

- In a 2024 survey, software developers at Microsoft reported spending [11% of their workweek coding](https://arxiv.org/html/2502.15287v1), and 12% in meetings and messages.
- On 13 large industrial construction projects observed between 2016 and 2023, crews spent [39.7% of their time on site dealing with delays](https://www.frontiersin.org/articles/10.3389/fbuil.2025.1621337/full), compared with 34.9% doing hands-on work.
- Clinic doctors show how much definitions change the result. A [2016 observational study](https://pubmed.ncbi.nlm.nih.gov/27595430/) found they spent 27% of the office day face to face with patients and 49% on records and desk work. A [2020 study using random prompts](https://pmc.ncbi.nlm.nih.gov/articles/PMC7661623/) reported 66.5% patient care, mostly because it left out personal time and counted typing into the medical record while with a patient as patient care.

Those two doctor studies are a good reminder not to compare percentages across different studies without checking what each one measured. One counts active time in front of a patient separately from typing; the other puts them together.

That said, most of the map is still unmeasured.[^1] You can look up your own job on the [Map](https://sptr11.github.io/time-real-estate/) or dig into the underlying tables on [Explore](https://sptr11.github.io/time-real-estate/explore.html).[^2] The data is stored as plain CSV files in the [GitHub repository](https://github.com/sptr11/time-real-estate), so if you know of a solid time study that belongs on the map, you can inspect what is already there and send a link or correction.

[^1]: **The blank spots on the map.** Across three rounds of searching for studies covering all 22 occupation groups and 830 detailed jobs, I found 22 usable studies. More than 3 million people in the US work as cashiers, nearly 3.9 million as retail salespeople, and another 3.9 million as fast food and counter workers, with no usable time study found for any of them. For general office clerks, the best study I found was a [student thesis from 1958](https://core.ac.uk/download/516439303.pdf), written long before office computers. Only 3 of 22 occupation groups (and 6 of 830 detailed jobs) have a time study that directly measured work with data from 2015 or later and could be checked beyond press coverage.

[^2]: **How the site handles what we do not know.** The [Map](https://sptr11.github.io/time-real-estate/) lets you switch between total hours and what is actually known, shading each plot by whether it has recent measured data, thin evidence, or nothing found. When a group has no whole-day study, the panel shows a rough guess with hatched bars and the main assumption written out underneath; you can toggle those guesses off at any time to read the official O*NET task list instead. The [Explore](https://sptr11.github.io/time-real-estate/explore.html) page holds all 830 jobs and 22 studies with their methods, samples, collection years, and known limits, plus a Compare view that warns on mismatched denominators or units and never mixes in guesses. Full data constraints are documented on the [Method](https://sptr11.github.io/time-real-estate/method.html) page.
