---
title: "Sainsbury's and Argos: separating reporting for a demerger"
client: "Sainsbury's / Argos"
sector: "Retail"
service: migration
serviceLabel: "Demerger & Power BI migration"
result: "Reporting separated for a demerger and moved to Power BI"
summary: "As Sainsbury's and Argos separate, each business needs reporting that shows only its own data. We worked out how to split every report, then migrated reporting to Power BI."
tech: ["MicroStrategy", "Snowflake", "Power BI"]
related: { href: "/services/data-migration", label: "Data migration" }
order: 6
draft: true
---

## The challenge

Sainsbury's and Argos have shared reporting for years. With the two businesses separating, each needs reports that show only its own data, without breaking the reports people rely on every day. The existing reports ran on MicroStrategy over a shared Snowflake data platform, with no simple switch to split one business from the other.

## What we did

- Analysed the existing MicroStrategy reports and the Snowflake data behind them.
- Worked out, report by report, which filters and rules separate Sainsbury's data from Argos data.
- Tracked progress and decisions with the programme team.
- Migrated reporting to **Power BI**, with each business seeing only its own data.

## The result

- A clear, tested way to separate each business's reporting.
- Reporting moved to Power BI, ready for two independent businesses.
