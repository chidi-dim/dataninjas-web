---
title: "Power BI Premium Is Retiring: What It Means for You"
description: "Power BI Premium capacity can no longer be renewed. Here is what changes, what doesn't, and how to plan a calm move to Microsoft Fabric."
date: 2026-06-16
topic: Fabric
author: "Chidi Nlewedim"
readMinutes: 5
cta: { href: "/microsoft-fabric/readiness-assessment", label: "Fabric readiness assessment" }
---

If your organisation runs Power BI on a Premium capacity (a "P SKU" such as P1 or P2), there is a date in your diary whether you know it or not: the end of your current agreement. Microsoft no longer sells or renews Power BI Premium capacity. When your agreement ends, you need a Microsoft Fabric capacity (an "F SKU") in its place.

That sounds alarming. In practice it is one of the more manageable changes Microsoft has made, as long as you plan for it rather than discover it a fortnight before renewal.

## What is changing

- **P SKUs are being retired.** Each Premium capacity subscription runs until the end of its current term and then can't be renewed.
- **Fabric F SKUs replace them.** An F64 is the equivalent of a P1, and the larger sizes map across in the same way.
- **You move workspaces, not reports.** The migration itself is mostly reassigning your workspaces from the old capacity to the new one. Reports, semantic models and dashboards stay as they are.
- **There is a short safety net.** Microsoft gives a grace period after a Premium subscription ends, but it is a safety net, not a plan.

## What is not changing

- **Power BI Pro and Premium Per User (PPU)** licences are not affected.
- **Your reports keep working** once they sit on a Fabric capacity of the right size.
- **At F64 and above**, people who only view reports can still do so with a free licence, just as they could on a P1.

## Why it is more than a licence swap

Moving to Fabric capacity is also an opportunity, and a risk if ignored.

**The opportunity:** Fabric capacity unlocks the rest of Microsoft Fabric. Your data engineering, warehousing, real-time analytics and AI tools can run on the same capacity and the same copy of your data, instead of in separate products with separate bills. F SKUs also come in smaller sizes and can be paid as you go, which suits many mid-sized organisations better than a P1 ever did.

**The risk:** if you simply buy the "equivalent" F SKU and move on, you may pay for capacity you don't use, or squeeze new Fabric workloads onto a capacity that was sized for reports alone. Either way, the first sign of trouble is usually slow reports on a Monday morning.

## A calm five-step plan

1. **Find your renewal date.** Check with whoever manages your Microsoft agreement. Everything else works back from this date.
2. **Measure what you use today.** The Fabric Capacity Metrics app shows how busy your Premium capacity really is. Many organisations find they are over- or under-sized.
3. **Decide what else will run on Fabric.** Reports only, or pipelines, a lakehouse and AI too? This decides the F SKU size, not the P SKU you happen to have.
4. **Test before you switch.** Move a handful of workspaces first, check refreshes, permissions and performance, then move the rest.
5. **Switch with time to spare.** Aim to finish weeks before the end of your agreement, not days.

## Where to start

Most of the work here is not technical. It is knowing your renewal date, your real usage and what you want Fabric to do for you next year. Once those three answers are clear, the migration itself is usually straightforward.

If you would like a second pair of eyes, our five-day Fabric readiness assessment covers exactly this: your current Power BI estate, the right F SKU, and a step-by-step plan to move without disruption.
