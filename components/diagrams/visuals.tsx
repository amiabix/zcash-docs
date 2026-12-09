import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from './kit';

const border = 'var(--color-fd-border)';
const fg = 'var(--color-fd-foreground)';
const muted = 'var(--color-fd-muted-foreground)';
const mono = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace';

/** Value pools: when each pool opened, closed and froze. */
export function PoolTimeline() {
  // Piecewise scale: 2018-2026 at 45px/yr, then 2026 zoomed so NU6.3 and NU7 are readable.
  const xAt = (y: number) => (y <= 2026 ? 160 + (y - 2018) * 45 : 520 + (y - 2026) * 170);
  const now = xAt(2027);
  const lanes = [
    { name: 'Transparent', color: C.transparent, open: [110, now] },
    { name: 'Sprout', color: C.sprout, open: [110, xAt(2020.88)], out: [xAt(2020.88), xAt(2026.85)], frozen: [xAt(2026.85), now] },
    { name: 'Sapling', color: C.sapling, open: [xAt(2018.82), now] },
    { name: 'Orchard', color: C.orchard, open: [xAt(2022.41), xAt(2026.57)], out: [xAt(2026.57), now] },
    { name: 'Ironwood', color: C.ironwood, open: [xAt(2026.57), now] },
  ];
  const events = [
    { x: xAt(2018.82), l: 'Sapling', y: 28 },
    { x: xAt(2020.88), l: 'Canopy', y: 28 },
    { x: xAt(2022.41), l: 'NU5', y: 28 },
    { x: xAt(2026.57), l: 'NU6.3', y: 16 },
    { x: xAt(2026.85), l: 'NU7', y: 34 },
  ];
  return (
    <Diagram
      width={720}
      height={330}
      title="Each pool's life. Solid: accepts new value. Hatched: withdraw only. Grey: frozen, cannot be spent. New shielded value goes to Ironwood."
    >
      <defs>
        <pattern id="zp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--color-fd-card)" />
          <rect width="3" height="8" fill="currentColor" />
        </pattern>
      </defs>
      {events.map((e) => (
        <g key={e.l}>
          <Wire pts={[[e.x, 42], [e.x, 272]]} color={border} />
          <Label x={e.x} y={e.y} text={e.l} />
        </g>
      ))}
      <Label x={110} y={28} text="launch" anchor="start" />
      <rect x={520} y={44} width={now - 520} height={228} fill="var(--color-fd-foreground)" opacity={0.05} />
      <text x={(520 + now) / 2} y={292} textAnchor="middle" fontSize={11} fill={muted} fontFamily={mono}>
        2026, zoomed
      </text>
      {lanes.map((ln, i) => {
        const y = 52 + i * 44;
        return (
          <g key={ln.name}>
            <Note x={20} y={y + 13} text={ln.name} strong size={13} />
            <rect x={ln.open[0]} y={y} width={ln.open[1] - ln.open[0]} height={26} fill={ln.color} />
            {ln.out && (
              <rect
                x={ln.out[0]}
                y={y}
                width={ln.out[1] - ln.out[0]}
                height={26}
                fill="url(#zp-hatch)"
                stroke={ln.color}
                strokeWidth={1.5}
                style={{ color: ln.color }}
              />
            )}
            {ln.frozen && (
              <rect x={ln.frozen[0]} y={y} width={ln.frozen[1] - ln.frozen[0]} height={26} fill={C.sprout} opacity={0.35} />
            )}
          </g>
        );
      })}
      <Wire pts={[[110, 276], [now, 276]]} color={fg} />
      {[2018, 2020, 2022, 2024].map((y) => (
        <g key={y}>
          <Wire pts={[[xAt(y), 272], [xAt(y), 280]]} color={fg} />
          <text x={xAt(y)} y={296} textAnchor="middle" fontSize={11} fill={muted} fontFamily={mono}>
            {y}
          </text>
        </g>
      ))}
      <Tag x={now} y={315} text="today" anchor="end" />
    </Diagram>
  );
}

