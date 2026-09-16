# Statement of Work — Deer Connection Support

---

## Document control

| Field | Value |
| --- | --- |
| Document | Statement of Work (SOW) — Deer Connection Support |
| Product | Deer Connection / Deer Connect |
| Engagement | Time & Materials (T&M) support and maintenance |
| Provider | Fresh Roots Consulting, LLC |
| Customer | Mi-Insights Consulting |
| Customer contact | Anna Mitterling · anna@miinsightsconsultingllc.com · 517-614-2507 |
| Effective Date / Start Date | August 15, 2026 |
| End Date (initial term) | July 31, 2027 |
| Rate | $150.00 USD per hour |
| Billing | Monthly — invoice on the 15th for effort from the prior 15th through the 14th |
| Payment terms | Net 30 |
| Renewal | Optional 24-month extension by mutual email agreement |
| Related SOW | Statement of Work — Deer Connection Phase One POV (development and Production Deployment) |

---

## 1. Parties

This Statement of Work (“SOW”) is entered into as of the Effective Date by and between:

- **Provider:** Fresh Roots Consulting, LLC (“Provider”)
- **Customer:** Mi-Insights Consulting (“Customer”)

Provider and Customer may each be referred to as a “Party” and together as the “Parties.”

---

## 2. Purpose

Provider will provide **ongoing support, maintenance, defect triage, and operational assistance** for the **Deer Connection** hosted website application (also referred to as Deer Connect) after Production Deployment under the separate Phase One POV SOW.

This SOW is a **Time & Materials (T&M) support engagement**. It is **not** a fixed-fee development engagement, a recurring SaaS subscription Order Form, or a formal uptime SLA. Work under this SOW is billed hourly as described in Section 8.

This document is the separate T&M support contract contemplated by Section 9 of the Phase One POV SOW.

---

## 3. Definitions

| Term | Meaning |
| --- | --- |
| **Phase One POV SOW** | The Statement of Work — Deer Connection Phase One POV between the Parties, covering Phase One application development, Production Deployment, and related intellectual property assignment. |
| **Production Deployment** | The application is available at the agreed production URL (for example `https://deerconnect.miinsightsconsultingllc.com` or another URL agreed in writing by the Parties), as defined in the Phase One POV SOW. |
| **Support Services** | The billable work described in Section 5. |
| **Billable Time** | Time Provider spends performing Support Services, tracked in increments of one-quarter (0.25) hour. |
| **Billing Period** | The 15th day of a month through the 14th day of the following month. |
| **Production** | The Customer-accessible production environment of the Deer Connection hosted website application at the agreed production URL. |

---

## 4. High-level summary of the application

Deer Connection is a Michigan-focused hosted **website application** that connects **landowners**, **hunters**, and **venison recipients** for private-land hunting access, hunt and scout coordination, and venison donation logistics. It helps address rising deer populations and limited hunter access by matching landowners who need herd management with hunters seeking land, while supporting a pathway for harvested venison to reach recipients.

**Value propositions**

- **Landowner-led control** — Landowners review hunter profiles, initiate landowner–hunter connections, and set property-level rules; hunters do not browse or request landowners for those connections.
- **Guided coordination** — Role-specific conversation prompts and workflows reduce miscommunication around access, scheduling, and donation logistics.
- **On-site event lifecycle** — Scout, hunt, and pickup events with approvals, check-in/out, reminders, and post-event reporting.
- **Venison donation pathway** — Landowner–recipient and hunter–recipient connections with pickup coordination and food-safety guidance.

**Delivery model**

- Hosted web application (browser-based) accessed via a production URL.
- End users access the site at no charge (no consumer checkout in the application).
- The platform is **technology-only**: Provider does not enforce hunting, food-safety, or wildlife law beyond in-product disclaimers and guidance; compliance and liability remain with users and applicable authorities.

**Access language:** web application, hosted site, browser access. Support under this SOW does **not** include app-store distribution or native mobile app listings.

---

## 5. Scope of support (in scope)

Provider will perform Support Services for the Production Deer Connection website application on a Time & Materials basis, including the following (unless noted otherwise).

### 5.1 Defect triage and bug fixes

- Investigation and remediation of defects in existing Phase One capabilities as delivered under the Phase One POV SOW
- Triage of Customer-reported issues affecting Production operation
- Reasonable regression checks related to fixes delivered under this SOW

### 5.2 Operational assistance

