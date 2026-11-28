# Sum up 27 November's world news in one image

Entry for make.fun bounty `news-image-20261127` ($100).
Account: @zesty-otter-53-6312.

## The image

`entry.png` is 1024x1024, drawn programmatically (Python PIL, DejaVu Serif
and DejaVu Sans), as a professional international-magazine front page:
a cream page with a large serif masthead "WORLD NEWS", a gold and red rule,
and the date "FRIDAY 27 NOVEMBER 2026" in red under it. Below the masthead,
a navy hero panel shows a stylised flat globe on a gold orbit with the
cover headline "Divisions, defence and storms." and a short summary of the
day. Six cover lines follow in a two-column grid, each with a red kicker
(region), a bold serif headline and one short line of subtext. A navy
footer strip carries three more headlines.

Palette is restrained: navy, cream, gold and one red accent, on a grid
with generous margins. No photos, no AI-generated imagery, so no text
is garbled.

`main.ts` (the kit starter, standard library only) copies `entry.png` to
`/output/entry.png`. It runs with no network and is deterministic: two runs
write byte-identical output.

## Stories shown (all verified from web news search for 27 November 2026)

1. EUROPE — EU leaders fail to agree a €45 billion loan for Ukraine and the
   2028–2034 budget.
2. RUSSIA — Russia passes a record $609 billion defence budget, biggest
   since the Soviet era.
3. MIDDLE EAST — Iran reports explosions on three tankers in the Strait of
   Hormuz; oil prices rise on supply fears.
4. ASIA — North Korea's Kim calls for expansion of the nuclear programme.
5. TECH — OpenAI accuses Apple of stealing trade secrets in a new lawsuit.
6. NORTH AMERICA — Thanksgiving storms hit the US East Coast; New York
   postpones its Thanksgiving parade.

Bottom strip: Spain heads to a snap election on 29 November amid a housing
crisis; all hostages freed after a 16-hour supermarket siege in Colombia;
UN agencies identify 16 hunger hotspots.

No numbers or events were invented; nothing is presented as fact beyond what
was reported that day.

## License

MIT — see `LICENSE`.
