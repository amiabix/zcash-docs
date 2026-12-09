import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from './kit';

/** Learn / index: the usual flows between pools. */
export function PoolMap() {
  return (
    <Diagram width={720} height={300} title="Common wallet flows between pools. Ironwood is where new shielded value goes.">
      <Block x={30} y={24} w={180} h={58} label="Sprout" sub="frozen since NU7" dashed />
      <Block x={250} y={24} w={170} h={58} label="Orchard" sub="withdraw only" fill={C.orchard} />
      <Block x={30} y={120} w={180} h={88} label="Transparent" sub="public UTXOs" fill={C.transparent} />
      <Block x={490} y={100} w={200} h={80} label="Ironwood" sub={'default for new\nshielded value'} fill={C.ironwood} />
      <Block x={490} y={212} w={200} h={64} label="Sapling" sub="still open" fill={C.sapling} />

      <Arrow pts={[[420, 53], [590, 53], [590, 100]]} />
      <Tag x={500} y={53} text="migrate" />

      <Arrow pts={[[210, 145], [350, 145], [350, 132], [490, 132]]} both />
      <Tag x={420} y={132} text="shield / unshield" />

      <Arrow pts={[[210, 185], [350, 185], [350, 244], [490, 244]]} both />
      <Tag x={420} y={244} text="shield / unshield" />
    </Diagram>
  );
}

/** Learn / value pools: value balances for four transactions. */
export function Turnstile() {
  const col = { t: 300, o: 450, i: 610 };
  const rows = [
    { name: 'Shield', y: 120 },
    { name: 'Migrate', y: 205 },
    { name: 'Alice pays Bob', y: 290 },
    { name: 'Unshield', y: 375 },
  ];
  return (
    <Diagram
      width={720}
      height={420}
      title="Each transaction publishes one net value per pool. Positive: value leaves the pool. Every row sums to the 0.0001 ZEC fee."
    >
      <Block x={col.t - 65} y={20} w={130} h={40} label="Transparent" fill={C.transparent} />
      <Block x={col.o - 65} y={20} w={130} h={40} label="Orchard" fill={C.orchard} />
      <Block x={col.i - 65} y={20} w={130} h={40} label="Ironwood" fill={C.ironwood} />
      {[col.t, col.o, col.i].map((x) => (
        <Wire key={x} pts={[[x, 60], [x, 410]]} color="var(--color-fd-border)" />
      ))}

      {rows.map((r, i) => (
        <g key={r.name}>
          <Step x={30} y={r.y} n={i + 1} />
          <Note x={50} y={r.y} text={r.name} strong size={14} />
        </g>
      ))}

      <Arrow pts={[[col.t, 105], [col.i, 105]]} />
      <Tag x={col.t} y={140} text="+5.0001" fill={C.transparent} />
      <Tag x={col.i} y={140} text="−5" fill={C.ironwood} />

      <Arrow pts={[[col.o, 190], [col.i, 190]]} />
      <Tag x={col.o} y={225} text="+2.0001" fill={C.orchard} />
      <Tag x={col.i} y={225} text="−2" fill={C.ironwood} />

      <Arrow pts={[[col.i, 272], [col.i + 55, 272], [col.i + 55, 292], [col.i + 8, 292]]} />
      <Tag x={col.i} y={315} text="+0.0001" fill={C.ironwood} />
      <Note x={col.o} y={292} text={'1 ZEC to Bob, 1.9999 change:\nboth hidden'} anchor="middle" />

      <Arrow pts={[[col.i, 360], [col.t, 360]]} />
      <Tag x={col.i} y={395} text="+1.0001" fill={C.ironwood} />
      <Tag x={col.t} y={395} text="−1" fill={C.transparent} />
    </Diagram>
  );
}