- Assistance with deployment configuration, environment variables, and related Production setup
- Domain/DNS coordination with Customer as needed for continued Production access
- Triage of issues involving third-party providers (for example Vercel, Supabase, SendGrid, optional LLM provider)

### 5.3 Configuration and content

- Minor configuration changes within existing product surfaces
- FAQ and similar content updates performed via Provider processes and backend tooling (no Customer-facing admin console is included)

### 5.4 Monitoring and incident response

- Best-effort monitoring awareness and incident response during business hours defined in Section 5.5
- Coordination with Customer and third-party providers to restore or stabilize Production where reasonably within Provider’s control

### 5.5 Service hours and response

- Support Services will be provided **Monday through Friday**, **9:00 a.m. to 5:00 p.m. Eastern Time**, excluding holidays
- Provider’s target response to Customer requests is the **next business day**
- These targets are **best-effort** and do **not** constitute a formal uptime SLA or severity/response matrix

Customer may designate primary and backup contacts for support requests.

---

## 6. Out of scope

The following are **not** included under this SOW and require a separate written agreement (change order, SOW amendment, or future SOW):

- New feature development beyond minor fixes and configuration within existing Phase One capabilities
- Native iOS/Android shells and/or Apple App Store / Google Play listing and store maintenance
- In-app payments or consumer checkout
- In-app insurance quoting or purchase
- Downloadable hunting license agreement workflow as a managed in-product document process
- In-app platform administration console
- Geographic expansion beyond Phase One pilot assumptions (for example additional counties/programs)
- Formal uptime SLAs or guaranteed severity / response commitments
- Connection-based SaaS packaging, Monthly Billable Connections (MBC) billing, or recurring platform subscription fees
- Custom integrations, reporting exports beyond existing product surfaces, or dedicated Customer admin tooling
- FAQ content campaigns or program-specific content authoring at scale
- On-site travel (unless separately agreed in writing)

Net-new development or material scope expansion requires a **written change order or separate SOW** as described in Section 9.

---

## 7. Assumptions

1. **Customer role.** Customer is the sponsoring / operating organization for Deer Connection. End users access the website application at no charge; there is no consumer checkout in the application.
2. **Application ownership.** Customer owns the Phase One Deer Connection application pursuant to the Phase One POV SOW (upon Production Deployment and payment of amounts due under that SOW). This SOW covers post-deployment Support Services only; it does not re-sell or re-assign ownership of the application.
3. **Hosting.** The application is hosted on infrastructure appropriate for Phase One (typically Vercel for the web application; Supabase for auth, database, storage, and realtime; SendGrid for transactional email; optional LLM provider for FAQ rephrase when enabled). Primary access is via the production web URL. Customer will provide or approve domain/DNS and related access as needed for Support Services.
4. **Web-only base distribution.** Deer Connection is browser access to the hosted website application. Responsive layout on mobile browsers is in scope for support of existing capabilities; native app packaging is not.
5. **Customer inputs.** Customer provides timely contacts, access credentials (as needed), communications/branding inputs as needed, and accepts a Michigan-centric county/township location model unless expansion is ordered under a separate agreement.
6. **Eligibility and compliance.** Users must be 18+. Customer does not expect Provider to enforce hunting, wildlife, or food-safety law beyond platform disclaimers and educational guidance.
7. **No in-app admin console.** FAQ content changes and similar operations are performed via Provider processes and backend tooling, not a Customer-facing admin UI, unless separately ordered.
8. **Third-party dependencies.** Availability of auth email (SMTP), SendGrid, hosting/CDN, and related providers is required. Outages or policy changes at those providers may affect service and are outside Provider’s sole control.
9. **Geography and time.** Default geography and event timezone assumptions are Michigan / `America/Detroit` (including Kent County pilot assumptions unless otherwise agreed in writing).
10. **Best-effort support.** Support under this SOW is best-effort during the service hours in Section 5.5 and is not a formal uptime or availability SLA.

---

## 8. Fees and payment

### 8.1 Hourly rate

Provider’s rate for Support Services under this SOW is **$150.00 (one hundred fifty dollars) USD per hour**. There is no monthly hour or dollar cap; all Billable Time for approved Support Services is invoiced at the rate above.

### 8.2 Billing cycle

| Item | Detail |
| --- | --- |
| Billing Period | 15th day of a month through the 14th day of the following month |
| Invoice date | 15th day of the month in which the Billing Period ends |
| Invoice covers | Billable Time for Support Services performed during the prior Billing Period |
| Amount due | Hours × $150.00 |

Provider will track Billable Time and will include on each invoice: the Billing Period date range, a summary of hours by category or activity, the hourly rate, and the total amount due.

