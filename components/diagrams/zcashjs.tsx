// Diagrams for the zcash.js section. Each export is registered as an MDX component in components/mdx.tsx.
import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from './kit';

/** zcash.js / overview: the three clients and what each one talks to. */
export function ZjsThreeClients() {
  return (
    <Diagram
      width={720}
      height={430}
      title="Three clients. The public and light clients keep no state: they read from a server and can broadcast bytes you hand them. The wallet client owns a local engine and database, and uses a light client to scan and submit."
    >
      <Label x={85} y={14} text="your code" />
      <Label x={320} y={14} text="zcash.js" />
      <Label x={605} y={14} text="what it talks to" />

      <Block x={20} y={170} w={130} h={80} label="Your app" sub="Node, browser,\nReact Native" fill={C.focus} />
      <Wire pts={[[150, 210], [185, 210]]} />
      <Wire pts={[[185, 62], [185, 332]]} />
      <Arrow pts={[[185, 62], [220, 62]]} />
      <Arrow pts={[[185, 190], [220, 190]]} />
      <Arrow pts={[[185, 332], [220, 332]]} />

      <Block x={220} y={30} w={200} h={64} label="createPublicClient" sub="reads, tx status" />
      <Block x={220} y={158} w={200} h={64} label="createLightClient" sub="reads, block streams" />
      <Block x={220} y={262} w={200} h={140} label="createWalletClient" sub={'accounts, sync,\nbalances, send,\nrecovery'} />

      <Block x={510} y={30} w={190} h={64} label="Full node" sub="JSON-RPC over HTTP" fill={C.transparent} />
      <Block x={510} y={158} w={190} h={64} label="lightwalletd" sub="gRPC or gRPC-Web" fill={C.transparent} />
      <Block x={510} y={262} w={190} h={56} label="Wallet engine" sub="worker or native thread" />
      <Block x={510} y={346} w={190} h={56} label="Local storage" sub="SQLite database" />

      <Arrow pts={[[420, 62], [510, 62]]} both />
      <Arrow pts={[[420, 190], [510, 190]]} both />
      <Arrow pts={[[420, 290], [510, 290]]} both />
      <Arrow pts={[[420, 374], [510, 374]]} both />
      <Tag x={465} y={42} text="HTTP" fill={C.transparent} />
      <Tag x={465} y={170} text="gRPC" fill={C.transparent} />

      <Arrow pts={[[320, 262], [320, 222]]} dashed />
      <Tag x={320} y={242} text="scan + submit" />
    </Diagram>
  );
}

/** zcash.js / overview: the wallet lifecycle and where errors hook in. */
export function ZjsWalletLifecycle() {
  const rows = [
    { name: 'Open', call: 'createWalletClient()', hook: 'STORAGE_BUSY: another owner', fill: C.orchard },
    { name: 'Sync', call: 'sync() / watchSync()', hook: 'targetReached false: sync again', fill: C.orchard },
    { name: 'Propose', call: 'propose()', hook: 'INSUFFICIENT_FUNDS, SYNC_REQUIRED', fill: C.orchard },
    { name: 'Review', call: 'your UI', hook: 'declined: operations.abandon()', fill: C.sprout },
    { name: 'Sign', call: 'send({ proposal })', hook: 'SIGNER_REQUIRED: attachSigner()', fill: C.orchard },
    { name: 'Submit', call: 'inside send()', hook: 'unknown outcome: resume, never resend', fill: C.orchard },
    { name: 'Confirm', call: 'pending.wait()', hook: 'TIMEOUT: the payment still exists', fill: C.orchard },
  ];
  const y0 = 30;
  const dy = 54;
  return (
    <Diagram
      width={720}
      height={460}
      title="The wallet lifecycle. propose() creates the operation record; finalized bytes exist only after signing; a submission can end with an unknown outcome. With durable storage, a crash means reopen and inspect that record, not start again."
    >
      <Label x={124} y={12} text="step" />
      <Label x={300} y={12} text="call" />
      <Label x={560} y={12} text="when it fails" />
      {rows.map((r, i) => {
        const y = y0 + i * dy;
        return (
          <g key={r.name}>
            <Step x={22} y={y + 19} n={i + 1} />
            <Block x={44} y={y} w={160} h={38} label={r.name} />
            <Note x={222} y={y + 19} text={r.call} />
            <Tag x={420} y={y + 19} text={r.hook} fill={r.fill} anchor="start" />
            {i < rows.length - 1 && <Arrow pts={[[124, y + 38], [124, y + dy]]} />}
          </g>
        );
      })}
      <Wire pts={[[214, y0 + 2 * dy], [214, y0 + 6 * dy + 38]]} color={C.focus} width={4} />
      <Note
        x={44}
        y={y0 + 7 * dy + 18}
        text={'Yellow bar: an operation record exists (durable storage only; memory storage loses it).'}
      />
    </Diagram>
  );
}

