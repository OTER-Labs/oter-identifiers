# Contributing

## Report a mistake

Open an issue. Name the sheet and the section, quote the sentence, and say what the ledger or the contract
shows instead. A transaction id or a component address helps most.

If a mistake could let somebody take money, change a result or block a request, do not describe it in a public issue. Send it with
"Report a vulnerability" under the Security tab of this repository, which only the maintainers can read.

## Change a sheet

1. Change the sheet and its "Last Updated" date.
2. If the name or the status changes, change the table in the [README](README.md) too.
3. Run the check below and open a pull request that says what was wrong and how you know.

The section "How a Voter Decides" states the rules that voters apply and that decide who is paid. Put a change
to it in a pull request of its own, with an example of a request that would end differently.

## Add a sheet

1. Read [how an identifier is proposed and decided](PROCESS.md).
2. Copy [ooi-template.md](ooi-template.md) to `sheets/OOI-NNN.md` with the next free number, and fill in
   every section. The maintainers confirm the number when they merge.
3. Add a row to the table in the [README](README.md).
4. Run the check and open a pull request.

## Style

- Write short sentences and plain words. Many readers are not native speakers.
- Give units with every number: seconds, percent, units of the bond resource.
- Give an example for every rule a voter has to apply.
- Quote method names, argument types and error texts exactly as the contract has them.
- Do not put personal data, private links or secrets in a file.

## The check

```bash
node scripts/check.mjs
```

It needs Node 18 or later and nothing else, and it makes no network calls. It checks that the sheets are
numbered without gaps, that each header is complete, that the table in the README matches the sheets, and that
every link inside the repository leads somewhere. It prints each problem with its file and ends with exit
code 1 if there is one.

## Licence

By opening a pull request you agree that your text is published under [CC BY 4.0](LICENSE), and you confirm
that you have the right to give it.
