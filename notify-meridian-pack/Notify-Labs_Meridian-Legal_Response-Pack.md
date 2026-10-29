# Meridian Legal LLP — Microsoft 365 Copilot: Next-Stage Response Pack

**Prepared by:** Notify Labs Ltd · **For:** Jamie Rashid, PARL · **Date:** 24 November 2026
**Delivery team:** Lee Mwangi (CTO, engagement lead and agent architecture), Gabriel ("Gabby") (Microsoft 365, Azure and governance configuration), Mark (knowledge architecture, SharePoint and measurement) · **Account lead:** Gloria Nyambura

---

## How to read this pack

We treated the brief as a live opportunity: we have just sat in on the IT Lead's refresher session, and we now need to win the next phase without undermining the person who has carried the programme so far. The pack has six artefacts. Each one has a specific reader and a specific job.

| # | Artefact | Reader | Purpose |
|---|---|---|---|
| 0 | Cover note | PARL (Jamie) | Why we chose these artefacts, our assumptions and how we used AI |
| 1 | Follow-up note to the IT Lead, with a ready-to-send staff clarification | IT Lead only | Gives her the corrections privately and first, so she can make them herself |
| 2 | Technical and governance diagnosis | IT Lead, then partners | 13 findings, each with what is actually happening, the risk and the fix |
| 3 | Solution architecture and delivery approach | IT Lead and partners | Governance controls, agent model, training and adoption, a 30/60/90 roadmap, and how we deliver with zero admin access |
| 4 | Commercial and scoping proposal | Partners (sponsors) | Phased packages, effort, indicative pricing, exclusions |
| 5 | Pre-work checklist and clarifying questions | IT Lead | Checks IT can run itself in week 0, plus the questions we need answered before we commit |
| A | Appendix: interim AI Use Standard (two-page draft) | Partners for sign-off | Closes the most urgent gap (policy at ~15%) within days, not weeks |
| B | Appendix: mailbox-summary fix | Senior Litigation Associate | A concrete answer to the one complaint that ran through the whole pilot |

---

# 0. Cover note to PARL

Jamie,

Thanks for the brief. Here is our response to the Meridian Legal scenario, with a few notes on the choices behind it.

**Our read of the situation.** Meridian is not starting from zero. It has a capable IT Lead who has already done the difficult early work: a readiness assessment, a 30/60/90 plan, two permission-aware agents and a session that set the right tone ("AI drafts, you decide and sign off"). The risk is not a lack of enthusiasm. The risk is that a few well-meant statements made in the session are technically wrong, and in a law firm some of them carry real legal weight. Staff were told their Copilot chats can't be seen. They were told transcription is as harmless as taking minutes. They were told existing IT policies already cover AI. None of these holds up. Meanwhile adoption is outrunning governance: staff are building agents freely, some on personal OneDrive, while licences are in limbo.

**Our strategy.** Strengthen the IT Lead instead of competing with her. Everything we propose uses her own roadmap. We give her the corrections privately (Artefact 1) and write the staff clarification for her to send under her own name. Nothing is configured by us, because the firm grants no admin access. IT does every step, using our runbooks and with us guiding on screen-share. We think this is the only model a law firm should accept, and we present it as a strength, not a workaround.

**What we would do first, even before a contract.** We would send Artefact 1 to the IT Lead within 48 hours of the session. Three items cannot wait for a statement of work: the chat-privacy message, the transcription practice, and the public prompt website.

**Assumptions** (to confirm with you or the client; see Artefact 5):
- The firm holds or will buy Microsoft 365 Copilot user licences (not only the free Copilot Chat) for at least the 25 pilot users.
- The firm's licensing tier (Business Premium, E3 or E5) determines which Purview and Defender controls are available. We have designed a baseline that works on E3 or Business Premium and flagged the E5-only extras.
- PARL is the contracting party, and Notify Labs delivers as PARL's partner. Pricing is shown as effort plus an indicative rate, for PARL to finalise.