/** zcash.js / open a wallet: what runs where. */
export function ZjsWalletRuntime() {
  return (
    <Diagram
      width={720}
      height={360}
      title="Inside createWalletClient. Calls go from your thread to a wallet engine that owns the database. The engine reads Sapling proving parameters only when a Sapling proof needs them."
    >
      <Label x={110} y={14} text="your thread" />
      <Label x={360} y={14} text="engine" />
      <Label x={610} y={14} text="resources" />

      <Block x={20} y={40} w={180} h={64} label="Your code" sub="await wallet.send(...)" fill={C.focus} />
      <Block x={20} y={150} w={180} h={84} label="WalletClient" sub={'bounded queue\nof calls'} />
      <Arrow pts={[[110, 104], [110, 150]]} />

      <Block x={270} y={150} w={180} h={84} label="Wallet engine" sub={'WASM in a worker\nor native library'} />
      <Arrow pts={[[200, 192], [270, 192]]} both />

      <Block x={520} y={40} w={180} h={64} label="lightwalletd" sub="via the light client" fill={C.transparent} />
      <Block x={520} y={150} w={180} h={84} label="Storage" sub={'SQLite, optional\nAES-256-GCM'} />
      <Block x={520} y={270} w={180} h={64} label="Sapling params" sub="about 51 MB" dashed />

      <Arrow pts={[[450, 192], [520, 192]]} both />
      <Arrow pts={[[360, 150], [360, 72], [520, 72]]} both />
      <Arrow pts={[[360, 234], [360, 302], [520, 302]]} dashed />
      <Tag x={360} y={268} text="Sapling proofs only" />
      <Tag x={440} y={72} text="scan, submit" fill={C.transparent} />
    </Diagram>
  );
}

/** zcash.js / sync: automatic reorg rewind vs manual rollback rewind. */
export function ZjsSyncRewind() {
  const xs = [110, 196, 282, 368, 454, 540];
  const w = 72;
  const h = 34;
  const blk = (i: number, y: number, label: string, kind: 'same' | 'gone' | 'new') => (
    <Block
      key={`${y}-${i}`}
      x={xs[i]}
      y={y}
      w={w}
      h={h}
      label={label}
      fill={kind === 'new' ? C.focus : undefined}
      dashed={kind === 'gone'}
    />
  );
  return (
    <Diagram
      width={720}
      height={350}
      title="Top: a reorganization. The next source block does not link to the wallet's block 104, so sync rewinds on its own. Bottom: a rollback. A lower tip looks like a lagging server, so you call rewind yourself."
    >
      <Label x={20} y={18} text="automatic: reorg" anchor="start" />
      <Note x={20} y={57} text="wallet" strong />
      <Note x={20} y={107} text="source" strong />
      {['100', '101', '102'].map((l, i) => blk(i, 40, l, 'same'))}
      {blk(3, 40, '103', 'gone')}
      {blk(4, 40, '104', 'gone')}
      {['100', '101', '102'].map((l, i) => blk(i, 90, l, 'same'))}
      {blk(3, 90, "103'", 'new')}
      {blk(4, 90, "104'", 'new')}
      {blk(5, 90, "105'", 'new')}
      <Tag x={xs[3]} y={145} text="next block does not link: drop 103-104, rescan" anchor="start" />

      <Label x={20} y={188} text="manual: rollback" anchor="start" />
      <Note x={20} y={227} text="wallet" strong />
      <Note x={20} y={277} text="source" strong />
      {['100', '101', '102', '103', '104'].map((l, i) => blk(i, 210, l, 'same'))}
      {['100', '101', '102'].map((l, i) => blk(i, 260, l, 'same'))}
      <Tag x={xs[3]} y={277} text="tip 102 < 104: no rewind" fill={C.orchard} anchor="start" />
      <Tag x={xs[0]} y={322} text="you call wallet.rewind({ height: 102 }), then sync()" anchor="start" />
    </Diagram>
  );
}