/** Learn / notes: the note commitment tree and Alice's witness. */
export function CommitmentTree() {
  const leafY = 230;
  const midY = 130;
  const leaves = [
    { cx: 115, label: 'cm₁' },
    { cx: 265, label: 'cm₂' },
    { cx: 455, label: 'cm₃', fill: C.ironwood, sub: "Alice's 3 ZEC note" },
    { cx: 605, label: 'cm₄', fill: C.focus, sub: 'witness' },
  ];
  return (
    <Diagram
      width={720}
      height={340}
      title="To spend cm₃, Alice proves it sits under the anchor using the yellow sibling hashes (her witness). The proof does not say which leaf."
    >
      <Block x={250} y={20} w={220} h={56} label="Anchor" sub="tree root at block h" />
      <Block x={130} y={midY - 24} w={120} h={48} label="h₁₂" fill={C.focus} sub="witness" />
      <Block x={470} y={midY - 24} w={120} h={48} label="h₃₄" />

      <Wire pts={[[310, 76], [310, 92], [190, 92], [190, midY - 24]]} />
      <Wire pts={[[410, 76], [410, 92], [530, 92], [530, midY - 24]]} color={C.focus} width={3} />

      <Wire pts={[[190, midY + 24], [190, 180], [115, 180], [115, leafY - 24]]} />
      <Wire pts={[[190, 180], [265, 180], [265, leafY - 24]]} />
      <Wire pts={[[530, midY + 24], [530, 180], [455, 180], [455, leafY - 24]]} color={C.focus} width={3} />
      <Wire pts={[[530, 180], [605, 180], [605, leafY - 24]]} />

      {leaves.map((l) => (
        <Block key={l.label} x={l.cx - 60} y={leafY - 24} w={120} h={l.sub ? 56 : 48} label={l.label} sub={l.sub} fill={l.fill} />
      ))}

      <Note x={360} y={315} text="Thick line: the path Alice proves. The tree only grows; spent notes stay in it." anchor="middle" />
    </Diagram>
  );
}

/** Learn / notes: Alice's payment from wallet to chain to Bob. */
export function PaymentFlow() {
  const lane = { a: 125, c: 360, b: 595 };
  const w = 210;
  const rowY = (n: number) => 78 + n * 56;
  return (
    <Diagram
      width={720}
      height={560}
      title="Alice's payment, end to end. Tags are data moving between parties: the yellow one is what goes on chain, the blue ones are public chain data read back."
    >
      <Block x={lane.a - w / 2} y={14} w={w} h={36} label="Alice's wallet" fill={C.focus} />
      <Block x={lane.c - w / 2} y={14} w={w} h={36} label="Chain (nodes)" />
      <Block x={lane.b - w / 2} y={14} w={w} h={36} label="Bob's wallet" fill={C.ironwood} />
      {[lane.a, lane.c, lane.b].map((x) => (
        <rect key={x} x={x - w / 2} y={50} width={w} height={498} fill="var(--color-fd-foreground)" opacity={0.04} />
      ))}

      <Step x={lane.a - w / 2 + 4} y={rowY(0)} n={1} />
      <Note x={lane.a} y={rowY(0)} text={"Pick cm₃, an anchor,\nand cm₃'s witness"} anchor="middle" />

      <Step x={lane.a - w / 2 + 4} y={rowY(1)} n={2} />
      <Note x={lane.a} y={rowY(1)} text={'Prove; sign each spend;\nbinding signature'} anchor="middle" />

      <Step x={lane.a - w / 2 + 4} y={rowY(2) + 14} n={3} />
      <Arrow pts={[[lane.a, rowY(2) + 34], [lane.c, rowY(2) + 34]]} />
      <Tag x={(lane.a + lane.c) / 2} y={rowY(2) - 2} text={'2 nullifiers · 2 cmx\n2 enc + 2 out ciphertexts\nproof · 2 spend auth + binding sig\nvalueBalanceIronwood +0.0001'} />

      <Step x={lane.c - w / 2 + 4} y={rowY(4)} n={4} />
      <Note x={lane.c + 8} y={rowY(4)} text={'Verify proof and signatures.\nNullifiers new? Append the\ntwo commitments to the tree'} anchor="middle" />

      <Step x={lane.c - w / 2 + 4} y={rowY(5) + 18} n={5} />
      <Arrow pts={[[lane.c, rowY(5) + 30], [lane.b, rowY(5) + 30]]} />
      <Tag x={(lane.c + lane.b) / 2} y={rowY(5) + 8} text="compact block, via a server" fill={C.transparent} />

      <Step x={lane.b - w / 2 + 4} y={rowY(6) + 18} n={6} />
      <Note x={lane.b + 8} y={rowY(6) + 18} text={'Trial-decrypt with IVK:\nfinds the 1 ZEC note'} anchor="middle" />

      <Step x={lane.a - w / 2 + 4} y={rowY(7) + 16} n={7} />
      <Arrow pts={[[lane.c, rowY(7) + 30], [lane.a, rowY(7) + 30]]} />
      <Tag x={(lane.a + lane.c) / 2 + 20} y={rowY(7) + 8} text="2 Ironwood nullifiers" fill={C.transparent} />
      <Note x={lane.a + 8} y={rowY(8) + 10} text={'One matches nf₃ locally: cm₃ spent.\nTrial-decrypt: 1.9999 change'} anchor="middle" />
    </Diagram>
  );
}