**How we used AI on this response.** We used Claude (Anthropic) as a working tool. It helped us structure the pack, stress-test our diagnosis against the observations, and draft first versions of sections. We then corrected, cut and rewrote them. We checked the product claims (Copilot retrieval behaviour, how Copilot interactions are stored and made discoverable, Copilot Cowork's licence requirement, Teams transcription options and Copilot Studio billing) against Microsoft's documentation as of November 2026. The diagnosis priorities, the stakeholder approach, the no-admin delivery model, the scope and the effort estimates are our team's own judgement. We'd expect a client to want to know the same about any deliverable, so we would be equally open with Meridian.

**Our honest position on capability.** The Notify delivery team has hands-on experience across Azure (App Service, Logic Apps, Functions, Foundry), Copilot-adjacent app development, agent building, MCP-based integrations, and retrieval (RAG) over legal documents. We do not yet hold Microsoft certifications or a Microsoft partner designation. Our plan to close that gap is in section 4.6. We have scoped this engagement so that nothing in it depends on a credential we don't have. Where a step needs deep Purview or licensing expertise beyond ours (for example, E5 compliance design), we flag it as an option, not a commitment.

Lee Mwangi, CTO, Notify Labs

---

# 1. Follow-up note to the IT Lead (private)

**Subject:** Thank you for Tuesday — a few things worth getting ahead of

Hi [IT Lead],

Thank you for letting us sit in. You've built a stronger foundation than most firms we see at this stage. The session was grounded in real legal work. Your rule that client and financial data never goes into public AI tools, framed around client liability, is exactly how a law firm should think about it. "AI drafts, you decide and sign off" is a line people will remember. Pointing colleagues to a peer champion was the right instinct, and you already have two working agents that respect folder permissions.

Because the foundation is good, a few small points now carry outsized weight. People heard them from you, so they'll be repeated. We'd rather you hear these from us privately, and early.

**Worth correcting this week (we've drafted a message you can send, below):**

1. **Copilot chat history.** Staff were told IT and partners can't see their Copilot chats. Nobody reads them routinely. But Copilot prompts and responses are stored in each user's mailbox. They follow the firm's retention settings and can be found through Purview audit and eDiscovery by people with compliance roles. For a litigation firm, that makes them potentially disclosable records. People should prompt with that in mind.
2. **Transcription when a client declines recording.** A Teams transcript isn't like someone taking minutes. It is a verbatim, stored, searchable record, and Copilot can draw on it later. If a client says no to recording, the safe default is no transcript either, unless they agree to it separately. Teams can run Copilot "only during the meeting", so it helps live and keeps no transcript afterwards. That is a good middle option.
3. **The prompt-polishing website.** The reminder not to paste client information was right, but in practice even a "polished prompt" usually contains client names, matter details or strategy. Copilot can improve a prompt itself ("rewrite this prompt so it's clearer"), and we can help you build a firm prompt library. That removes the reason to use the outside site at all.

**Worth fixing in the next few weeks (detail in our diagnosis):**

4. **The missing emails in [Senior Litigation Associate]'s daily summary.** You were right that prompting matters. But Copilot also has a real retrieval limit. It pulls a selection of relevant emails; it doesn't read every message in a mailbox. So a broad "summarise my inbox" will drop items however well it's worded. We've written a fix you can walk him through (Appendix B), and it should come across as a win for both of you.
5. **Licences, Copilot Studio and Cowork.** Cowork needs a paid Microsoft 365 Copilot licence, so it most likely stopped when the trial lapsed. Before staff get Copilot Studio "to build freely", we'd suggest a short guardrail: a maker group, a named owner for every agent, and a pause on client-data agents built from personal OneDrive. That keeps the energy without the sprawl.
6. **Policy.** Your own readiness slide is right that the AI policy is urgent. We'd suggest a two-page interim AI Use Standard that the partners can sign this month (draft in Appendix A), with the full policy following in your 30-day window.

We know your team is small and everything currently routes to you. Our proposal is built around reducing that load, not adding to it. You stay in control of the tenant, and we never need admin access.

Happy to talk any of this through before it goes anywhere near the partners.

Lee, Notify Labs

### Draft staff clarification (for the IT Lead to send under her own name)

> **Subject: Copilot — four quick clarifications after Tuesday's session**
>
> Thanks to everyone who joined, and apologies to colleagues in [regional office] that we ran out of time for questions. A dedicated session is being scheduled for you (in French and English). Four clarifications:
>
> 1. **Your Copilot chats are business records.** They are not routinely monitored, but like email they are retained under firm policy and can be searched for compliance or legal reasons. Write prompts the way you'd write a work email.
> 2. **No recording means no transcript.** If a client declines recording, don't turn on transcription unless they've agreed to it separately. You can still use Copilot "only during the meeting", which keeps no transcript. When in doubt, ask.
> 3. **Please use Copilot itself to improve your prompts,** not external websites. Type "Improve this prompt:" followed by your draft. A firm prompt library is on its way.
> 4. **Licences are being finalised.** If Copilot or Cowork stops responding, it is most likely a licence change, not something you did. We'll confirm everyone's access by [date]. Please hold off creating new agents that use client documents until the agent guidelines are published [date]. Personal productivity agents without client data are fine.
>
> Questions: [champion name] or the IT Help Desk agent.

---

# 2. Technical and governance diagnosis

Severity: **Critical** = legal, privilege or client-confidentiality exposure, act this week · **High** = will cause harm or erode trust within weeks · **Medium** = blocks value or adoption.

| # | Observation | What is actually happening | Risk | Severity | Fix | Who |
|---|---|---|---|---|---|---|
| 1 | Staff told IT and partners can't see Copilot chats | Copilot prompts and responses are stored in each user's Exchange mailbox (hidden folder). They are covered by retention policies, Purview Audit and eDiscovery content search. | Staff over-share in prompts in the belief they're private. In litigation or regulatory enquiries, Copilot interactions may be disclosable. False assurance undermines trust when corrected later. | Critical | Correct it now (Artefact 1). Set a Copilot interaction retention policy deliberately. Restrict eDiscovery roles to a named few. Cover it in the AI Use Standard. | IT Lead, partners |
| 2 | Transcription treated as low-friction when a client declines recording | A transcript is verbatim, stored with the meeting and usable by Copilot later. It is not the same as taking minutes. | Processing a client's personal data without a lawful basis or consent (data protection law). Privilege and confidentiality exposure. Breach of the client's explicit wishes. | Critical | Rule: no recording means no transcript unless separate consent. Use the Teams "Copilot only during the meeting" option. Set up Teams meeting policies or templates for client meetings. Add a consent line to engagement letters. | IT Lead, partners, DPO or counsel |
| 3 | Public prompt-improvement site shown live | Third-party, unvetted processor. Prompts often contain client identifiers even after a "no client data" reminder. | Confidentiality breach and shadow AI that is normalised by IT demonstrating it. | Critical | Stop recommending it. Use Copilot's own prompt refinement and a firm prompt library (Copilot Prompt Gallery or SharePoint). If licensed, see and block unsanctioned AI sites with Defender for Cloud Apps or web filtering, and Purview DSPM for AI. | IT Lead |
| 4 | "Existing IT and cyber policies cover you" vs the IT Lead's own 15% score | Existing policies don't address approved AI tools, verifying outputs, client disclosure, transcription, agent creation, or AI-generated records. | No enforceable standard if something goes wrong. Professional-conduct exposure (competence and confidentiality duties). Mixed messages. | High | Two-page interim AI Use Standard signed by partners within 2 weeks (Appendix A). Full policy by day 30, aligned to data protection law in both jurisdictions and the Law Society or bar guidance. | Partners sign, Notify drafts, counsel reviews |
| 5 | Daily mailbox summaries drop emails for the whole pilot; "there's no system limit" | Copilot grounds answers by retrieving a *selection* of relevant items through Microsoft Graph and the semantic index. It doesn't enumerate a full mailbox. Prompting helps, but completeness isn't guaranteed. | A senior litigator relies on a summary that silently misses a court deadline or opposing-counsel email. Credibility of the whole programme with fee-earners. | High | Scoped prompts (time window, sender or client, folder), thread-level summaries, and for a complete digest a deterministic flow (Appendix B). Teach the "retrieval, not reading" mental model to all users. | IT Lead, with Notify |
| 6 | Trial lapsed; paid seats pending; nobody knows who holds what | Users lost Copilot features when the trial ended, so pilot momentum is stalling and support tickets are misattributed. | Wasted pilot, frustrated champions, IT flooded with "it's broken" tickets. | High | Licence inventory from the admin centre this week. Assign paid seats to the pilot group. Publish a one-line "who has what" list. Group-based licensing. | IT Lead |
| 7 | Copilot Cowork "unresponsive" | Cowork has been generally available since June 2026 and requires the Microsoft 365 Copilot user licence. It most likely stopped with the trial. Cowork also *acts* (sends email, schedules). | Beyond the licence issue: an agent that sends client email on a fee-earner's behalf is a higher-risk capability than drafting. | Medium | Restore licences, then enable Cowork for a small group only, after the AI Use Standard. Rule: no client-facing sends without the human reviewing. | IT Lead |
| 8 | Staff told they'll get Copilot Studio to "build agents freely" | Building in Copilot Studio sits on Power Platform environments, and connectors and sharing decide what an agent can reach. Some agent usage consumes Copilot Credits (billed capacity), depending on the users and capabilities. "Free" is not guaranteed. | Unowned agents multiply, connectors leak data, there are surprise costs, and everything lands on IT. | High | Maker group (champions plus IT first). Dedicated environment with DLP policies. Agent register with an owner, data sources, audience and review date. Three-tier agent model (section 3.3). Check the billing model before promising wider access. | IT Lead, Notify runbooks |
| 9 | Personal agents grounded in individual OneDrive folders | OneDrive is personal storage. It sits outside matter structure, ethical walls, matter retention and legal holds, and access ends when the person leaves. Sharing links on OneDrive folders can expose content through agents. | Client data scattered outside matter governance. An ethical-wall breach if a conflicted lawyer's agent surfaces another matter. Knowledge lost when staff leave. | High | Pause new client-data agents on OneDrive. Personal productivity agents without client data are fine. Ground practice agents only on SharePoint matter or practice sites. Run oversharing reports (SharePoint Advanced Management data access governance) and use Restricted Content Discovery for sensitive sites. | IT Lead, Notify |
| 10 | Manual exports from the legacy case system into a folder for an agent | A sensible workaround, but data is stale between exports, folder permissions may be broader than matter access, and nobody owns the cadence. | An agent answers from old matter status. Matter data exposed to people outside the matter team. | Medium | Document the export: owner, schedule, "data as at" date in the file name, and permissions mirroring the matter team. Agent instructions must state the data date. Long term: design the in-house EMS with an API so a Copilot connector replaces exports. We advise on this; we don't build it. | IT Lead, EMS team |
| 11 | "Straighten 30 bent or upside-down scanned pages" and "up to 2 hours a day" | Copilot doesn't deskew or rotate scanned images. That's a scanner, Acrobat or OCR task. External ROI figures don't transfer to a 40-person firm. | Disappointment, then "Copilot doesn't work". Partners judge ROI on an inflated promise. | Medium | Publish a one-page "Copilot does / doesn't" guide. Fix scans at source (scanner auto-rotate, OCR). Measure Meridian's own baseline on 4–5 legal workflows (section 3.5). | Notify, IT Lead |
| 12 | Session overran; hands-on and the roadmap slides were cut; regional office had no Q&A | One all-hands session can't serve litigators, commercial lawyers, support staff and a bilingual office. | The regional office disengages. Literacy stays at ~10%. | Medium | Role-based, hands-on, 60-minute sessions. A dedicated French and English session for the regional office. Recorded only with attendee consent. Office hours. | Notify, champions |
| 13 | All Copilot questions and agent requests go straight to IT | A single point of failure. IT becomes the bottleneck to adoption. | IT burnout, slower adoption, governance shortcuts. | High | Tiered support (section 3.4): self-help, champions, IT, then Notify (advisory). Agent request intake form. Extend the existing IT Help Desk agent with a Copilot FAQ. | IT Lead, Notify |

**Not yet observed but we would test (agentic security):** the Civil Files agent should get a permission test (a user without access to a matter asks about it) and a prompt-injection test. Inbound documents from opposing parties can contain hidden instructions. Read-only, retrieval-only agents limit the damage, so we'd keep client-data agents action-free in this phase. Separately, check where the tenant's data is stored, and whether any client contracts set data-residency requirements.

---

# 3. Solution architecture and delivery approach

## 3.1 Design principles

1. **The firm keeps the keys.** No Notify admin accounts, no GDAP or delegated admin, no privileged guest accounts. IT carries out every configuration step.
2. **Governance follows the matter.** Client data lives in SharePoint matter or practice sites that carry the firm's permissions, ethical walls, retention and legal holds. Agents only see what the matter team sees.
3. **Draft, don't act.** In this phase agents retrieve and draft. Anything that sends, files or changes client-facing material needs a human to approve it.
4. **Correct the messages before scaling the tools.** Trust is the adoption currency in a firm of 40 people.
5. **Measure Meridian, not the market.** ROI claims come from the firm's own baseline.

## 3.2 Governance controls (baseline, achievable on E3 or Business Premium; E5 extras marked)

| Control area | Control | Phase |
|---|---|---|
| Policy | Interim AI Use Standard (Appendix A), then full AI policy. Client-disclosure clause for engagement letters. | 1 |
| Licensing | Group-based Copilot licence assignment. Published "who has what" list. Monthly licence review. | 1 |
| Data exposure | Oversharing review of SharePoint and OneDrive before wider rollout ("Everyone except external users" groups, org-wide links). Restricted Content Discovery on sensitive sites (partners, HR, finance). Sensitivity labels for *Client Confidential* and *Privileged* (auto-labelling needs E5). | 1–2 |
| Records | Copilot interaction retention policy set deliberately. Audit logging confirmed on. eDiscovery roles limited to named people. | 1 |
| Meetings | Teams meeting policy and templates for client meetings: transcription off by default, Copilot "only during the meeting" available, consent wording in invites. | 1 |
| Shadow AI | Public AI and prompt sites listed as not approved. If licensed: Defender for Cloud Apps discovery and blocking, Purview DSPM for AI (E5). | 1–2 |
| Agents | Agent register. Three-tier agent model (3.3). Maker group. Copilot Studio environment with DLP. Agent security test pack (permissions, prompt injection, stale data). Quarterly review. | 1–3 |
| Monitoring | Copilot Dashboard (Viva Insights) for adoption. Monthly governance report to partners (one page). | 2–3 |

## 3.3 Agent model

| Tier | Who builds | Data allowed | Approval | Examples |
|---|---|---|---|---|
| **1 – Personal** | Any licensed user (Agent Builder) | No client data. Own non-client files, public or firm-wide reference material. | None. Guidance only. | Drafting tone helper, time-entry narrative helper |
| **2 – Team** | Champions in the maker group | Practice-site content the whole team can already access | Champion and IT register it | Precedents and clause finder, practice-area FAQ |
| **3 – Firm and matter** | IT with Notify design support | Matter sites, case-system exports, client data | IT Lead plus the practice partner. Security test pack passed. | Civil Files agent v2, matter status agent, IT Help Desk agent |

The existing **IT Help Desk agent** is extended in Phase 2 with a Copilot FAQ and the "does / doesn't" guide. That makes it the first line of support (3.4). The **Civil Files agent** moves to Tier 3. Its export folder's permissions are aligned to matter teams and it passes the test pack.

**Reference architecture (described):** users reach Copilot in Outlook, Teams and Word. Copilot grounds answers through Microsoft Graph and the semantic index, limited to the user's own permissions. Tier 2 and 3 agents (Copilot Studio) point only at SharePoint practice or matter sites and the controlled export library. Sensitivity labels and retention apply at the site and document level. Purview Audit and eDiscovery capture interactions. The legacy case system feeds the export library on a documented schedule today; a Copilot connector from the in-house EMS replaces this later (out of scope). Nothing in the path leaves the tenant except Microsoft's own Copilot service processing.

## 3.4 Training, adoption and support

**Support model (to take the load off IT):**
- **Level 0, self-help:** prompt library, "does / doesn't" guide, IT Help Desk agent with Copilot FAQ.
- **Level 1, champions:** one per practice group plus one bilingual champion in the regional office (builds on the existing early-adopter champion). Two hours a week, recognised by the partners.
- **Level 2, IT:** licensing, access and agent registration.
- **Level 3, Notify:** advisory office hours, runbooks, agent design reviews. We are never in the tenant.
- **Intake:** Microsoft Forms or Lists for agent requests, triaged weekly by IT and champions.

**Curriculum** (hands-on, 60 minutes each, using synthetic matter data so no real client content ever reaches the training room):

| Module | Audience | Content |
|---|---|---|
| Copilot safely in a law firm | Everyone (HQ, plus a separate FR/EN session for the regional office) | How retrieval works and why summaries miss things, what is retained and discoverable, recording and transcript rules, verification, the AI Use Standard |
| Litigation workflows | Litigators | Chronologies from bundles, correspondence summaries, scoped mailbox digests, first-draft letters, citation verification discipline |
| Commercial workflows | Commercial team | Clause comparison, first-pass review against precedents, term-sheet summaries, Excel analysis |
| Partner briefing (30 min) | Partners | Risk, supervision duties, reading the governance report, what to sponsor |
| Support and finance | PAs, finance, admin | Outlook and Teams productivity, minutes from internal meetings, Excel |
| Champion and maker bootcamp (2 × 90 min) | Champions | Agent Builder, the tier model, the register, the security test pack, how to triage requests |

**Adoption mechanics:** fortnightly 30-minute "Copilot clinic" (alternating offices), a monthly win shared by a partner, and the firm's own prompt library growing from real use.

## 3.5 Measuring value

Baseline five workflows in week 2 and re-measure at day 60 and day 90: (1) correspondence summary for a matter, (2) first draft of a standard letter, (3) meeting notes for internal meetings, (4) clause comparison, (5) matter status update. Combine time samples from champions with Copilot Dashboard usage data. We report hours saved per workflow per month for Meridian only, plus quality notes (rework needed and errors caught at review).

## 3.6 How we deliver with zero admin access

| Mechanism | How it works |
|---|---|
| **"You drive, we navigate"** | IT shares its screen on Teams, keeps control and runs each change while we guide. We never take control. |
| **Runbooks** | Step-by-step guides with screenshots for each control. PowerShell or admin-centre steps written for IT to review, then run. Each has a rollback step. |
| **Reports, not access** | IT runs the read-only reports (licences, oversharing, Copilot readiness, audit status) and shares only the summaries. These are configuration data, never client content. |
| **Our own build environment** | We build and test agent templates, test packs and training material in Notify's own Microsoft 365 test tenant with synthetic data. We hand them over as Copilot Studio solution files or documented specs for IT to import. |
| **No client content to Notify** | We don't need to see matters. Where examples are needed, the firm sanitises them, or we use synthetic data. |

This also suits the small IT team. IT's time is spent making decisions and clicking "apply", not researching. We estimate **roughly half a day a week of IT Lead time** during Phases 1–2.

## 3.7 Roadmap (built on the IT Lead's own 30/60/90 plan)

| Phase | Timing | Outcomes |
|---|---|---|
| **0 · Discovery and validation** | Week 0–1 | Pre-work checks done (Artefact 5). Interviews: 2 sponsoring partners, IT Lead, champion, Senior Litigation Associate, 2 regional office staff. Readiness scores re-validated. Plan agreed. |
| **1 · Stabilise and govern** | Days 1–30 | Staff clarification sent. Licences assigned and published. Interim AI Use Standard signed (by week 2). Meeting and transcription policy live. Prompt site replaced by prompt library v1. Agent pause and tier model published. Oversharing review done. Retention, audit and eDiscovery confirmed. Champions appointed. Regional office FR/EN session delivered. |
| **2 · Enable and adopt** | Days 31–60 | Role-based training delivered. Mailbox digest fix rolled out. Maker group and environment with DLP. Agent register live. OneDrive client-data agents migrated to SharePoint or retired. Help Desk agent extended. Baseline measured. Full AI policy signed. |
| **3 · Scale and measure** | Days 61–90 | 2–3 Tier 3 agents hardened or built (Civil Files v2, precedents or knowledge agent, matter status agent), each passing the security test pack. Cowork enabled for a controlled group. Day-90 value report. Handover pack. Decision on an ongoing retainer. |

**Milestone gates:** we don't move to Phase 2 until the AI Use Standard is signed and licences are clean. Tier 3 agents don't go live until the security test pack passes.

---

# 4. Commercial and scoping model

## 4.1 Packages

| Package | Scope | Effort (Notify person-days) | Duration | Indicative fee* |
|---|---|---|---|---|
| **A · Discovery and readiness validation** | Pre-work review, 7 interviews, validated gap scores, final plan | 5 | 1–2 weeks | USD 2,250 |
| **B · Stabilise and govern** | Staff comms, interim AI Use Standard draft, 8 control runbooks, guided sessions with IT, oversharing review, champion set-up | 12 | Days 1–30 | USD 5,400 |
| **C · Enable and adopt** | 6 training modules (including the FR/EN regional session), prompt library, mailbox digest fix, maker environment and register, full AI policy draft, baseline measurement | 15 | Days 31–60 | USD 6,750 |
| **D · Governed agents and value report** | Design and test pack for up to 3 Tier 3 agents, Cowork controlled rollout, day-90 value report, handover | 13 | Days 61–90 | USD 5,850 |
| **Total, Phases 0–3** | | **45 person-days** | **~13 weeks** | **USD 20,250** |
| **E · Adoption retainer (optional)** | Fortnightly clinics, champion support, quarterly agent and governance review, up to 3 days a month | 3 per month | Monthly, 3-month minimum | USD 1,350 per month |

\*Indicative only, at an illustrative blended rate of USD 450 per person-day. Final pricing to be set by PARL as contracting partner. It excludes VAT, Microsoft licences and travel to the regional office (expenses at cost, pre-approved).

**Structure:** fixed fee per package, invoiced at each phase gate, so the firm can stop after any phase. Package A can be bought alone. B–D are best bought together, because B's governance gates C and D. Change requests are quoted in person-days.

## 4.2 Effort assumptions

- **Firm commitments:** IT Lead about half a day a week in Phases 1–2. Partner sponsor 1 hour a fortnight. Champions 2 hours a week. Licences assigned by the end of week 1 of Phase 1.
- **Team:** Notify works through the three named delivery staff. Each package has one accountable lead: Lee (A, D), Gabby (B), Mark (C).
- Training is delivered remotely by default. One on-site day at HQ is included in C. The regional office session is remote unless travel is approved.

## 4.3 Out of scope

- Any admin or privileged access to the firm's tenant, and any configuration carried out by Notify.
- Building, integrating or migrating the in-house EMS or the legacy case system. Advisory input on EMS API design only.
- Full SharePoint restructuring. We supply the matter and practice site model and templates; the firm's IT carries it out.
- Licence procurement or resale (advisory only).
- Legal advice. Notify drafts policy wording; the firm's partners and counsel or DPO approve it against their professional and data protection obligations.
- Pro-code or Azure AI Foundry development, third-party AI tools, and scanning or document-remediation projects.
- Guaranteed time-saving figures. We commit to measuring, not to a number.
- 24/7 or production support for agents after handover (available under retainer E).

## 4.4 Risks and mitigations

| Risk | Mitigation |
|---|---|
| Licences delayed | Phase 1 gate. Non-licence items (policy, comms, oversharing) run in parallel. |
| IT Lead availability | Runbooks are designed to be done in short sessions. The champion takes on Level 1 support. |
| Partner sign-off on the policy slips | The two-page interim standard is designed to be signable in one meeting. |
| Oversharing found to be extensive | Restricted Content Discovery as a stopgap. Remediation scoped as a change request. |

## 4.5 Team

| Name | Role on this engagement |
|---|---|
| Lee Mwangi, CTO | Engagement lead. Agent architecture, Cowork and agent security, partner briefings |
| Gabriel (Gabby) | Microsoft 365 and Azure configuration runbooks: licensing, Purview, SharePoint, Teams, Power Platform |
| Mark | Knowledge architecture (matter and practice sites, retrieval quality), training content, measurement |
| Gloria Nyambura | Account and client relationship, scheduling, commercial |

## 4.6 Certification plan (stated honestly)

The team does not currently hold Microsoft certifications. We are closing this gap in step with the engagement. Planned exams (dates to be confirmed by the team before sending):

- **AB-730 AI Business Professional:** all three delivery staff.
- **AB-100 Agentic AI Business Solutions Architect:** Lee. Requires an associate certification first.
- **SC-401 Information Security Administrator (Purview):** Gabby.
- **MS-102 Microsoft 365 Administrator:** Gabby or Mark.

We would be glad to have PARL review progress at each phase gate.

---

# 5. Pre-work checklist and clarifying questions

## 5.1 Checks IT can run itself in week 0 (we supply the guide; IT shares summaries only)

1. Licence report: who holds Microsoft 365 Copilot, Copilot Chat only, Copilot Studio, and which base SKU (Business Premium, E3 or E5).
2. Status of the trial that lapsed, and the expected date for paid seats.
3. Copilot readiness and optimisation reports in the Microsoft 365 admin centre.
4. SharePoint oversharing and data access governance reports. Count of sites using "Everyone except external users" and org-wide sharing links.
5. Is Purview audit on? Are any retention policies applied to Copilot interactions today?
6. Teams meeting policies: recording and transcription defaults, Copilot meeting setting.
7. Power Platform: who can create in the default environment, any DLP policies, list of existing Copilot Studio agents and their owners.
8. Sensitivity labels: are any published, and are they in use?
9. Tenant data location (admin centre, Org settings, Data location).
10. Cowork and agent settings in the admin centre: which users are enabled.
11. List of agents in use today, including personal OneDrive-grounded ones, and who built them.
12. The legacy case system export: what is exported, how often, who can access the folder.

## 5.2 Questions for the firm

**Sponsors and scope**
1. Which two partners sponsor this, and who signs policy?
2. What does "success" at 90 days look like for the partners: adoption, specific workflows, risk posture?
3. Is there a budget envelope and a decision date?

**Legal and regulatory**
4. Which jurisdictions do the two offices operate in, and who is the data protection officer or responsible person?
5. Do any client engagement letters or outside-counsel guidelines restrict AI use, require disclosure or set data residency? (Banks and telecoms clients often do.)
6. How are ethical walls and conflicts managed today, and does SharePoint enforce them?
7. Is there a current litigation hold or regulatory matter that affects retention settings?

**Technical**
8. Is SharePoint organised by client and matter, or by department? How far along is the restructuring?
9. What is the plan and timeline for the in-house EMS, and will it expose an API?
10. Which devices are used (including personal mobiles for dictation)? Is Intune or other device management in place?

**People and adoption**
11. Who in the regional office could be the bilingual champion? Does the firm want training materials in French as well as delivery?
12. How much time can champions realistically give, and will partners recognise it?
13. Can the Senior Litigation Associate be an early tester for the mailbox fix?

**Constraints**
14. Does "no remote admin access" also exclude guided screen-share sessions? (We assume screen-share where IT drives is acceptable.)
15. Can Notify receive configuration reports (no client content)? Under what NDA?

## 5.3 Questions for PARL before submission to the client

1. Is PARL the contracting party, and what partner rate should replace our illustrative rate?
2. Does PARL hold a Microsoft partner designation that this engagement should run under?
3. Is there already a relationship with the IT Lead that should shape who sends Artefact 1?

---

# Appendix A — Interim AI Use Standard (draft for partner sign-off)

**Meridian Legal LLP — Interim AI Use Standard v0.9** · Applies to all partners, staff and contractors in both offices · In force from signature until replaced by the full AI Policy (target: [date, within 30 days])

1. **Approved tools.** Only Microsoft 365 Copilot, Copilot Chat signed in with your firm account, and agents in the firm's agent register may be used with firm or client information. Public AI tools, browser extensions and prompt websites must not be used with any firm or client information, including names, matter details or strategy.
2. **You are responsible for the output.** AI drafts; you decide and sign off. Check every fact, citation, figure and quotation against the source before relying on it or sending it. Never file or send AI output to a court, regulator or client without reviewing it.
3. **Records.** Copilot prompts and responses are firm records. They are retained under firm policy and may be searched for compliance or legal purposes. Write them as you would a work email.
4. **Meetings.** Recording and transcription of client meetings need the client's agreement. If a client declines recording, transcription is also off unless they agree separately. Copilot may be used "only during the meeting" where permitted.
5. **Agents.** Personal agents may only use your own non-client material. Agents using client or matter data must be registered with IT and approved by the responsible partner before use. Do not ground agents in personal OneDrive folders containing client data.
6. **Actions.** AI tools must not send, file or share client-facing material without a person reviewing it first.
7. **Clients.** Follow any client instructions restricting AI use. If unsure whether a client permits AI on their matter, ask the responsible partner.
8. **Confidentiality and privilege.** Existing confidentiality, privilege and data protection obligations apply in full to AI use. Report any suspected exposure to IT and the [DPO or responsible partner] immediately.
9. **Help.** Champions: [names]. IT Help Desk agent. Agent requests: [form link].

Signed: ______________ (Senior Partner) ______________ (Senior Partner) Date: ________

*Draft prepared by Notify Labs for the firm's review. It is not legal advice; the firm's counsel and DPO should confirm it against applicable law and professional rules.*

---

# Appendix B — Fixing the missing emails in daily summaries

**Why it happens:** Copilot doesn't read the whole mailbox. It retrieves a selection of the items most relevant to the prompt, and the answer is built from that selection. A broad "summarise my emails today" competes with a large mailbox, so items get left out. This isn't the user doing it wrong, and it isn't a fault. It's how retrieval works.

**Better prompts (improves results, doesn't guarantee completeness):**
- Narrow the window: *"Summarise emails I received between 7am and 12pm today that need a reply from me."*
- Narrow the source: *"Summarise today's emails from [opposing counsel's domain] and the court registry."*
- Ask for the list first, then the summary: *"List every email in my inbox received since 6pm yesterday, with sender and subject, then group them by matter."* Then check the count against the inbox.
- Use **Summarise** on individual long threads in Outlook instead of mailbox-wide prompts.

**For a guaranteed-complete digest (Phase 2):** a scheduled flow, built by IT from our runbook in the firm's tenant using the Outlook connector. It lists *every* message received in the last 24 hours (a deterministic list, not a search), groups them by sender or matter, and asks the AI to summarise each group. It sends the digest with a message count at the top so the reader can see that nothing was skipped. Court and opposing-counsel senders are always listed in full and never summarised away. The flow runs under the user's own permissions, and data stays in the tenant.

**Message for the associate:** "You were right that something was off. It wasn't your prompting alone. Here's why, and here's a version you can rely on."