/** zcash.js / balances: the balance tree. */
export function ZjsBalanceBuckets() {
  const pools = [
    { x: 20, label: 'transparent', sub: 'regular', fill: C.transparent },
    { x: 158, label: 'transparent', sub: 'coinbase', fill: C.transparent },
    { x: 296, label: 'sapling', sub: 'BalanceBuckets', fill: C.sapling },
    { x: 434, label: 'ironwood', sub: 'BalanceBuckets', fill: C.ironwood },
    { x: 572, label: 'legacy Orchard', sub: 'unsupportedLegacy', fill: C.orchard },
  ];
  const buckets = [
    { label: 'spendable', note: 'A send can use it now (if the policy spends this pool)', fill: C.focus },
    { label: 'locked', note: 'Held by a pending payment' },
    { label: 'changePendingConfirmation', note: 'Your own change, not confirmed yet' },
    { label: 'pendingSpendability', note: 'Not spendable yet. A view-only account reports all here' },
    { label: 'uneconomic', note: 'Reported apart: not part of amounts.total' },
  ];
  return (
    <Diagram
      width={720}
      height={430}
      title="getBalance() returns an account total, then one set of buckets per pool. Under the default policy, the amount a send can use is amounts.ironwood.spendable."
    >
      <Block x={20} y={20} w={180} h={50} label="observedTotal" />
      <Note x={217} y={45} text="=" strong size={18} />
      <Block x={235} y={20} w={200} h={50} label="total" sub="what the account holds" />
      <Note x={452} y={45} text="+" strong size={18} />
      <Block x={470} y={20} w={230} h={50} label="uneconomic" sub="reported separately" />

      <Wire pts={[[335, 70], [335, 95]]} />
      <Wire pts={[[84, 95], [636, 95]]} />
      {pools.map((p) => (
        <g key={p.x}>
          <Arrow pts={[[p.x + 64, 95], [p.x + 64, 120]]} />
          <Block x={p.x} y={120} w={128} h={56} label={p.label} sub={p.sub} fill={p.fill} />
        </g>
      ))}
      <Tag x={700} y={192} text="never sendable" fill={C.orchard} anchor="end" />

      <Label x={20} y={206} text="each pool's BalanceBuckets" anchor="start" />
      {buckets.map((b, i) => {
        const y = 222 + i * 40;
        return (
          <g key={b.label}>
            <Block x={20} y={y} w={240} h={32} label={b.label} fill={b.fill} />
            <Note x={280} y={y + 16} text={b.note} strong={i === 0} />
          </g>
        );
      })}
    </Diagram>
  );
}

/** zcash.js / send: Alice pays Bob 1 ZEC. */
export function ZjsAlicePaysBob() {
  const stages = [
    { label: 'build', sub: 'PCZT' },
    { label: 'prove', sub: 'proofs' },
    { label: 'sign', sub: 'your signer' },
    { label: 'finalize', sub: 'bytes stored' },
    { label: 'broadcast', sub: 'first dispatch' },
  ];
  return (
    <Diagram
      width={720}
      height={420}
      title="Alice pays Bob 1 ZEC. The proposal fixes inputs, outputs and fee before anyone signs. send() then runs every stage and records the exact bytes before it dispatches them."
    >
      <Block x={20} y={30} w={150} h={96} label="Alice's note" sub={'3 ZEC\nIronwood'} fill={C.ironwood} />
      <Block x={210} y={30} w={200} h={96} label="wallet.propose()" sub={'1 ZEC to Bob\n1.9999 ZEC change\nfee 0.0001 ZEC'} />
      <Block x={450} y={30} w={250} h={96} label="Alice reviews" sub={'your UI shows every step\ndeclined: operations.abandon()'} fill={C.focus} />
      <Arrow pts={[[170, 78], [210, 78]]} />
      <Arrow pts={[[410, 78], [450, 78]]} />

      <rect x={14} y={156} width={692} height={100} fill="none" stroke="var(--color-fd-muted-foreground)" strokeDasharray="5 4" />
      <Label x={30} y={170} text="wallet.send({ proposal })" anchor="start" />
      <Arrow pts={[[575, 126], [575, 156]]} />
      {stages.map((s, i) => {
        const x = 30 + i * 132;
        return (
          <g key={s.label}>
            <Block x={x} y={186} w={110} h={54} label={s.label} sub={s.sub} />
            {i < stages.length - 1 && <Arrow pts={[[x + 110, 213], [x + 132, 213]]} />}
          </g>
        );
      })}

      <Block x={500} y={296} w={200} h={60} label="lightwalletd" sub="mined in a block" fill={C.transparent} />
      <Arrow pts={[[613, 240], [613, 296]]} />
      <Block x={260} y={296} w={200} h={60} label="pending.wait()" sub="3 confirmations" />
      <Arrow pts={[[500, 326], [460, 326]]} />
      <Block x={20} y={296} w={200} h={60} label="Bob's wallet" sub="sync(): +1 ZEC" fill={C.ironwood} />
      <Wire pts={[[600, 356], [600, 390], [120, 390]]} />
      <Arrow pts={[[120, 390], [120, 356]]} />
      <Tag x={360} y={390} text="Bob's own sync finds the note" fill={C.ironwood} />
    </Diagram>
  );
}

