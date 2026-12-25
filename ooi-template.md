## Headers

| OOI-NNN | |
| --- | --- |
| OOI Title | `<KIND>_<BOND>_V1`: OTER Outcome Identifier for ... |
| Authors | a public handle or an organisation |
| Status | Draft |
| Created | Month D, YYYY |
| Last Updated | Month D, YYYY |
| Identifier Code | `<KIND>_<BOND>_V1`, for example `<KIND>_XRD_V1` |
| Package | the package name, blueprint `...` |
| Holds for | version `V1` of the identifier, as in the contracts of Month D, YYYY |
| Networks | the Radix networks on which it is in use, or "none yet" |

# Summary

Two to five sentences. Which question does this identifier ask, who answers it, and what can the answer be?

# Motivation

Who needs this question answered? Why is no existing identifier enough? Name one or two real uses.

# Instances and Naming

The constructor with its arguments, what it refuses, what must be set after the link, and how to find the
instance in use.

# Outcome Specifications

A table of every outcome: its name, its value as a signed 256-bit integer, its 64 lowercase hex characters,
what it means, and who may name it (proposer, disputer, voter). Every outcome has one spelling. Say which
outcome a request gets when it is closed at the round cap.

# How a Voter Decides

The rules in the order a voter applies them:

- what to read, and where on the ledger it is;
- which moment counts: when the answer was proposed, or when the vote runs;
- what counts as evidence, and which source wins when two disagree;
- what to vote when the question has no clear answer;
- at least five examples, one of them a case where the obvious answer is wrong.

# Value Encoding and Vote Privacy

What a voter seals, and why the size of a ballot does not show the choice.

# Request Lifecycle and Timing

Who can post, when an answer can be proposed, the dispute window, and what happens at the round cap.

# Bonds, Fees, Rewards, Slashes and Skips

The smallest bond, the fee, and a table with the result of each bond for every way a request can end. Add one
example with numbers.

# Vote Interpretation

The exact rule by which the identifier turns a tally into a result and two bond statuses.

# Public Methods

Every method: its arguments, what it returns, who may call it, and the texts it refuses with.

# Events

Every event with its fields and types.

# Security Considerations

How can this identifier be abused, and what limits the damage? Say what the admin and the DAO can change.

# Differences between Networks

What is different on mainnet.

# Transaction Manifest Examples

One working manifest for each call a user makes.

# Related Sheets

Links to the sheets this one depends on.