/** Notes: what a note becomes on chain. */
export function NoteAnatomy() {
  return (
    <Diagram
      width={720}
      height={300}
      title="The note itself never goes on chain. Its commitment goes into the tree, and two ciphertexts let the recipient (and usually the sender) recover it."
    >
      <Label x={30} y={20} text="private: in Alice's wallet" anchor="start" />
      <Block x={30} y={34} w={210} h={120} label="Bob's new note" sub={'receiver (Bob)\nvalue 1 ZEC\nρ · ψ · rseed\nmemo'} fill={C.ironwood} />

      <Arrow pts={[[240, 64], [330, 64]]} />
      <Arrow pts={[[240, 104], [330, 104]]} />
      <Arrow pts={[[240, 140], [312, 140], [312, 214], [330, 214]]} />

      <Wire pts={[[300, 20], [300, 280]]} color={border} />
      <Label x={320} y={20} text="public: in the Action" anchor="start" />

      <Block x={330} y={40} w={200} h={48} label="cmx" sub="commitment → tree leaf" fill={C.focus} />
      <Block x={330} y={96} w={200} h={48} label="encCiphertext" sub="note + memo, for Bob" />
      <Block x={330} y={190} w={200} h={48} label="outCiphertext" sub="recovery data, for Alice" />

      <Arrow pts={[[530, 120], [570, 120]]} />
      <Block x={570} y={96} w={130} h={48} label="Bob's IVK" sub="decrypts it" fill={C.transparent} />
      <Arrow pts={[[530, 214], [570, 214]]} />
      <Block x={570} y={190} w={130} h={48} label="Alice's OVK" sub="if recoverable" fill={C.transparent} />
      <Note x={615} y={64} text="anyone: can't read it" anchor="middle" />
    </Diagram>
  );
}

/** Keys: a unified address, decoded. */
export function UnifiedAddress() {
  const items = [
    { x: 40, code: '0x00', l: 'P2PKH', f: C.transparent },
    { x: 260, code: '0x02', l: 'Sapling', f: C.sapling },
    { x: 480, code: '0x03', l: 'Orchard', f: C.ironwood },
  ];
  return (
    <Diagram
      width={720}
      height={340}
      title="Inside a unified address, receivers are stored in ascending typecode order. A sender ignores that order and uses the most preferred receiver it supports: Orchard first, which pays into Ironwood."
    >
      <Block x={40} y={20} w={640} h={44} label="u1qz7…  (Bob's unified address)" />
      <Arrow pts={[[360, 64], [360, 90]]} />
      <Label x={40} y={104} text="encoding: ascending typecode" anchor="start" />
      {items.map((it) => (
        <g key={it.code}>
          <rect x={it.x} y={116} width={200} height={50} fill={it.f} />
          <text x={it.x + 12} y={146} fontSize={12} fontFamily={mono} fill={C.ink} fontWeight={700}>
            {it.code}
          </text>
          <text x={it.x + 120} y={146} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
            {it.l}
          </text>
        </g>
      ))}

      <Label x={40} y={204} text="sender priority" anchor="start" />
      {[
        { x: 40, n: 1, l: 'Orchard receiver', f: C.ironwood },
        { x: 260, n: 2, l: 'Sapling receiver', f: C.sapling },
        { x: 480, n: 3, l: 'Transparent', f: C.transparent },
      ].map((p) => (
        <g key={p.n}>
          <Step x={p.x + 10} y={238} n={p.n} />
          <rect x={p.x + 26} y={220} width={174} height={36} fill="none" stroke={p.f} strokeWidth={1.5} />
          <text x={p.x + 113} y={243} textAnchor="middle" fontSize={13} fill={fg}>
            {p.l}
          </text>
        </g>
      ))}
      <Arrow pts={[[580, 166], [580, 182], [130, 182], [130, 220]]} color={C.focus} width={2} />
      <Tag x={355} y={182} text="a wallet that supports Orchard uses this one" />
      <Arrow pts={[[126, 256], [126, 300]]} color={C.ironwood} />
      <Block x={40} y={300} w={200} h={30} label="lands in Ironwood" fill={C.ironwood} />
      <Note x={260} y={315} text={"Revision 0 UAs need at least one shielded receiver,\nand can't hold both P2SH and P2PKH."} />
    </Diagram>
  );
}