/** Learn / keys: the key hierarchy. */
export function KeyHierarchy() {
  return (
    <Diagram
      width={720}
      height={400}
      title="Each key is derived from the one above it and can do less. Hand out the weakest key that does the job."
    >
      <Block x={250} y={16} w={220} h={58} label="Spending key" sub="authorizes spends" fill={C.orchard} />
      <Arrow pts={[[360, 74], [360, 112]]} />
      <Block x={210} y={112} w={300} h={70} label="Full viewing key" sub={'detects incoming · computes nullifiers\nsees spends · cannot spend'} fill={C.sapling} />
      <Arrow pts={[[300, 182], [300, 204], [165, 204], [165, 228]]} />
      <Arrow pts={[[420, 182], [420, 204], [555, 204], [555, 228]]} />
      <Block x={55} y={228} w={220} h={62} label="Incoming viewing key" sub={'detects incoming only\none per scope: external, internal'} fill={C.transparent} />
      <Block x={445} y={228} w={220} h={62} label="Outgoing viewing key" sub={'decrypts what this account\nsent, if kept recoverable'} fill={C.transparent} />
      <Arrow pts={[[165, 290], [165, 320]]} />
      {[0, 1, 2].map((i) => (
        <Block key={i} x={40 + i * 85} y={320} w={75} h={40} label={['addr 1', 'addr 2', 'addr n'][i]} />
      ))}
      <Note x={165} y={378} text="diversified addresses: unlinkable on chain" anchor="middle" />
    </Diagram>
  );
}

