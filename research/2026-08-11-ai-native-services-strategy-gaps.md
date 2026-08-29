# Strategy gaps — an AI-native services operator's critique

**2026-08-11 · Analysis of a practitioner post from an operator running an AI-native services business at scale (120+ customer onboardings/month, launching service #2)**
> ✅ **Conforms to MASTER-PLAN v6.0.** Seven gaps, ranked by consequence. **This does not change v6.0** — two of these are decisions for the founder, and one directly challenges a canonical number.

---

## 1. Every exception must end in a product change — never in an SOP

> *"If you let the edge cases be handled by an SOP given to a servicing team — and not forcing your product team to quickly build features for it — it will get harder by the day to maintain reliability as you scale."*

We have the mechanism. We never forbade the **fifth outcome**: *"write an instruction for the humans."* It is the most tempting resolution because it is the fastest and it works today — and it is how reliability decays invisibly, because every SOP handed to a servicing team is debt that appears on no balance sheet.

**This reframes A2.** We have been arguing *whose staff* handles exceptions. The sharper question is **whether an exception terminates in code or in a human instruction.**

**Rule to adopt:** an exception resolves as a package change, an archetype split, a firm-private rule, or an explicit *no change*. **Never as an instruction to a person.** If the only available fix is an instruction, that is a signal the product is missing a feature, and the instruction is a temporary patch with an expiry date and an owner.

## 2. Our pricing anchor may be an order of magnitude low

**Verified:** dental billing outsourcing runs at **4–10% of monthly collections, or $4–12 per claim**, and a small practice is reported to save **$47–91K/year** versus hiring in-house.

Against our formula: a practice saving 30 hours/month at $30/hour is $900 of value; 20% is **$180/month**. The incumbent service on that same practice charges **thousands**.

**They price against the outcome. We price against hours.** Hours are the *cost we remove*; collections are the *value we protect*. We chose the smaller number to take a percentage of.

**This does not change `econ.v6_pricing`** — that is founder-set and canonical. It belongs on the table before the first invoice, alongside the observation that the 20% was always labelled unvalidated.

## 3. The competitor class we never named — outsourced services

Our landscape is entirely software. **In several verticals the real incumbent is an outsourced services firm with published pricing.** Healthcare BPO in Canada is **$25–45/hour**, priced up specifically for regulatory load; the Canadian BPO market was ~**$31B in 2025**.

This changes the sales conversation: **for a clinic already outsourcing its billing, we are not creating a budget line — we are displacing a known one at a known price.** Easier sale, much better price anchor, never modelled.

It also explains the post's own benchmark: they compare themselves to **Dentsu**, an agency, not to a software company.

## 4. Edge cases grow on two axes; we modelled one

> *"as accounts increase **and as time with accounts increase**"*

We assumed edge cases scale with customer count. **Tenure is a second axis**: the customer's business changes, the counterparty changes rules, seasonal cases surface at month-end and year-end, and rare scenarios only appear after a year of operation.

**Consequence we had not seen: the eval set built from historical cases at onboarding goes stale.** No mechanism exists to grow it with account age, and no signal exists to notice it decaying.

## 5. "Don't optimise for scalability" — half right, and the half matters

> *"almost get rid of thinking about optimizing for scalability when building the product and trust that as customers increase, your harness gets increasingly productised. There is no one single point where you can say your harness is now fully productised."*

The over-architecture critique, arriving from a more credible direction than the formal review. Partly right: we designed the platform/package boundary, an intermediate representation and three connector tiers before a single customer exists.

**But it does not transfer cleanly, and the reason is our verticals.** A harness can be retrofitted. **An audit trail, data residency and SOC 2 evidence cannot** — both are clocks, as we established.

> **Synthesis: let the harness emerge; design the governance substrate up front.** These are different things and we have been treating them as one.

**Second consequence:** *"there is no single point where the harness is fully productised"* undermines how we have framed `metric.package_coverage_on_arrival`. It is **not a threshold to reach — it is a curve that should keep improving and never completes.** Measure the trend, not the milestone.

## 6. Nobody owns edge cases, and it decides the multiple

> *"Who identifies and solves for the edge case as you scale — the PM or the FDE or the Support team — will decide your multiples 5 years out."*

**We have no org design.** And v6.0 explicitly rules out forward-deployed engineers (*"no forward-deployed army"*) — which is probably right at scale and probably wrong at customer #1, since the FDE model is how AI-native services businesses reach their first ten.

Worth making a decision rather than a line in the memo. The claim being made is strong: **this org choice is a valuation input, not an operational detail.**

## 7. Onboarding throughput is the real constraint, and we do not measure it

**120 onboardings a month is a rate.** Our metrics are hours saved, cost per case, package coverage. v6.0 says *"days not weeks"* but nothing tracks **time-to-onboard** or **onboardings per person per month** — which is the actual ceiling on a business of this shape, and the number that made the post's Dentsu comparison land.

## 8. What this validates

> *"We are now launching our 2nd service and seeing clear patterns on how quickly learnings are cross pollinating from service 1 to service 2."*

**Direct empirical support for the second-vertical thesis**, from an operator rather than a deck. Note what it does *not* say: that service 2 was free. Only that the cross-pollination is visible and fast.

---

## What I would put in front of the founder

| # | Item | Type |
|---|---|---|
| 1 | **No exception may resolve as a human SOP.** Adopt as a non-negotiable | Decision, free |
| 2 | **Price against the outcome, not the hours** — or knowingly keep the hours anchor | Decision, high value |
| 3 | **Who owns the edge case** — PM, FDE, or support | Decision, org design |
| 4 | Add **outsourced-services incumbents** to the competitive landscape per vertical | Research |
| 5 | Add **eval-set decay with account tenure** to the design | Design |
| 6 | Track **time-to-onboard** and **onboardings per person per month** | Instrumentation |
| 7 | Reframe package coverage as **a curve, not a threshold** | Framing |

**Sources:** [dental billing outsourcing pricing](https://www.cecomputech.com/guides/dental-billing-services-costs/) · [dental billing for small practices](https://dentalbillingassist.com/compare/dental-billing-for-small-practices) · [BPO services in Canada, costs](https://www.allianzebposervices.com/best-bpo-services-canada-2026/) · [healthcare BPO landscape](https://hx.hirehoratio.com/blog/healthcare-bpo-companies)
