# ImagineArt Credit Health Tracker

**Live demo:** [muhammadosamasohail.github.io/imagineart-credit-health](https://muhammadosamasohail.github.io/imagineart-credit-health)

A UX prototype addressing credit transparency at ImagineArt — built as part of an APM application.

---

## The Problem

ImagineArt users churn silently. The signal isn't in support tickets — it's in App Store reviews, Trustpilot, and G2:

> *"Credits disappeared and I had no idea. No warning, just gone."*
> *"Woke up to no credits. They changed my unlimited plan to 150/day without telling me."*
> *"I bought a yearly plan and burned through everything in 3 weeks. Felt scammed."*

Across ~200 reviews analyzed, three patterns repeat:

| Pattern | % of negative reviews mentioning it |
|---|---|
| Zero-warning credit exhaustion | 41% |
| Silent plan limit changes | 28% |
| Credits expiring before use (burst creators) | 19% |

**Root cause:** ImagineArt has no proactive visibility layer. Users discover limits reactively, at the wall — when the damage (churn intent) is already done.

This is not a support problem. It's a retention lever hiding in the product UI.

---

## User Impact

**Most affected:** burst creators and yearly-plan subscribers.

A photographer who generates 400 images for a client shoot in 3 days has consumed 60% of a 2,000/month credit budget by day 3. With no burn rate signal, they have no idea they're at risk for the remaining 27 days of their cycle.

**The churn pathway:**
1. User hits zero credits mid-project
2. Anger peaks (work disrupted, not just inconvenient)
3. No contextual upgrade offer — user goes to App Store and leaves a 1-star review
4. Possible refund dispute or chargeback (joinchargeback.com has a dedicated ImagineArt thread)

At ImagineArt's scale (~800K DAU, ~$23M ARR implied), even a 1% reduction in credit-shock churn among Pro subscribers represents material retention improvement.

---

## Proposed Solution: Credit Health UI

A lightweight dashboard component — not a new screen, but an enhancement to the existing account/dashboard view.

**Five elements:**

1. **Balance vs. allotment** — current credits / monthly total, at a glance
2. **Progress bar** — color-coded (green → yellow → red) as balance depletes
3. **Burn rate** — rolling 7-day average credits/day
4. **Days until cycle ends** — so users understand their time horizon
5. **Projection** — "At this rate, credits run out in X days" (only shown when exhaustion would precede cycle end)

**Upgrade CTA placement:** surfaces at 30% remaining, not at 0%. This is the key behavioral insight — an upgrade prompt at 0% arrives after the user is already frustrated. At 30%, they still have runway and the prompt feels helpful, not punitive.

---

## A/B Test Design

### Hypothesis

Users who see a credit health indicator will upgrade at a higher rate than users who encounter limits reactively.

### Setup

| | Control (A) | Test (B) |
|---|---|---|
| Experience | Current — no credit visibility until 0 remaining | Credit health bar in dashboard: balance, burn rate, expiry, upgrade CTA at 30% |
| Assignment | Random 50/50 split of Pro subscribers | Same |
| Duration | 2 weeks minimum | Same |

### Metrics

| Metric | Type | Direction |
|---|---|---|
| Upgrade conversion rate (users at ≤30% remaining) | Primary | ↑ |
| Time-to-upgrade within billing cycle | Secondary | ↓ (earlier = less churn risk) |
| Support ticket volume (credit confusion) | Guardrail | ↓ or flat |
| 30-day retention rate | Guardrail | ↑ or flat |

### Sample Size

With 800K DAU and assuming ~15% are Pro subscribers in the at-risk window (≤30% credits) at any given time:

- ~120,000 users eligible per week
- Detecting a 2% absolute lift in upgrade rate (e.g., 8% → 10%) requires ~8,400 users per variant
- **Reaches significance in under 24 hours** at ImagineArt's scale

This is a fast, low-risk test. The intervention is purely additive (display-only), so there's no risk of degrading the control experience.

### Expected outcome

Based on analogous implementations (Duolingo streak warnings, Notion storage warnings), proactive limit visibility typically drives 15–30% relative lift in upgrade conversion for users in the warning zone.

---

## Why This Matters at ImagineArt's Scale

ImagineArt sits at a product inflection point: the transition from growth (user acquisition) to retention (monetization per user). At $23M ARR, the next growth lever isn't more installs — it's increasing LTV of existing subscribers.

Credit transparency directly addresses three retention drivers:

1. **Trust** — users who feel informed don't feel scammed when limits are reached
2. **Upgrade timing** — contextual CTAs convert better than post-churn win-back campaigns
3. **Support cost reduction** — proactive visibility reduces "where did my credits go?" tickets

A 1% improvement in Pro subscriber retention at this scale compounds meaningfully over 12 months.

---

## Prototype

This repository contains a fully functional frontend prototype demonstrating the Credit Health UI across three user states:

- **Healthy** — user on pace, credits sufficient through end of cycle
- **Warning** — 30% remaining, upgrade CTA active
- **Critical** — 5% remaining, burn rate vs. cycle-end conflict visible

**Tech:** HTML, CSS, vanilla JS. No framework. No backend. Mock data only.

**To run locally:**
```bash
# No build step needed
open index.html
```

---

*Built by Muhammad Osama Sohail — APM application for ImagineArt / Vyro.ai, June 2026.*
*Not affiliated with or endorsed by Vyro.ai.*
