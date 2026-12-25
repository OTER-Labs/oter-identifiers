# How an identifier is proposed and decided

A sheet in this repository and an identifier on the ledger are two different things. A merged sheet gives
a component no rights, and this repository decides nothing on the ledger.

## Who decides on the ledger

| Step | Who can do it | Call |
| --- | --- | --- |
| Publish a package and create an identifier component | anyone | the blueprint's own constructor |
| Link the component on an oracle, with its bond resource | a holder of an OTER admin badge, and nobody else | `link_identifier_component_with_resource` on the oracle |
| Give it a name that OTER's components look up | a holder of an OTER admin badge, and nobody else | `set_identifier_name` on staking |
| Switch a linked identifier off, or on again | the admin or the OTER DAO | `set_identifier_active_flag` on the oracle |

There is no vote that links or names an identifier. The DAO cannot do it, and holding OTER gives no right to
it. There is also no method that takes a link back. An identifier that is switched off posts no new
requests, and the requests it has already posted run to their end.

## What the oracle checks at the link

- The identifier returns a name of the form `<KIND>_<BOND>_V<n>`, and no identifier on that oracle holds
  the name.
- The bond resource is fungible, and its `symbol`, in capital letters, equals `<BOND>`.
- Nobody can recall the bond resource, freeze it or restrict its transfers, now or by a later change of
  roles.

Staking sets a name only for an identifier that is linked and active under that same name on an active
oracle, and whose blueprint name carries the kind. A name can later point at another identifier of the same
kind, version, bond resource and, where there is one, registry.

## What an identifier must implement

The oracle calls three methods:

- `link_to_oracle_component`, once, at the link;
- `interpret_request_in_vote_round_snapshot`, after a vote;
- `get_invalid_outcome_hex`, when a request is closed at the round cap.

When staking gives the identifier a name, it also calls `get_oracle`, and `get_registry` on a consultation or
election identifier and `get_verifier_terms` on a yes/no one.

The [documentation](https://docs.oter.io/docs/protocol/identifiers#for-builders) describes them. The
existing sheets show how each identifier reads a vote.

## How to propose a new kind

1. Open an issue that says which question the kind would ask, who needs it, and why
   [OOI-001](sheets/OOI-001.md) is not enough. A question with two outcomes rarely needs a new kind.
2. Write a sheet from the [template](ooi-template.md) and open a pull request, as
   [Contributing](CONTRIBUTING.md) describes. Its status is Draft.
3. The maintainers of this repository review the sheet and give it a number when they merge it.
4. If the holders of the OTER admin badges decide to add the kind, they link the identifier and name it.
   They are free not to. The status then changes to Testnet or Active, by the network it is linked on.
