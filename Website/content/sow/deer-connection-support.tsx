import type { SowBodyProps } from '@/lib/sow/types'
import { deerConnectionSupportMeta } from '@/content/sow/deer-connection-support-meta'

export { deerConnectionSupportMeta }

export function DeerConnectionSupportSowBody({
  effectiveDate,
  signerName,
  signerTitle,
  signatureImage,
  clientSignerDate,
}: SowBodyProps) {
  const meta = deerConnectionSupportMeta
  const contact = meta.customerContact!

  return (
    <>
      <h1>
        Fresh Roots Consulting
        <br />
        Statement of Work
        <br />
        Deer Connection Support
      </h1>

      <h2>Document control</h2>
      <div className="agreement-table-wrap">
        <table className="agreement-table">
          <tbody>
            <tr>
              <th>Field</th>
              <th>Value</th>
            </tr>
            <tr>
              <td>Document</td>
              <td>Statement of Work (SOW) — Deer Connection Support</td>
            </tr>
            <tr>
              <td>Product</td>
              <td>{meta.product}</td>
            </tr>
            <tr>
              <td>Engagement</td>
              <td>{meta.engagement}</td>
            </tr>
            <tr>
              <td>Provider</td>
              <td>{meta.provider}</td>
            </tr>
            <tr>
              <td>Customer</td>
              <td>{meta.customer}</td>
            </tr>
            <tr>
              <td>Customer contact</td>
              <td>
                {contact.name} · {contact.email} · {contact.phone}
              </td>
            </tr>
            <tr>
              <td>Effective Date / Start Date</td>
              <td>{effectiveDate}</td>
            </tr>
            <tr>
              <td>End Date (initial term)</td>
              <td>July 31, 2027</td>
            </tr>
            <tr>
              <td>Rate</td>
              <td>{meta.rate}</td>
            </tr>
            <tr>
              <td>Billing</td>
              <td>
                Monthly — invoice on the 15th for effort from the prior 15th through the 14th
              </td>
            </tr>
            <tr>
              <td>Payment terms</td>
              <td>Net 30</td>
            </tr>
            <tr>
              <td>Renewal</td>
              <td>Optional 24-month extension by mutual email agreement</td>
            </tr>
            <tr>
              <td>Related SOW</td>
              <td>
                Statement of Work — Deer Connection Phase One POV (development and Production
                Deployment)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>1. Parties</h2>
      <p>
        This Statement of Work (&quot;SOW&quot;) is entered into as of the Effective Date by and between:
      </p>
      <ul>
        <li>
          <strong>Provider:</strong> {meta.provider} (&quot;Provider&quot;)
        </li>
        <li>
          <strong>Customer:</strong> {meta.customer} (&quot;Customer&quot;)
        </li>
      </ul>
      <p>
        Provider and Customer may each be referred to as a &quot;Party&quot; and together as the
        &quot;Parties.&quot;
      </p>

      <h2>2. Purpose</h2>
      <p>
        Provider will provide <strong>ongoing support, maintenance, defect triage, and operational
        assistance</strong> for the <strong>Deer Connection</strong> hosted website application
        (also referred to as Deer Connect) after Production Deployment under the separate Phase One
        POV SOW.
      </p>
      <p>
        This SOW is a <strong>Time &amp; Materials (T&amp;M) support engagement</strong>. It is{' '}
        <strong>not</strong> a fixed-fee development engagement, a recurring SaaS subscription Order
        Form, or a formal uptime SLA. Work under this SOW is billed hourly as described in Section 8.
      </p>
      <p>
        This document is the separate T&amp;M support contract contemplated by Section 9 of the
        Phase One POV SOW.
      </p>

      <h2>3. Definitions</h2>
      <div className="agreement-table-wrap">
        <table className="agreement-table">
          <tbody>
            <tr>
              <th>Term</th>
              <th>Meaning</th>
            </tr>
            <tr>
              <td>
                <strong>Phase One POV SOW</strong>
              </td>
              <td>
                The Statement of Work — Deer Connection Phase One POV between the Parties, covering
                Phase One application development, Production Deployment, and related intellectual
                property assignment.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Production Deployment</strong>
              </td>
              <td>
                The application is available at the agreed production URL (for example{' '}
                <code>https://deerconnect.miinsightsconsultingllc.com</code> or another URL agreed
                in writing by the Parties), as defined in the Phase One POV SOW.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Support Services</strong>
              </td>
              <td>The billable work described in Section 5.</td>
            </tr>
            <tr>
              <td>
                <strong>Billable Time</strong>
              </td>
              <td>
                Time Provider spends performing Support Services, tracked in increments of
                one-quarter (0.25) hour.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Billing Period</strong>
              </td>
              <td>
                The 15th day of a month through the 14th day of the following month.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Production</strong>
              </td>
              <td>
                The Customer-accessible production environment of the Deer Connection hosted website
                application at the agreed production URL.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>4. High-level summary of the application</h2>
      <p>
        Deer Connection is a Michigan-focused hosted <strong>website application</strong> that
        connects <strong>landowners</strong>, <strong>hunters</strong>, and{' '}
        <strong>venison recipients</strong> for private-land hunting access, hunt and scout
        coordination, and venison donation logistics. It helps address rising deer populations and
        limited hunter access by matching landowners who need herd management with hunters seeking
        land, while supporting a pathway for harvested venison to reach recipients.
      </p>
      <p>
        <strong>Value propositions</strong>
      </p>
      <ul>
        <li>
          <strong>Landowner-led control</strong> — Landowners review hunter profiles, initiate
          landowner–hunter connections, and set property-level rules; hunters do not browse or
          request landowners for those connections.
        </li>
        <li>
          <strong>Guided coordination</strong> — Role-specific conversation prompts and workflows
          reduce miscommunication around access, scheduling, and donation logistics.
        </li>
        <li>
          <strong>On-site event lifecycle</strong> — Scout, hunt, and pickup events with
          approvals, check-in/out, reminders, and post-event reporting.
        </li>
        <li>
          <strong>Venison donation pathway</strong> — Landowner–recipient and hunter–recipient
          connections with pickup coordination and food-safety guidance.
        </li>
      </ul>
      <p>
        <strong>Delivery model</strong>
      </p>
      <ul>
        <li>Hosted web application (browser-based) accessed via a production URL.</li>
        <li>End users access the site at no charge (no consumer checkout in the application).</li>
        <li>
          The platform is <strong>technology-only</strong>: Provider does not enforce hunting,
          food-safety, or wildlife law beyond in-product disclaimers and guidance; compliance and
          liability remain with users and applicable authorities.
        </li>
      </ul>
      <p>
        <strong>Access language:</strong> web application, hosted site, browser access. Support
        under this SOW does <strong>not</strong> include app-store distribution or native mobile app
        listings.
      </p>

      <h2>5. Scope of support (in scope)</h2>
      <p>
        Provider will perform Support Services for the Production Deer Connection website
        application on a Time &amp; Materials basis, including the following (unless noted
        otherwise).
      </p>

      <h3>5.1 Defect triage and bug fixes</h3>
      <ul>
        <li>
          Investigation and remediation of defects in existing Phase One capabilities as delivered
          under the Phase One POV SOW
        </li>
        <li>Triage of Customer-reported issues affecting Production operation</li>
        <li>Reasonable regression checks related to fixes delivered under this SOW</li>
      </ul>

      <h3>5.2 Operational assistance</h3>
      <ul>
        <li>
          Assistance with deployment configuration, environment variables, and related Production
          setup
        </li>
        <li>
          Domain/DNS coordination with Customer as needed for continued Production access
        </li>
        <li>
          Triage of issues involving third-party providers (for example Vercel, Supabase, SendGrid,
          optional LLM provider)
        </li>
      </ul>

      <h3>5.3 Configuration and content</h3>
      <ul>
        <li>Minor configuration changes within existing product surfaces</li>
        <li>
          FAQ and similar content updates performed via Provider processes and backend tooling (no
          Customer-facing admin console is included)
        </li>
      </ul>

      <h3>5.4 Monitoring and incident response</h3>
      <ul>
        <li>
          Best-effort monitoring awareness and incident response during business hours defined in
          Section 5.5
        </li>
        <li>
          Coordination with Customer and third-party providers to restore or stabilize Production
          where reasonably within Provider&apos;s control
        </li>
      </ul>

      <h3>5.5 Service hours and response</h3>
      <ul>
        <li>
          Support Services will be provided <strong>Monday through Friday</strong>,{' '}
          <strong>9:00 a.m. to 5:00 p.m. Eastern Time</strong>, excluding holidays
        </li>
        <li>
          Provider&apos;s target response to Customer requests is the{' '}
          <strong>next business day</strong>
        </li>
        <li>
          These targets are <strong>best-effort</strong> and do <strong>not</strong> constitute a
          formal uptime SLA or severity/response matrix
        </li>
      </ul>
      <p>Customer may designate primary and backup contacts for support requests.</p>

      <h2>6. Out of scope</h2>
      <p>
        The following are <strong>not</strong> included under this SOW and require a separate
        written agreement (change order, SOW amendment, or future SOW):
      </p>
      <ul>
        <li>
          New feature development beyond minor fixes and configuration within existing Phase One
          capabilities
        </li>
        <li>
          Native iOS/Android shells and/or Apple App Store / Google Play listing and store
          maintenance
        </li>
        <li>In-app payments or consumer checkout</li>
        <li>In-app insurance quoting or purchase</li>
        <li>
          Downloadable hunting license agreement workflow as a managed in-product document process
        </li>
        <li>In-app platform administration console</li>
        <li>
          Geographic expansion beyond Phase One pilot assumptions (for example additional
          counties/programs)
        </li>
        <li>Formal uptime SLAs or guaranteed severity / response commitments</li>
        <li>
          Connection-based SaaS packaging, Monthly Billable Connections (MBC) billing, or recurring
          platform subscription fees
        </li>
        <li>
          Custom integrations, reporting exports beyond existing product surfaces, or dedicated
          Customer admin tooling
        </li>
        <li>FAQ content campaigns or program-specific content authoring at scale</li>
        <li>On-site travel (unless separately agreed in writing)</li>
      </ul>
      <p>
        Net-new development or material scope expansion requires a{' '}
        <strong>written change order or separate SOW</strong> as described in Section 9.
      </p>

      <h2>7. Assumptions</h2>
      <ol>
        <li>
          <strong>Customer role.</strong> Customer is the sponsoring / operating organization for
          Deer Connection. End users access the website application at no charge; there is no
          consumer checkout in the application.
        </li>
        <li>
          <strong>Application ownership.</strong> Customer owns the Phase One Deer Connection
          application pursuant to the Phase One POV SOW (upon Production Deployment and payment of
          amounts due under that SOW). This SOW covers post-deployment Support Services only; it
          does not re-sell or re-assign ownership of the application.
        </li>
        <li>
          <strong>Hosting.</strong> The application is hosted on infrastructure appropriate for
          Phase One (typically Vercel for the web application; Supabase for auth, database,
          storage, and realtime; SendGrid for transactional email; optional LLM provider for FAQ
          rephrase when enabled). Primary access is via the production web URL. Customer will
          provide or approve domain/DNS and related access as needed for Support Services.
        </li>
        <li>
          <strong>Web-only base distribution.</strong> Deer Connection is browser access to the
          hosted website application. Responsive layout on mobile browsers is in scope for support
          of existing capabilities; native app packaging is not.
        </li>
        <li>
          <strong>Customer inputs.</strong> Customer provides timely contacts, access credentials
          (as needed), communications/branding inputs as needed, and accepts a Michigan-centric
          county/township location model unless expansion is ordered under a separate agreement.
        </li>
        <li>
          <strong>Eligibility and compliance.</strong> Users must be 18+. Customer does not expect
          Provider to enforce hunting, wildlife, or food-safety law beyond platform disclaimers and
          educational guidance.
        </li>
        <li>
          <strong>No in-app admin console.</strong> FAQ content changes and similar operations are
          performed via Provider processes and backend tooling, not a Customer-facing admin UI,
          unless separately ordered.
        </li>
        <li>
          <strong>Third-party dependencies.</strong> Availability of auth email (SMTP), SendGrid,
          hosting/CDN, and related providers is required. Outages or policy changes at those
          providers may affect service and are outside Provider&apos;s sole control.
        </li>
        <li>
          <strong>Geography and time.</strong> Default geography and event timezone assumptions are
          Michigan / <code>America/Detroit</code> (including Kent County pilot assumptions unless
          otherwise agreed in writing).
        </li>
        <li>
          <strong>Best-effort support.</strong> Support under this SOW is best-effort during the
          service hours in Section 5.5 and is not a formal uptime or availability SLA.
        </li>
      </ol>

      <h2>8. Fees and payment</h2>
      <h3>8.1 Hourly rate</h3>
      <p>
        Provider&apos;s rate for Support Services under this SOW is{' '}
        <strong>$150.00 (one hundred fifty dollars) USD per hour</strong>. There is no monthly hour
        or dollar cap; all Billable Time for approved Support Services is invoiced at the rate above.
      </p>
      <h3>8.2 Billing cycle</h3>
      <div className="agreement-table-wrap">
        <table className="agreement-table">
          <tbody>
            <tr>
              <th>Item</th>
              <th>Detail</th>
            </tr>
            <tr>
              <td>Billing Period</td>
              <td>15th day of a month through the 14th day of the following month</td>
            </tr>
            <tr>
              <td>Invoice date</td>
              <td>15th day of the month in which the Billing Period ends</td>
            </tr>
            <tr>
              <td>Invoice covers</td>
              <td>
                Billable Time for Support Services performed during the prior Billing Period
              </td>
            </tr>
            <tr>
              <td>Amount due</td>
              <td>Hours × $150.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Provider will track Billable Time and will include on each invoice: the Billing Period date
        range, a summary of hours by category or activity, the hourly rate, and the total amount
        due.
      </p>
      <p>
        <strong>Example:</strong> Support Services performed August 15 through September 14, 2026
        are invoiced on <strong>September 15, 2026</strong>. Support Services performed July 15
        through July 31, 2027 (final days of the initial term, if any) are invoiced on{' '}
        <strong>August 15, 2027</strong>.
      </p>
      <h3>8.3 Payment terms</h3>
      <ul>
        <li>
          <strong>Payment terms:</strong> Net 30 from invoice date
        </li>
        <li>
          <strong>Currency:</strong> USD
        </li>
        <li>
          <strong>Taxes:</strong> Fees are exclusive of applicable taxes. Customer is responsible
          for applicable sales, use, and similar transaction taxes, excluding taxes on
          Provider&apos;s net income.
        </li>
        <li>
          Undisputed amounts remain due per payment terms. Customer should notify Provider of
          invoice disputes within 15 days of invoice date with reasonable detail.
        </li>
      </ul>

      <h2>9. Change control</h2>
      <p>
        Work outside the Support Services scope in Section 5, or changes to assumptions in Section 7
        that materially increase effort (including net-new feature development), requires a{' '}
        <strong>written change order or SOW amendment</strong> (email confirmation acceptable if
        both Parties clearly agree) stating estimated hours or fees, timeline impact, and revised
        deliverables. Provider is not obligated to perform out-of-scope work without such
        agreement.
      </p>

      <h2>10. Intellectual property</h2>
      <ol>
        <li>
          <strong>Application ownership.</strong> Ownership of the Phase One Deer Connection
          application is governed by the Phase One POV SOW. Upon completion of that SOW as defined
          therein, Customer holds right, title, and interest in the delivered application as
          assigned under that SOW.
        </li>
        <li>
          <strong>Support work product.</strong> Fixes, configurations, and related work product
          created under this SOW for Customer&apos;s Deer Connection application are incorporated
          into the Customer-owned application and belong to Customer, subject to Provider Background
          IP below.
        </li>
        <li>
          <strong>Provider background IP.</strong> Provider retains all rights in its pre-existing
          materials, methods, tools, frameworks, and intellectual property (collectively,{' '}
          &ldquo;Provider Background IP&rdquo;). To the extent Provider Background IP is embodied in
          Support Services deliverables, Customer receives a perpetual, royalty-free, non-exclusive
          license to use that Background IP solely as embodied in the Deer Connection application
          for Customer&apos;s operation of Deer Connection.
        </li>
        <li>
          <strong>Customer materials.</strong> Customer retains rights in Customer-provided
          branding, content, and data.
        </li>
        <li>
          <strong>Feedback.</strong> Provider may use general feedback and know-how without
          restriction, provided Customer Confidential Information is not disclosed and
          Customer&apos;s ownership of the application is not impaired.
        </li>
      </ol>

      <h2>11. Term, renewal, and termination</h2>
      <h3>11.1 Initial term</h3>
      <p>
        This SOW is effective beginning <strong>August 15, 2026</strong> and continues through{' '}
        <strong>July 31, 2027</strong> (the &ldquo;Initial Term&rdquo;), unless earlier terminated
        as provided below.
      </p>
      <h3>11.2 Renewal</h3>
      <p>
        Either Party may propose renewal by email before the Initial Term ends. If both Parties
        confirm in writing (email sufficient), this SOW extends for an additional{' '}
        <strong>twenty-four (24) months</strong>, through <strong>July 31, 2029</strong> (the
        &ldquo;Renewal Term&rdquo;). Rate, scope, and other terms continue unchanged unless the
        Parties amend them in the renewal email exchange or a written amendment.
      </p>
      <h3>11.3 Termination</h3>
      <ul>
        <li>
          <strong>For convenience.</strong> Either Party may terminate this SOW upon thirty (30)
          days&apos; prior written notice to the other Party.
        </li>
        <li>
          <strong>For material breach.</strong> Either Party may terminate this SOW for material
          breach uncured within a reasonable period after written notice.
        </li>
        <li>
          <strong>Mutual agreement.</strong> The Parties may terminate by mutual written agreement.
        </li>
      </ul>
      <p>
        Termination does not relieve Customer of payment for Billable Time incurred through the
        effective termination date. Provisions that by their nature should survive (including fees
        owed, IP, and confidentiality if separately agreed) survive termination or expiration.
      </p>

      <h2>12. General</h2>
      <ol>
        <li>This SOW may be executed in counterparts (including electronic signature).</li>
        <li>
          If the Parties have a separate master services or consulting agreement, that agreement
          governs to the extent it conflicts with this SOW, except that{' '}
          <strong>fees, payment terms, Support Services scope, and term</strong> in this SOW
          control for this engagement.
        </li>
        <li>
          Fees, payment schedule, Phase One development scope, Production Deployment, and
          application ownership under the Phase One POV SOW remain governed by that SOW.
        </li>
        <li>This SOW becomes binding when signed by both Parties.</li>
      </ol>

      <h2>13. Signatures</h2>
      <p>
        <strong>IN WITNESS WHEREOF</strong>, the Parties have caused this SOW to be executed as of
        the Effective Date.
      </p>

      <div className="agreement-signature">
        <table className="agreement-sig-table">
          <tbody>
            <tr>
              <td>
                <strong>Provider:</strong>
              </td>
              <td>{meta.provider}</td>
            </tr>
            <tr>
              <td>Name: __________________________</td>
              <td></td>
            </tr>
            <tr>
              <td>Title: __________________________</td>
              <td></td>
            </tr>
            <tr>
              <td>Signed: __________________________</td>
              <td>Date: __________</td>
            </tr>
            <tr>
              <td colSpan={2} style={{ height: '1.5em' }}></td>
            </tr>
            <tr>
              <td>
                <strong>Customer:</strong>
              </td>
              <td>{meta.customer}</td>
            </tr>
            <tr>
              <td>Name: {signerName.trim() || '__________________________'}</td>
              <td></td>
            </tr>
            <tr>
              <td>Title: {signerTitle.trim() || '__________________________'}</td>
              <td></td>
            </tr>
            <tr>
              <td>
                Signed:{' '}
                {signatureImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={signatureImage}
                    alt="Customer signature"
                    className="agreement-sig-image"
                  />
                ) : (
                  '__________________________'
                )}
              </td>
              <td>Date: {clientSignerDate}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Related documents</h2>
      <ul>
        <li>
          <strong>Statement of Work — Deer Connection Phase One POV</strong> — fixed-fee Phase One
          application development, Production Deployment, and intellectual property assignment;
          Section 9 of that SOW contemplates this separate T&amp;M support contract
        </li>
        <li>
          Change orders or future SOWs for net-new features beyond Phase One as-built scope and
          Support Services under Section 5
        </li>
      </ul>
    </>
  )
}