/** zcash.js / recovery: what to do with a caught error. */
export function ZjsRecoveryMap() {
  const actions = [
    { tag: 'sync', text: 'sync(), then repeat the call' },
    { tag: 'reattach-signer', text: 'attach the signer, retry the same call' },
    { tag: 'review-new-proposal', text: 'propose again, user reviews again' },
    { tag: 'resume-operation', text: 'operations.resume(), then inspect steps and attempts' },
    { tag: 'reopen', text: 'createWalletClient() on the same storage' },
    { tag: 'correct-input / configure', text: 'fix the argument or setup' },
    { tag: 'none', text: 'retry only if error.retryable' },
  ];
  return (
    <Diagram
      width={720}
      height={400}
      title="Handling a caught error. error.recovery decides the next action. An operationId only says which recorded payment is involved: never create a new one, inspect that record first."
    >
      <Block x={20} y={30} w={150} h={50} label="catch (error)" fill={C.focus} />
      <Arrow pts={[[170, 55], [210, 55]]} />
      <Block x={210} y={30} w={170} h={50} label="isZcashError?" />
      <Arrow pts={[[380, 55], [420, 55]]} />
      <Tag x={400} y={38} text="yes" />
      <Block x={420} y={30} w={280} h={50} label="switch (error.recovery)" />
      <Note x={295} y={96} text="no: your own error, rethrow" anchor="middle" />

      <Block x={20} y={116} w={340} h={60} label="operationId present" sub={'the payment is recorded: never re-create it\ninspect operations.get(), then follow recovery'} />
      <Arrow pts={[[470, 80], [470, 146], [360, 146]]} dashed />
      <Tag x={470} y={112} text="also check" />

      <Wire pts={[[620, 80], [620, 200], [40, 200], [40, 364]]} />
      {actions.map((a, i) => {
        const y = 220 + i * 24;
        return (
          <g key={a.tag}>
            <Arrow pts={[[40, y], [60, y]]} />
            <Tag x={64} y={y} text={a.tag} anchor="start" fill={i === 4 ? C.orchard : C.focus} />
            <Note x={280} y={y} text={a.text} />
          </g>
        );
      })}
    </Diagram>
  );
}

/** zcash.js / signing: the PCZT round trip to an external signer. */
export function ZjsPcztFlow() {
  return (
    <Diagram
      width={720}
      height={340}
      title="External signing. The wallet keeps the operation; only PCZT bytes leave. Proofs come from wallet.prove(), before export or after import, depending on what the signer needs. finalize() stores the bytes; broadcast() submits them."
    >
      <Block x={20} y={30} w={110} h={56} label="propose()" sub="user reviews" />
      <Block x={150} y={30} w={110} h={56} label="build()" sub="PCZT artifact" />
      <Block x={280} y={30} w={130} h={56} label="prove()" sub="if signer needs it" dashed />
      <Block x={430} y={30} w={130} h={56} label="pczt.export()" sub="bytes out" />
      <Arrow pts={[[130, 58], [150, 58]]} />
      <Arrow pts={[[260, 58], [280, 58]]} />
      <Arrow pts={[[410, 58], [430, 58]]} />

      <Block x={430} y={140} w={130} h={56} label="Signer" sub="device, file, HSM" fill={C.focus} />
      <Arrow pts={[[495, 86], [495, 140]]} />
      <Tag x={495} y={113} text="exchange.bytes" />
      <Arrow pts={[[495, 196], [495, 250]]} />

      <Block x={430} y={250} w={130} h={56} label="pczt.import()" sub="returned bytes" />
      <Block x={280} y={250} w={130} h={56} label="prove()" sub="if !proofsComplete" dashed />
      <Block x={150} y={250} w={110} h={56} label="finalize()" sub="stores bytes" />
      <Block x={20} y={250} w={110} h={56} label="broadcast()" sub="explicit submit" fill={C.transparent} />
      <Arrow pts={[[430, 278], [410, 278]]} />
      <Arrow pts={[[280, 278], [260, 278]]} />
      <Arrow pts={[[150, 278], [130, 278]]} />

      <Note x={590} y={168} text={'Custom signers:\nsingle-step\nproposals only'} />
    </Diagram>
  );
}