**Example:** Support Services performed August 15 through September 14, 2026 are invoiced on **September 15, 2026**. Support Services performed July 15 through July 31, 2027 (final days of the initial term, if any) are invoiced on **August 15, 2027**.

### 8.3 Payment terms

- **Payment terms:** Net 30 from invoice date
- **Currency:** USD
- **Taxes:** Fees are exclusive of applicable taxes. Customer is responsible for applicable sales, use, and similar transaction taxes, excluding taxes on Provider’s net income.
- Undisputed amounts remain due per payment terms. Customer should notify Provider of invoice disputes within 15 days of invoice date with reasonable detail.

---

## 9. Change control

Work outside the Support Services scope in Section 5, or changes to assumptions in Section 7 that materially increase effort (including net-new feature development), requires a **written change order or SOW amendment** (email confirmation acceptable if both Parties clearly agree) stating estimated hours or fees, timeline impact, and revised deliverables. Provider is not obligated to perform out-of-scope work without such agreement.

---

## 10. Intellectual property

1. **Application ownership.** Ownership of the Phase One Deer Connection application is governed by the Phase One POV SOW. Upon completion of that SOW as defined therein, Customer holds right, title, and interest in the delivered application as assigned under that SOW.
2. **Support work product.** Fixes, configurations, and related work product created under this SOW for Customer’s Deer Connection application are incorporated into the Customer-owned application and belong to Customer, subject to Provider Background IP below.
3. **Provider background IP.** Provider retains all rights in its pre-existing materials, methods, tools, frameworks, and intellectual property (collectively, “Provider Background IP”). To the extent Provider Background IP is embodied in Support Services deliverables, Customer receives a perpetual, royalty-free, non-exclusive license to use that Background IP solely as embodied in the Deer Connection application for Customer’s operation of Deer Connection.
4. **Customer materials.** Customer retains rights in Customer-provided branding, content, and data.
5. **Feedback.** Provider may use general feedback and know-how without restriction, provided Customer Confidential Information is not disclosed and Customer’s ownership of the application is not impaired.

---

## 11. Term, renewal, and termination

### 11.1 Initial term

This SOW is effective beginning **August 15, 2026** and continues through **July 31, 2027** (the “Initial Term”), unless earlier terminated as provided below.

### 11.2 Renewal

Either Party may propose renewal by email before the Initial Term ends. If both Parties confirm in writing (email sufficient), this SOW extends for an additional **twenty-four (24) months**, through **July 31, 2029** (the “Renewal Term”). Rate, scope, and other terms continue unchanged unless the Parties amend them in the renewal email exchange or a written amendment.

### 11.3 Termination

- **For convenience.** Either Party may terminate this SOW upon thirty (30) days’ prior written notice to the other Party.
- **For material breach.** Either Party may terminate this SOW for material breach uncured within a reasonable period after written notice.
- **Mutual agreement.** The Parties may terminate by mutual written agreement.

Termination does not relieve Customer of payment for Billable Time incurred through the effective termination date. Provisions that by their nature should survive (including fees owed, IP, and confidentiality if separately agreed) survive termination or expiration.

---

## 12. General

1. This SOW may be executed in counterparts (including electronic signature).  
2. If the Parties have a separate master services or consulting agreement, that agreement governs to the extent it conflicts with this SOW, except that **fees, payment terms, Support Services scope, and term** in this SOW control for this engagement.  
3. Fees, payment schedule, Phase One development scope, Production Deployment, and application ownership under the Phase One POV SOW remain governed by that SOW.  
4. This SOW becomes binding when signed by both Parties.

---

## 13. Signatures

**IN WITNESS WHEREOF**, the Parties have caused this SOW to be executed as of the Effective Date.

### Provider

**Fresh Roots Consulting, LLC**

| | |
| --- | --- |
| Signature | ________________________________ |
| Name | ________________________________ |
| Title | ________________________________ |
| Date | ________________________________ |

### Customer

**Mi-Insights Consulting**

| | |
| --- | --- |
| Signature | ________________________________ |
| Name | Anna Mitterling (or authorized signer) |
| Title | ________________________________ |
| Date | ________________________________ |

---

## Related documents

- **Statement of Work — Deer Connection Phase One POV** — fixed-fee Phase One application development, Production Deployment, and intellectual property assignment; Section 9 of that SOW contemplates this separate T&M support contract
- Change orders or future SOWs for net-new features beyond Phase One as-built scope and Support Services under Section 5
