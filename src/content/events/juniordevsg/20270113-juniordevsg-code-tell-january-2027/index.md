---
org: "juniordevsg"
title: "JuniorDevSG - Code & Tell January 2027"
description: "Event Date: Wednesday, 13 January 2027 Venue: Flo Energy 270 Middle Rd, #03-01, Singapore 188993 ### No food is provided for this meetup ### Venue Sponsor: Flo…"
venue: "Flo Energy Singapore"
venueAddress: "270 Middle Rd, #02-01, Singapore 188993"
startDate: "2027-01-13"
startTime: "19:00"
endDate: "2027-01-13"
endTime: "21:30"
heroImage: "1d1cd605-2ac4-4a80-bedc-675950b98f54.jpg"
tags: ["AI"]
rsvpButtonUrl: "https://luma.com/fncchfze"
rsvpButtonText: "Register on Luma"
---

**Event Date:** Wednesday, 13 January 2027  
**Venue:** Flo Energy  
270 Middle Rd, #03-01, Singapore 188993

**\### No food is provided for this meetup ###**

**Venue Sponsor:** Flo Energy

\---------------------------------  
**Presentations**

**Topic: Beyond Single-Chat Prompting: Structured Workflows & Guardrails for Coding Agents**

**Speaker:**  
Alvin Yang, Software Engineer (Backend) & AI Guild Co-Lead, Flo Energy  
[/alvin-yang68](https://www.linkedin.com/in/alvin-yang68/?utm_source=luma)

**Description**  
Running a coding agent (like Claude Code or Codex) in a single continuous chat session works for quick, one-off tasks, but breaks down on multi-day production tickets, snowballing token re-read costs as the chat grows, losing prompt caches while waiting days for PR reviews, and making it harder to recall why key trade-offs were made when reviewers ask questions later.  
  
In this talk and demo, I'll share how I structure my AI-assisted backend workflow at Flo Energy using a 3-phase Markdown handoff setup, splitting every ticket into isolated Discovery, Implementation (with an independent read-only AI review subagent), and Human Review sessions that pass state strictly through Markdown files on disk. We'll look at how this keeps context windows small, catches domain edge cases before peer review, and helps you stay in the driver's seat of your code.

**About Alvin**  
Alvin Yang is a Backend Software Engineer and Co-Lead of the AI Guild at Flo Energy, where he works on the core Pricing Engine and developer AI workflows. Prior to moving to Singapore, he spent nearly four years as a backend engineer at a tech startup in New Zealand and holds a Master of Computer Science from the University of Illinois Urbana-Champaign (UIUC).  
\---------------------------------

**Topic: Inside the Toolchain Your Agent Runs 100 Times a Day**

**Speaker:**  
Trung Vo, Staff Software Engineer, Ascenda  
[/trungvose](https://www.linkedin.com/in/trungvose?utm_source=luma)

**Description**  
Coding agents write code fast, but they still wait for our tools to check it. Every time an agent edits a file, it runs the linter, formatter, type checker and tests, reads the results and tries again. When that loop runs dozens or hundreds of times in one session, the seconds each tool takes add up quickly.

We use Vite, linters and formatters every day, but how do they actually work? In this talk, we will look under the hood of Vite to see how it serves and transforms your files, then explore how linters and formatters read your code as an Abstract Syntax Tree (AST).

Then we will look at Vite+. VoidZero builds most of this toolchain itself, and the tools share their parser and infrastructure through Oxc, so they fit together as one toolchain. Vite+ also covers more of your daily workflow, from Node.js version management to pre-commit checks and task caching, so you need less setup and configuration to get started.

Finally, I will share before and after numbers from a production monorepo at Ascenda and show why faster tooling matters even more once coding agents run the development loop for us.

By the end, you will understand how your JavaScript toolchain works, what makes it fast, and why that matters more in the age of AI.

**About Trung**  
Trung Vo is a seasoned web developer and Google Developer Expert in Web Technologies. He scales web apps to millions of users and frequently speaks at international conferences, sharing insights on frontend architecture, performance, and modern web practices. As founder of Angular Singapore, he also drives the growth of the local web developer community.

At Ascenda, he builds loyalty and rewards platforms for financial institutions worldwide.  
\------------------------------------  
**Schedule:**  
7:00 to 7:15 - Event Registration & Networking  
7:15 to 7:20 - Introductory Remarks  
7:30 to 8:00 - Topic 1  
8:00 to 9:00 - Topic 2  
9:00 - Supper

**About JuniorDevSG:**  
JuniorDevSG is a developer interest group that focuses on providing a place for junior developers to learn and network with each other.  
At the same time, we seek to be a support system to help junior developers break into tech, navigate their careers as well growing them to one day become senior developers or tech leaders in the tech industry.