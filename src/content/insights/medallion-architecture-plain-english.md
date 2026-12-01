---
title: "Medallion Architecture in Plain English"
description: "Bronze, silver and gold layers explained without jargon: what they are, why they help, and how to keep them simple."
date: 2026-10-13
topic: Fabric
author: "Chidi Nlewedim"
readMinutes: 5
cta: { href: "/services/data-engineering", label: "Data engineering & integration" }
---

If you've spoken to a data engineer about Microsoft Fabric or Databricks recently, you've probably heard about "medallion architecture" and its bronze, silver and gold layers. It sounds technical. The idea behind it is simple, and it is one of the best ways to build a data platform people can trust.

## The kitchen analogy

Think of a restaurant kitchen.

- **Bronze is the delivery.** Ingredients arrive exactly as the suppliers sent them. Nothing is changed; you just store them safely and note when they arrived.
- **Silver is the prep.** Ingredients are washed, trimmed and portioned. Anything spoiled is thrown away. Everything is now in a consistent, usable state.
- **Gold is the plated dish.** Prepared ingredients are combined into exactly what the customer ordered, ready to serve.

Data works the same way.

## The three layers

**Bronze: raw data, as it arrived.** Data is copied from each source system (ERP, CRM, HR, spreadsheets, APIs) and stored unchanged. If something later looks wrong, you can always go back to exactly what the source sent.

**Silver: cleaned and standardised.** Duplicates are removed, dates and currencies follow one format, codes are mapped to meaningful names, and data from different systems is joined up. This is where "customer" in the CRM and "account" in the ERP become the same thing.

**Gold: ready for the business.** Data is shaped around how people use it: sales by region, headcount by department, margin by product. Reports, dashboards and AI agents read from here.

## Why it helps

- **Trust.** Every number in a report can be traced back through gold and silver to the raw data in bronze.
- **Easier fixes.** When a source system changes, you fix one step, not every report.
- **Reuse.** Cleaned silver data can feed many gold tables, so teams aren't each cleaning the same data in their own way.
- **Ready for AI.** Data agents and Copilot give far better answers from well-named, well-modelled gold tables.

## Keeping it simple

Medallion architecture can be overdone. A few principles keep it practical:

1. **Only build what you need.** Not every source needs every layer on day one. Start with the data behind your most important reports.
2. **Make pipelines configuration-driven.** Adding a new table should mean adding a row of configuration, not writing new code.
3. **Agree gold with the business.** Gold tables should match how people talk about the business, with names they recognise.
4. **Use shared dimensions.** One date table, one customer table and one product table, used everywhere, keep reports consistent.
5. **Monitor every load.** A simple dashboard showing what loaded, when, and what failed saves hours of investigation.

## In practice

We use exactly this approach on our Fabric platforms, including the National Theatre's, where data from many systems flows through raw, bronze, silver and gold layers into shared reporting and an AI data agent. It's not glamorous, but it's the difference between a platform people trust and one they work around.