/** Transactions: expiry as a window, and what to do on each side of it. */
export function ExpiryWindow() {
  return (
    <Diagram
      width={720}
      height={260}
      title="Expiry is the last height a transaction can be mined at. Before it, rebroadcast the same signed bytes. Only after it, with the transaction still unmined, build a replacement."
    >
      <rect x={60} y={70} width={420} height={50} fill={C.ironwood} />
      <text x={270} y={100} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
        eligible: can still be mined
      </text>
      <rect x={480} y={70} width={200} height={50} fill={C.orchard} />
      <text x={580} y={100} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
        expired
      </text>
      <Wire pts={[[40, 140], [690, 140]]} color={fg} />
      {[
        { x: 60, l: 'target height' },
        { x: 200, l: 'connection lost' },
        { x: 480, l: 'nExpiryHeight' },
      ].map((m) => (
        <g key={m.l}>
          <Wire pts={[[m.x, 60], [m.x, 146]]} color={fg} />
          <Label x={m.x} y={48} text={m.l} />
        </g>
      ))}
      <Note x={140} y={180} text="1. Look up the stored operation" anchor="middle" strong />
      <Note x={140} y={200} text="2. Scan to the tip: mined? done." anchor="middle" />
      <Note x={360} y={180} text="3. Not mined, still eligible:" anchor="middle" strong />
      <Note x={360} y={200} text="rebroadcast the same bytes" anchor="middle" />
      <Note x={580} y={180} text="4. Past expiry, unmined:" anchor="middle" strong />
      <Note x={580} y={200} text="now build a replacement" anchor="middle" />
      <Tag x={60} y={236} text="ZIP 218 default: 120 blocks ≈ 50 min · zcash.js: 80 blocks" anchor="start" />
    </Diagram>
  );
}

/** Network upgrades: the recent run of upgrades. */
export function UpgradeTimeline() {
  const ups = [
    { l: 'NU5', d: 'May 2022', t: 'Orchard pool\nHalo 2, Actions', f: C.orchard },
    { l: 'NU6', d: 'Nov 2024', t: 'second halving\ndev fund changes' },
    { l: 'NU6.1', d: 'Nov 2025', t: 'dev fund\nchanges' },
    { l: 'NU6.2', d: 'Jun 2026', t: 'Orchard\nre-enabled after\nsoundness fix' },
    { l: 'NU6.3', d: 'Jul 2026', t: 'Ironwood pool\nv6 format\nOrchard closed', f: C.ironwood },
    { l: 'NU7', d: 'Nov 2026', t: '25 s blocks\nv4 invalid\nNSM', f: C.focus },
  ];
  const w = 104;
  return (
    <Diagram
      width={720}
      height={250}
      title="Recent network upgrades. NU7 is the latest settled on Mainnet; NU8 is still a draft."
    >
      <Wire pts={[[20, 100], [700, 100]]} color={fg} width={2} />
      {ups.map((u, i) => {
        const x = 20 + i * (w + 8);
        return (
          <g key={u.l}>
            <rect x={x} y={64} width={w} height={36} fill={u.f ?? 'var(--color-fd-card)'} stroke={u.f ? 'none' : fg} strokeWidth={1.5} />
            <text x={x + w / 2} y={87} textAnchor="middle" fontSize={15} fontWeight={700} fill={u.f ? C.ink : fg}>
              {u.l}
            </text>
            <Label x={x + w / 2} y={50} text={u.d} />
            <Note x={x + w / 2} y={140} text={u.t} anchor="middle" size={11.5} />
          </g>
        );
      })}
      <rect x={692} y={64} width={18} height={36} fill="none" stroke={muted} strokeDasharray="4 3" />
      <Note x={700} y={190} text="NU8: draft" anchor="end" size={11.5} />
      <Tag x={20} y={220} text="each upgrade: new consensus branch ID at a fixed height" anchor="start" />
    </Diagram>
  );
}