/** Learn / transactions: Alice's v6 transaction, byte layout. */
export function TxAnatomy() {
  const fields = [
    { w: 60, label: 'cv', bytes: 32 },
    { w: 76, label: 'nullifier', bytes: 32, hi: true },
    { w: 52, label: 'rk', bytes: 32 },
    { w: 60, label: 'cmx', bytes: 32 },
    { w: 96, label: 'ephemeralKey', bytes: 32 },
    { w: 128, label: 'encCiphertext', bytes: 580 },
    { w: 100, label: 'outCiphertext', bytes: 80 },
  ];
  return (
    <Diagram
      width={720}
      height={380}
      title="Alice's transaction: a header and one Ironwood bundle. Each Action is 820 bytes: the nullifier is its input side, cmx its output side."
    >
      <Label x={30} y={20} text="v6 transaction" anchor="start" />
      <Block x={30} y={34} w={170} h={56} label="Header" sub="v6 · branch ID · expiry" fill={C.focus} />
      <Block x={206} y={34} w={70} h={56} label="T" sub="empty" dashed />
      <Block x={282} y={34} w={70} h={56} label="Sapling" sub="empty" dashed />
      <Block x={358} y={34} w={70} h={56} label="Orchard" sub="empty" dashed />
      <Block x={434} y={34} w={256} h={56} label="Ironwood bundle" sub="2 Actions + bundle data" fill={C.ironwood} />

      <Arrow pts={[[562, 90], [562, 116]]} color={C.ironwood} />
      <rect x={20} y={116} width={680} height={244} fill="none" stroke={C.ironwood} strokeWidth={1.5} strokeDasharray="5 4" />
      <Label x={32} y={132} text="inside the Ironwood bundle" anchor="start" />

      {['Action 1', 'Action 2'].map((name, row) => {
        const y = 150 + row * 66;
        let x = 100;
        return (
          <g key={name}>
            <Note x={32} y={y + 22} text={name} strong />
            {fields.map((f) => {
              const fx = x;
              x += f.w + 3;
              const dummy = f.hi && row === 1;
              return (
                <g key={f.label}>
                  <rect
                    x={fx}
                    y={y}
                    width={f.w}
                    height={44}
                    fill={f.hi && row === 0 ? C.focus : 'var(--color-fd-card)'}
                    stroke={dummy ? 'var(--color-fd-muted-foreground)' : f.hi && row === 0 ? 'none' : 'var(--color-fd-foreground)'}
                    strokeDasharray={dummy ? '4 3' : undefined}
                    strokeWidth={1.2}
                  />
                  <text x={fx + f.w / 2} y={y + 18} textAnchor="middle" fontSize={11.5} fontWeight={600} fontFamily='ui-monospace, "SF Mono", Menlo, monospace' fill={f.hi && row === 0 ? C.ink : 'var(--color-fd-foreground)'}>
                    {f.label}
                  </text>
                  <text x={fx + f.w / 2} y={y + 34} textAnchor="middle" fontSize={10} fontFamily='ui-monospace, "SF Mono", Menlo, monospace' fill={f.hi && row === 0 ? C.ink : 'var(--color-fd-muted-foreground)'}>
                    {dummy ? '32 B, dummy' : `${f.bytes} B`}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      <Block x={32} y={292} w={150} h={52} label="anchorIronwood" />
      <Block x={188} y={292} w={150} h={52} label="Halo 2 proof" sub="covers both Actions" />
      <Block x={344} y={292} w={160} h={52} label="valueBalance" sub="+0.0001 ZEC" fill={C.focus} />
      <Block x={510} y={292} w={180} h={52} label="signatures" sub="2 spend auth + binding" />
    </Diagram>
  );
}

/** Learn / nodes: where your app plugs in. */
export function Topology() {
  return (
    <Diagram
      width={720}
      height={330}
      title="Three layers, each owning a different truth. Arrows show which way chain data flows."
    >
      <Block x={20} y={110} w={120} h={60} label="P2P network" dashed />
      <Arrow pts={[[140, 140], [200, 140]]} both />
      <Block x={200} y={100} w={160} h={80} label="Full node" sub="Zakura / Zebra" fill={C.focus} />
      <Arrow pts={[[360, 125], [440, 125]]} />
      <Tag x={400} y={108} text="JSON-RPC" fill={C.transparent} />
      <Block x={440} y={95} w={140} h={70} label="lightwalletd" sub="compact blocks" />
      <Arrow pts={[[580, 115], [610, 115], [610, 60], [630, 60]]} />
      <Arrow pts={[[580, 145], [610, 145], [610, 200], [630, 200]]} />
      <Tag x={612} y={130} text="gRPC" fill={C.transparent} />
      <Block x={630} y={34} w={80} h={52} label="Wallet" sub="mobile" fill={C.ironwood} />
      <Block x={630} y={174} w={80} h={52} label="Wallet" sub="backend" fill={C.ironwood} />
      <Arrow pts={[[280, 180], [280, 240]]} />
      <Tag x={325} y={210} text="JSON-RPC" fill={C.transparent} />
      <Block x={200} y={240} w={160} h={56} label="Explorers, exchanges" sub="mining pools" />

      <Label x={280} y={80} text="tip + mempool" />
      <Label x={510} y={80} text="compact index" />
      <Label x={670} y={250} text="your notes" />
    </Diagram>
  );
}
