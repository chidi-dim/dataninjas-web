---
title: "Fabric Data Agents: What They Can and Can't Do"
description: "Microsoft Fabric data agents let people ask questions of company data in plain English. Here is an honest look at what works, what doesn't, and how to get good answers."
date: 2026-09-15
topic: AI
author: "Chidi Nlewedim"
readMinutes: 6
cta: { href: "/microsoft-fabric/data-agents", label: "Fabric data agents" }
---

"Can we just ask our data questions?" It is the most common AI request we hear from leaders. With Microsoft Fabric data agents, now generally available, the answer is increasingly yes. But the quality of the answers depends far more on your data than on the AI.

## What a Fabric data agent is

A data agent is a Fabric item that lets people ask questions in plain English, such as *"Which regions missed target last quarter?"*, and get an answer back from your own data. Behind the scenes it turns the question into a query (SQL, DAX or KQL), runs it against the data you have connected, and explains the result.

It can work with your lakehouses, warehouses, Power BI semantic models and real-time (KQL) databases, and it respects the access rules you already have: people only see data they are allowed to see.

## What it does well

- **Quick factual questions.** Totals, trends, comparisons and rankings over well-modelled data.
- **Follow-up questions.** "Now break that down by product" works, because the agent keeps the conversation's context.
- **Reaching more people.** Managers who would never open a report can get answers in seconds, and agents can also be connected to Microsoft Copilot experiences.
- **Staying read-only.** Agents answer questions; they don't change your data.

## Where it struggles

- **Messy or unclear data.** Cryptic column names, duplicated tables and missing relationships confuse the agent just as they confuse people. The answer can be confidently wrong.
- **Undefined business terms.** If "active customer" isn't defined anywhere, the agent has to guess.
- **Very large result sets.** Agents are built for answers, not data exports. Long lists belong in a report.
- **Judgement calls.** It can tell you sales fell in the North; it can't tell you whether to restructure the sales team.

## How to get good answers

1. **Start with a well-modelled source.** A clean Power BI semantic model or warehouse with clear names and agreed measures is the best foundation.
2. **Describe your data.** Add descriptions to tables, columns and measures. Agents use this business context to choose the right data.
3. **Write agent instructions.** Tell the agent what your terms mean, which table to use for which question, and what to do when a question is ambiguous.
4. **Give example questions and answers.** A dozen good examples improve accuracy noticeably.
5. **Test with real users.** Collect the questions people actually ask, check the answers against your reports, and refine the instructions.

## A sensible first project

Pick one business area with well-understood data, such as sales or finance, and one group of users who ask the same questions every week. Build an agent over a single trusted model, test it for a few weeks, and measure how many questions it answers correctly before rolling it out further.

That is exactly the shape of our six-week Fabric data agent pilot. If you'd like to see one in action first, we're happy to demo it on a call using sample data.