/** Nodes: three heights that disagree for a while. */
export function SyncLag() {
  const blocks = 18;
  const bx = (i: number) => 40 + i * 36;
  return (
    <Diagram
      width={720}
      height={250}
      title="The node, the index and the wallet each have their own height. The wallet is current only when its scan reaches the tip; received notes are spendable only after enough confirmations."
    >
      {Array.from({ length: blocks }, (_, i) => (
        <rect
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed block row
          key={i}
          x={bx(i)}
          y={110}
          width={30}
          height={30}
          fill={i <= 12 ? C.ironwood : i <= 15 ? C.transparent : 'var(--color-fd-card)'}
          stroke={i > 15 ? fg : 'none'}
          strokeWidth={1.2}
          opacity={i === 2 ? 1 : i <= 12 ? 0.85 : 1}
        />
      ))}
      <rect x={bx(2)} y={110} width={30} height={30} fill={C.focus} />
      {[
        { i: 2, l: 'birthday', y: 92 },
        { i: 12, l: 'wallet scanned', y: 92 },
        { i: 15, l: 'lightwalletd index', y: 60 },
        { i: 17, l: 'node tip', y: 92 },
      ].map((m) => (
        <g key={m.l}>
          <Wire pts={[[bx(m.i) + 15, m.y + 10], [bx(m.i) + 15, 110]]} color={fg} />
          <Label x={bx(m.i) + 15} y={m.y} text={m.l} />
        </g>
      ))}
      <Note x={bx(0)} y={172} text="Green: scanned by the wallet. Blue: indexed, not yet scanned. Outlined: on the node only." />
      <Arrow pts={[[bx(12) + 30, 200], [bx(17) + 30, 200]]} both color={C.orchard} />
      <Tag x={bx(15)} y={224} text="the gap your UI should show while syncing" fill={C.orchard} />
    </Diagram>
  );
}

/** Privacy: four observers and what each learns. */
export function Observers() {
  const cols = [
    { x: 20, t: 'Alice\'s wallet', f: C.focus, s: ['everything: keys,\nnotes, history'] },
    { x: 200, t: 'Network observer', f: undefined, s: ['which server, when,', 'how much traffic', 'not request contents'] },
    { x: 380, t: 'lightwalletd server', f: C.transparent, s: ['your IP + timing', 'sync start height', 'txs you fetch'] },
    { x: 560, t: 'Anyone on chain', f: C.ironwood, s: ['2 Actions', 'net value +0.0001', 'not who, not how much'] },
  ];
  return (
    <Diagram
      width={720}
      height={260}
      title="Who learns what about Alice's payment. Each observer sits further from Alice and sees less, but none of them sees nothing."
    >
      {cols.map((c, i) => (
        <g key={c.t}>
          <Block x={c.x} y={30} w={140} h={46} label={c.t} fill={c.f} />
          {i < 3 && <Arrow pts={[[c.x + 140, 53], [cols[i + 1].x, 53]]} />}
          {c.s.map((line, j) => (
            <Note key={line} x={c.x + 70} y={110 + j * 22} text={line} anchor="middle" size={12} />
          ))}
        </g>
      ))}
      <Wire pts={[[20, 190], [700, 190]]} color={border} />
      <Label x={20} y={210} text="mitigations" anchor="start" />
      <Tag x={270} y={236} text="Tor / proxy" fill={C.focus} />
      <Tag x={450} y={236} text="own server · PIR · decoy fetches" fill={C.focus} />
      <Tag x={630} y={236} text="stay in one pool" fill={C.focus} />
    </Diagram>
  );
}

