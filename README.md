# OTER identifiers

This repository holds the specification sheets of the identifiers of the OTER oracle. OTER, the Optimistic
Truth Engine on Radix, answers questions on the Radix ledger: someone posts a question, someone answers it
with a bond, and if the answer is disputed, OTER stakers vote. A staker is an account that has locked the
OTER token to take part in votes.

OTER runs on Stokenet, the Radix test network, with test tokens. It is not live on Radix mainnet. The sheets
hold for version 1 of the identifiers, and each one names its version and its networks at the top. Test
deployments are replaced from time to time and can use shorter times and lower thresholds than the defaults in the
sheets, so read the values in force from the oracle.

The sheets describe how the contracts work and how voters decide. They are not financial or legal advice, and
they promise no result and no payment.

## What an OOI is

An OOI, an OTER Outcome Identifier, describes one kind of question. On the ledger an identifier is a
component. It posts requests to the oracle, passes on answers and disputes, and tells the oracle how to
read a vote. The contract counts stake. It cannot know which answer is true, so each kind of question
needs a written rule that everybody can read before the vote. That is the sheet.

A sheet is written for:

- builders, who post requests and read results;
- people who propose or dispute answers, and their bots;
- voters, who need to know which answer is right and what counts as evidence;
- indexers, who read the events.

If you only want to vote, read the section "How a Voter Decides" of the sheet for the identifier
named on the request.

If a sheet and the contract on the ledger differ about what the contract does, the contract is what runs.
Please report the difference (see [Contributing](CONTRIBUTING.md)).

## The sheets

| Sheet | Name | What it settles | Status | Documentation |
| --- | --- | --- | --- | --- |
| [OOI-001](sheets/OOI-001.md) | `YES_OR_NO_QUERY_<BOND>_V1` | a question with two named outcomes | Testnet | [Yes or no query](https://docs.oter.io/docs/protocol/identifiers/yes-or-no-query) |
| [OOI-002](sheets/OOI-002.md) | `CONSULTATION_<BOND>_V1` | the result of a vote in the consultation registry | Testnet | [Consultation](https://docs.oter.io/docs/protocol/identifiers/consultation) |
| [OOI-003](sheets/OOI-003.md) | `ELECTION_<BOND>_V1` | the winners of an election in the registry | Testnet | [Election](https://docs.oter.io/docs/protocol/identifiers/election) |
| [OOI-004](sheets/OOI-004.md) | `GOVERNANCE_<BOND>_V1` | a DAO proposal: Reject or Approve | Testnet | [Governance](https://docs.oter.io/docs/protocol/identifiers/governance) |
| [OOI-005](sheets/OOI-005.md) | `MIRROR_<BOND>_V1` | the result of a recount of an official Radix DAO vote | Testnet | [Mirror](https://docs.oter.io/docs/protocol/identifiers/mirror) |
| [OOI-006](sheets/OOI-006.md) | `STREAM_CUT_<BOND>_V1` | whether the creator of a stream may end it early | Testnet | [Stream cut](https://docs.oter.io/docs/protocol/identifiers/stream-cut) |

`<BOND>` is the symbol of the resource the identifier is bonded in, for example `XRD`. One kind can have
several instances, one for each bond resource. To find the instance in use, look its name up in the staking
component with `lookup_identifier_name`.

A status is one of:

| Status | Meaning |
| --- | --- |
| Draft | The sheet is being written or reviewed. No OTER oracle has linked an identifier of this kind. |
| Testnet | The sheet is complete for version 1. An OTER oracle on Stokenet has linked an identifier of this kind, and none is linked on mainnet. |
| Active | An OTER oracle on Radix mainnet has linked an identifier of this kind. |
| Retired | Identifiers of this kind take no new requests. Requests already posted still follow the sheet. |

## Words used in the sheets

| Word | Meaning |
| --- | --- |
| Bond | Money that the person who answers or disputes puts up. Whoever turns out wrong loses it. |
| Commit, reveal | The two phases of a vote. First voters send sealed ballots, then the ballots are opened. |
| Quorum, consensus share | How much stake must take part in a vote, and how large a part of the opened stake must agree. |
| Attempt | One try to settle a request: an answer, perhaps a dispute, perhaps a vote. |
| Vesting stream | Money locked in a component and paid to one account little by little. |
| Consultation registry, space | The OTER component that holds community votes and elections, and one group of voters in it with its own rules and badge. A temperature check is a first, lighter vote. |
| Bridge governor, space treasury | Components that carry out what a space has voted for. |
| drand | A public randomness network that publishes a signed value at fixed times. Quicknet and evmnet are two of its chains. See [drand.love](https://drand.love/). |
| tlock | Encryption that opens only when drand publishes a given round. Ballots are sealed with it. |
| LSU, LSULP | The token of stake at a Radix validator, and a pool token over several of them. |
| SPAV | Sequential proportional approval voting, a way to fill several seats from approvals. |
| Round cap | The third attempt that ends without a result. Each sheet says what follows. |

The [documentation](https://docs.oter.io/docs/glossary) explains more.

## Links in requests

Anyone can put a link in a request or in evidence. Treat it as untrusted: read the page, and do not run files,
connect a wallet or sign anything there.

## More

- [How an identifier is proposed and decided](PROCESS.md)
- [Contributing](CONTRIBUTING.md)
- [Template for a new sheet](ooi-template.md)
- [Identifiers in the OTER documentation](https://docs.oter.io/docs/protocol/identifiers)

## Licence

Everything in this repository is licensed under [CC BY 4.0](LICENSE). Credit "OTER Labs".
