# 1AGE Plus release

Public site 1age.plus uses the Page panel at 1age.page/identity/plus.html and the existing Page Identity API. No account tokens are sent to the outer site. The registration dialog runs inside the existing pillar bridge. Third-party cookie restrictions can prevent silent SSO. Use interactive sign-in or open the account panel separately.

## Access and reporting

Set PLUS_ADMIN_PROFILE_IDS to comma-separated approved Page profile UUIDs on the existing API. The allowlist is empty by default. Use the Studio administration section after signing in. Lookup accepts an exact handle, signature or order UUID. The dashboard reports Page profiles, not the number of unlinked realm accounts. Monthly counts are approximate aggregate events, not unique people. No user tracking cookies or customer identifiers are used in traffic metrics. Public event counts can be affected by bots. Payment totals come only from verified orders. Campaign codes can be configured in the admin panel. The Christmas cutoff is the exclusive instant 2027-02-01T08:00:00Z. Initial annual membership lasts twelve calendar months from fulfillment. A customer must separately authorize each renewal.

Public brand is 1AGE. Set PLUS_MERCHANT_DISPLAY only after confirming the legal merchant details and licensed activities. Configure PLUS_TERMS_URL, PLUS_PRIVACY_URL, PLUS_REFUNDS_URL, PLUS_RENEWAL_URL and PLUS_SUPPORT_URL using approved HTTPS locations. Do not infer coverage from the existing license. Do not advertise benefits until approved.

## Settlement gates

No production enable switch exists. Use only isolated non-production PostgreSQL and the shared Page identity test setup for Devnet. Run node build-provider.mjs, then node migrate.mjs. Test with PLUS_DEVNET=true, PLUS_DEVNET_WALLET and PLUS_DEVNET_ATA set to a dedicated test recipient and its initialized Devnet USDC account. Use test tokens only. Run IDENTITY_TEST_DATABASE=yes node --test tests/*.test.mjs tests/*.integration.mjs only on a disposable database. The provider is pinned to the shared Solana Pay source in 1age-cash at 291957fe2f213575b8df63738f9d0e5112ebb0b2. The Devnet build changes only endpoint, genesis hash and mint. No Cash code or records are modified.

Before authorizing Mainnet, verify the studio revenue wallet and its canonical native USDC account independently from Cash reserves. Verify the USD pricing and USDC conversion policy, wallet fees, signed Devnet payment, duplicate rejection and reconciliation. Connect the central payment routing registry and global signature claim before any live orders. Never use an independent duplicate registry. Configure durable reconciliation for interrupted and late payments. Staff must review unmatched signatures and restricted outcomes. No refunds are automatic. Obtain licensing review, merchant, policy, support, benefits and founder release approval before changing the production gate.

## Rollback

Revert the corresponding release commit with a new forward commit, preserving simultaneous work. Pre-release checkpoints are 0634490 (Plus), ed392b8 (Page), 257bcc0 (homepage). Railway Page API previous successful deployment 3d1c95e1-894d-4659-88d0-86a274386248 at e68fe9d4fa27d9e0afe5b429cf43e312ceba1309. Leave all additive tables in place. Recheck health, Page login and registration after rollback.