/** zcash.js / testing: a THS sandbox driven from a test. */
export function ZjsTestingTHS() {
  return (
    <Diagram
      width={720}
      height={330}
      title="withTestTHS starts a private Regtest sandbox, hands your test a control handle, and shuts it down afterwards. Your SDK wallet talks to the sandbox's lightwalletd like any other server."
    >
      <Block x={20} y={30} w={200} h={70} label="Your test" sub="withTestTHS(async ths => ...)" fill={C.focus} />
      <Block x={20} y={170} w={200} h={70} label="Your SDK wallet" sub="createWalletClient()" />
      <Arrow pts={[[120, 100], [120, 170]]} />
      <Tag x={120} y={135} text="drives" />

      <rect x={300} y={20} width={400} height={290} fill="none" stroke="var(--color-fd-muted-foreground)" strokeDasharray="5 4" />
      <Label x={316} y={36} text="ths sandbox (regtest)" anchor="start" />
      <Block x={320} y={56} w={170} h={60} label="Zakura node" sub="mined on demand" fill={C.transparent} />
      <Block x={510} y={56} w={170} h={60} label="THS wallet" sub="treasury for funding" />
      <Block x={320} y={176} w={170} h={60} label="lightwalletd" sub="config().lightwalletd" fill={C.transparent} />

      <Arrow pts={[[220, 65], [320, 65]]} />
      <Tag x={270} y={48} text="mine, reorg" />
      <Arrow pts={[[220, 205], [320, 205]]} both />
      <Tag x={270} y={222} text="sync, send" fill={C.transparent} />
      <Arrow pts={[[405, 116], [405, 176]]} both />
      <Arrow pts={[[595, 116], [595, 276], [170, 276], [170, 240]]} />
      <Tag x={420} y={276} text="fundAddress(address, zat)" fill={C.ironwood} />
    </Diagram>
  );
}

/** zcash.js / accounts: account record vs signer vs binding. */
export function ZjsAccountSigner() {
  return (
    <Diagram
      width={720}
      height={300}
      title="A mnemonic gives two things. The account record (viewing keys, history) is stored in the wallet. The signer (spending authority) stays in memory and remains owned by your code; attaching it creates a binding."
    >
      <Block x={20} y={40} w={150} h={64} label="Mnemonic" sub="your app's bytes" fill={C.focus} />
      <Arrow pts={[[170, 72], [220, 72]]} />
      <Block x={220} y={40} w={170} h={64} label="accounts.import()" sub="or create()" />
      <Arrow pts={[[390, 60], [470, 60]]} />
      <Arrow pts={[[305, 104], [305, 180], [470, 180]]} />

      <Block x={470} y={30} w={230} h={64} label="Account record" sub="stored: viewing keys, history" />
      <Block x={470} y={148} w={230} h={64} label="MemorySigner" sub="in memory, caller-owned" fill={C.orchard} />
      <Arrow pts={[[585, 148], [585, 94]]} dashed />
      <Tag x={585} y={121} text="attachSigner() → binding" />

      <Block x={20} y={200} w={150} h={64} label="Viewing key" sub="UFVK" fill={C.focus} />
      <Arrow pts={[[170, 232], [250, 232], [250, 250], [470, 250]]} />
      <Block x={470} y={234} w={230} h={48} label="View-only record" sub="no signer, cannot spend" dashed />
      <Note x={262} y={222} text="accounts.import({ viewingKey })" />
    </Diagram>
  );
}
