# Marketplace listing: improved copy for Ticket Contracts (draft, not submitted)

Draft only. The Marketplace listing (app 2799016987) was already submitted for review on
26 Nov 2026 (review ticket ECOHELP-190507). This file is improved listing copy for a later
version update. Nothing here has been entered on the live listing, and nothing should be
resubmitted without Alex's own go.

Aligned with the app on `main` (production 2.2.0): no self-test web trigger, `app.rovo`
metadata present, Rovo agent "Ticket Intake", five actions also exposed as MCP tools, issue
panel, admin page, issue-created scan, and the Teamwork Graph provenance connector.

Character limits are from Atlassian's
[Building your presence on Marketplace](https://developer.atlassian.com/platform/marketplace/building-your-presence-on-marketplace/)
page (checked 9 Dec 2026). Counts below were measured with a script.

## Listing name

**Ticket Contracts**

## Partner / publisher

**NightMoose** (public partner name, 40-character limit)

## Tagline (130 characters or less)

Agents read context. Who checks what they write? Ticket Contracts checks every field an agent writes to a Jira ticket.

## Summary (250 characters or less, shown in Marketplace search)

Contract, grounding and personal-data checks on every structured field an AI agent proposes for a Jira support ticket. Values the ticket never stated are held for a person to review, and personal data is masked before a passing write lands.

## Highlights (exactly three)

### 1. Title: Hold values the ticket never said

Summary: IDs, order references and amounts must appear in the ticket text. An invented or prompt-injected value is held with the reason shown on the work item, and nothing is written until a person releases or rejects it.

Screenshot: `v220-highlight-1-held-1840x900.png` and `v220-highlight-1-held-580x330.png`

Caption: SUP-9: the agent proposed a 900 USD refund that is not in the ticket. Ticket Contracts held it, so nothing was written. A person can release the passing fields or reject.

### 2. Title: Mask personal data before it lands

Summary: Email addresses, phone numbers, payment card numbers and IBANs found in free-text fields are masked before a passing proposal is written, and raw values are not kept in the app's decision records.

Screenshot: `v220-highlight-2-masked-1840x900.png` and `v220-highlight-2-masked-580x330.png`

Caption: SUP-10: a clean proposal was written. The banner shows the ticket contains email, card and phone details, and the evidence snippets show them masked.

### 3. Title: Explain every decision

Summary: The issue panel shows what was written or held and why, with the ticket text that was checked. The same reasons are relayed by the Rovo agent and by MCP clients, and each decision is recorded in Teamwork Graph.

Screenshot: `v220-highlight-3-explain-1840x900.png` and `v220-highlight-3-explain-580x330.png`

Caption: SUP-9: the held banner names the failed grounding check, the evidence shows what the ticket says, and "Other tickets from this reporter" is read from Teamwork Graph.

## More details (1000 characters or less)

One checked write path for structured fields AI agents put on Jira support tickets.

- Contract check: types, allowed values, patterns, ranges and required fields, using a ContractGate data contract admins can edit.
- Grounding check: every ID, order reference and amount must appear in the ticket text. Invented or injected values are held.
- Personal-data masking: emails, phone numbers, cards and IBANs in free-text fields are masked before a passing write.
- Read first: the Ticket Intake agent in Rovo Chat and MCP clients must read the ticket through Ticket Contracts before proposing.
- Human review: held proposals wait on the issue panel and the admin page, where a person releases the passing fields or rejects them.
- Provenance: each decision is recorded and written to Teamwork Graph as a document linked to the work item, with no field values or personal data.

The checks are plain TypeScript in Forge functions, with no Forge LLM calls and no Forge Containers.

## Links

All checked on 9 Dec 2026.

| Listing field | URL | Status |
|---|---|---|
| Documentation | https://github.com/nightmoose/ticket-contracts (README, docs/judge-setup.md) | exists, public repo, HTTP 200 |
| Support | https://github.com/nightmoose/ticket-contracts/issues | exists, HTTP 200 |
| Privacy policy | https://github.com/nightmoose/ticket-contracts/blob/main/docs/privacy.md | exists, HTTP 200, but the file is titled "draft, not published"; Alex decides whether this counts as the hosted policy URL |
| Partner website | https://nightmoose.com | exists, HTTP 200 |

https://nightmoose.com/privacy and https://nightmoose.com/support return 404, so they are not used.

## Categories (suggested)

From the Marketplace category list (public API, 9 Dec 2026):

- IT & helpdesk
- Security
- Admin tools

## Privacy and data notes (for the Privacy & Security tab)

Matches `docs/privacy.md` and the manifest on `main`:

- End-user data is not stored or processed outside Atlassian products and services. The manifest declares no remote backends.
- Storage: accepted fields in a Jira work item property; decision records, the admin-edited contract and scan notes in Forge Key-Value Store; provenance documents in Teamwork Graph.
- Logs: work item keys, decision ids and short status lines only. No ticket text, field values or personal data.
- No third-party sharing. Outside agents reach the checks only through Atlassian's MCP server.
- Data residency: data stays in Atlassian products and services that support data residency.
- Uninstall removes the app's Forge storage. Issue properties stay on the work item until deleted. Disconnecting the Teamwork Graph connector deletes the ingested documents.

## Screenshots in this folder

See the "Production screenshots from the demo recordings" section of [README.md](README.md).