/** Docs home: how the four sections fit together. */
export function DocsMap() {
  const cols = [
    { x: 20, t: 'Learn', s: 'how Zcash works', f: C.focus, items: ['pools · notes', 'nullifiers · keys', 'transactions', 'upgrades · privacy'] },
    { x: 200, t: 'Build', s: 'end-to-end guides', f: C.ironwood, items: ['choose your path', 'first payment', 'merchants · exchanges', 'nodes · production'] },
    { x: 380, t: 'Tools', s: 'what you build with', f: C.sapling, items: ['Thus Spoke Zakura', 'local Regtest chain', 'zcash.js', 'TypeScript SDK'] },
    { x: 560, t: 'Reference', s: 'look it up', f: C.transparent, items: ['constants · ports', 'Zakura RPC', 'ZIP index', 'glossary'] },
  ];
  return (
    <Diagram
      width={720}
      height={250}
      title="Read Learn once, then work from Build. Tools and Reference are where you look things up while you do."
    >
      {cols.map((c, i) => (
        <g key={c.t}>
          <Block x={c.x} y={20} w={140} h={56} label={c.t} sub={c.s} fill={c.f} />
          {i < 3 && <Arrow pts={[[c.x + 140, 48], [cols[i + 1].x, 48]]} />}
          {c.items.map((it, j) => (
            <Note key={it} x={c.x + 70} y={104 + j * 22} text={it} anchor="middle" size={12} />
          ))}
        </g>
      ))}
      <Label x={20} y={226} text="concepts" anchor="start" />
      <Label x={700} y={226} text="details" anchor="end" />
      <Arrow pts={[[110, 226], [610, 226]]} color="var(--color-fd-border)" />
    </Diagram>
  );
}

/** Tools overview: how zcash.js talks to a Thus Spoke Zakura instance. */
export function ToolsMap() {
  return (
    <Diagram
      width={720}
      height={300}
      title="Your app uses zcash.js. Each zcash.js client talks to a different service; on your machine, Thus Spoke Zakura runs all of them on 127.0.0.1."
    >
      <rect x={20} y={20} width={300} height={260} fill="none" stroke={C.sapling} strokeWidth={1.5} strokeDasharray="5 4" />
      <Label x={34} y={38} text="your app" anchor="start" />
      <Block x={40} y={56} w={260} h={40} label="zcash.js" fill={C.focus} />
      <Block x={40} y={110} w={260} h={40} label="public client" sub="JSON-RPC queries" />
      <Block x={40} y={160} w={260} h={40} label="light client" sub="lightwallet gRPC" />
      <Block x={40} y={210} w={260} h={50} label="wallet client" sub="keys · sync · send, local storage" />

      <rect x={400} y={20} width={300} height={260} fill="none" stroke={C.ironwood} strokeWidth={1.5} strokeDasharray="5 4" />
      <Label x={414} y={38} text="thus spoke zakura · 127.0.0.1" anchor="start" />
      <Block x={420} y={70} w={260} h={50} label="Zakura" sub="Regtest node · RPC :18232" fill={C.ironwood} />
      <Block x={420} y={150} w={260} h={50} label="lightwalletd" sub="compact blocks · :9067" />
      <Block x={420} y={220} w={260} h={44} label="dashboard + API" sub=":32805" />
      <Arrow pts={[[550, 150], [550, 120]]} />

      <Arrow pts={[[300, 130], [360, 130], [360, 95], [420, 95]]} />
      <Arrow pts={[[300, 180], [420, 180]]} />
      <Arrow pts={[[300, 235], [370, 235], [370, 190], [420, 190]]} />
    </Diagram>
  );
}
