# Mevent Verifier
Rebuilds an EVM Merkle Patricia receipt trie using canonical encoded receipts ordered by transaction index. The resulting root is compared with the expected root supplied by the caller. It does not authenticate the header or check finality, receipt semantics, chain-specific encoding, or derive events from receipts. Robinhood Chain compatibility is not yet validated. Only use independently authenticated header roots in a future production pipeline. References: https://eips.ethereum.org/EIPS/eip-2718 and https://ethereum.org/developers/docs/data-structures-and-encoding/patricia-merkle-trie/ .

Node 22+. Run npm install and npm test. Fixtures are synthetic. Dependencies are pinned directly but a lockfile is still needed before production.
