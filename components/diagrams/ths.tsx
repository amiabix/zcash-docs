import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from './kit';

/** THS overview: one instance's processes and loopback ports. */
export function ThsTopology() {
  return (
    <Diagram
      width={720}
      height={420}
      title="One THS instance with default ports. Every published port is on 127.0.0.1. ths-server reads Zakura over RPC and scans and broadcasts through lightwalletd."
    >
      <Label x={20} y={38} text="all ports on 127.0.0.1" anchor="start" />
      <Block x={250} y={16} w={180} h={44} label="ths launcher" />
      <Arrow pts={[[430, 38], [585, 38], [585, 80]]} dashed />
      <Tag x={510} y={38} text="starts, supervises" />

      <Block x={20} y={80} w={160} h={44} label="Browser" />
      <Block x={20} y={150} w={160} h={230} label="Your app" sub={'tests, wallet,\nscripts'} fill={C.focus} />

      <Block x={470} y={80} w={230} h={110} label="ths-server" sub={'HTTP API + dashboard\nwallet (wallet.db)\nactivity (ths.db, SQLite)'} />
      <Block x={470} y={215} w={190} h={64} label="lightwalletd" sub="compact-block index" />
      <Block x={470} y={305} w={230} h={75} label="Zakura" sub={'Regtest full node\nblocks, mempool, RPC'} fill={C.transparent} />

      <Arrow pts={[[180, 102], [470, 102]]} />
      <Tag x={325} y={102} text=":32805 dashboard" />
      <Arrow pts={[[180, 170], [470, 170]]} />
      <Tag x={325} y={170} text=":32805 /api/v1" />
      <Arrow pts={[[180, 247], [470, 247]]} />
      <Tag x={325} y={247} text=":9067 gRPC, no TLS" />
      <Arrow pts={[[180, 342], [470, 342]]} />
      <Tag x={325} y={342} text=":18232 JSON-RPC" />

      <Arrow pts={[[565, 190], [565, 215]]} both />
      <Arrow pts={[[565, 279], [565, 305]]} />
      <Arrow pts={[[682, 190], [682, 305]]} />
      <Tag x={682} y={247} text="RPC" />
      <Note x={700} y={400} text="P2P :18233 · shift all four with --port-offset" anchor="end" size={11.5} />
    </Diagram>
  );
}

/** THS components: who owns which fact, and the order in which they learn it. */
export function ThsStateOwnership() {
  const row = [
    { x: 20, label: 'Zakura', sub: 'node tip\nheight + hash', fill: C.transparent },
    { x: 200, label: 'lightwalletd', sub: 'compact-block\nindex' },
    { x: 380, label: 'Wallet', sub: 'scan, check hash,\npublish snapshot' },
    { x: 560, label: 'Dashboard', sub: 'GET /accounts\nafter an event' },
  ];
  return (
    <Diagram
      width={720}
      height={360}
      title="A block reaches the balance view in stages, and each stage can trail the one before it. The payment journal is a separate record: the keyed lookup reads it directly, the activity feed merges it with wallet history."
    >
      <Label x={20} y={20} text="chain path" anchor="start" />
      {row.map((b) => (
        <Block key={b.label} x={b.x} y={40} w={140} h={80} label={b.label} sub={b.sub} fill={b.fill} />
      ))}
      <Arrow pts={[[160, 80], [200, 80]]} />
      <Arrow pts={[[340, 80], [380, 80]]} />
      <Arrow pts={[[520, 80], [560, 80]]} />
      <Tag x={180} y={140} text="indexes" />
      <Tag x={360} y={140} text="scans" />
      <Tag x={540} y={140} text="snapshot" />
      <Note x={20} y={176} text="Balances come only from the wallet snapshot." />

      <Wire pts={[[20, 200], [700, 200]]} color="var(--color-fd-border)" />
      <Label x={20} y={220} text="request path" anchor="start" />
      <Block x={20} y={244} w={130} h={64} label="Your POST" sub="send / faucet" fill={C.focus} />
      <Block x={190} y={244} w={190} h={64} label="Journal (ths.db)" sub={'intent, txid, status,\nblock_hash'} />
      <Arrow pts={[[150, 276], [190, 276]]} />
      <Block x={440} y={226} w={260} h={40} label="GET /api/v1/activity" />
      <Block x={440} y={284} w={260} h={40} label="…?idempotency_key=<key>" />
      <Arrow pts={[[380, 276], [410, 276], [410, 246], [440, 246]]} />
      <Arrow pts={[[410, 276], [410, 304], [440, 304]]} />
      <Arrow pts={[[470, 120], [470, 226]]} dashed />
      <Tag x={540} y={212} text="+ wallet history" />
      <Note x={360} y={346} text="The keyed lookup returns one stored request or []. The feed is merged, filtered and paged." anchor="middle" />
    </Diagram>
  );
}

/** THS accounts: how the hidden treasury turns mining rewards into faucet payments. */
export function ThsTreasuryFunding() {
  return (
    <Diagram
      width={720}
      height={320}
      title="Every mined block pays hidden Account 6's transparent address. When the treasury's Ironwood runs short, the server shields a matured reward into it; the account faucet pays from that Ironwood."
    >
      <Block x={20} y={40} w={180} h={74} label="Zakura mines" sub={'reward to the\ntreasury t-address'} fill={C.transparent} />
      <Block x={270} y={40} w={180} h={74} label="Account 6" sub={'transparent\ncoinbase rewards'} fill={C.transparent} />
      <Block x={520} y={40} w={180} h={74} label="Maturity" sub={'100 confirmations\nbefore spendable'} />
      <Arrow pts={[[200, 77], [270, 77]]} />
      <Arrow pts={[[450, 77], [520, 77]]} />
      <Step x={34} y={54} n={1} />
      <Step x={284} y={54} n={2} />
      <Step x={534} y={54} n={3} />

      <Arrow pts={[[610, 114], [610, 170]]} />
      <Tag x={610} y={142} text="only if short" />

      <Block x={520} y={170} w={180} h={74} label="Shield" sub={'treasury t-address\nto its Ironwood'} />
      <Block x={270} y={170} w={180} h={74} label="Account 6" sub={'Ironwood\nspendable notes'} fill={C.ironwood} />
      <Block x={20} y={170} w={180} h={74} label="Account 1–5" sub={'account faucet,\nat most 5 ZEC'} fill={C.focus} />
      <Arrow pts={[[520, 207], [450, 207]]} />
      <Arrow pts={[[270, 207], [200, 207]]} />
      <Step x={534} y={184} n={4} />
      <Step x={284} y={184} n={5} />
      <Step x={34} y={184} n={6} />

      <Note x={360} y={276} text="Any mined block pays the treasury. A shortage triggers replenishment, which may mine for maturity." anchor="middle" />
      <Note x={360} y={298} text="Startup runs this once to give Account 1 its 5 Ironwood ZEC." anchor="middle" />
    </Diagram>
  );
}

/** THS fund and send: normal path of one keyed payment, with recovery edges. */
export function ThsSendLifecycle() {
  const xs = [10, 155, 300, 445, 590];
  return (
    <Diagram
      width={720}
      height={340}
      title="The normal path of a payment, plus two recovery edges. The intent is recorded before wallet work and the transaction bytes are saved before broadcast, so replaying the same key and body is safe at every stage."
    >
      <Tag x={215} y={30} text="POST returns here: 202 + Location" />
      <Arrow pts={[[360, 60], [360, 46], [650, 46], [650, 60]]} dashed />
      <Tag x={505} y={46} text="found in a block" />
      <Block x={xs[0]} y={60} w={120} h={80} label="POST" sub={'validate body,\nkey 8–128 chars'} fill={C.focus} />
      <Block x={xs[1]} y={60} w={120} h={80} label="preparing" sub={'intent claimed\nin ths.db'} />
      <Block x={xs[2]} y={60} w={120} h={80} label="prepared" sub={'txid + raw\nbytes saved'} />
      <Block x={xs[3]} y={60} w={120} h={80} label="broadcast" sub={'lightwalletd\naccepted'} />
      <Block x={xs[4]} y={60} w={120} h={80} label="confirmed" sub={'block_hash\nstored'} fill={C.ironwood} />
      {xs.slice(0, 4).map((x) => (
        <Arrow key={x} pts={[[x + 120, 100], [x + 145, 100]]} />
      ))}

      <Arrow pts={[[505, 140], [505, 170], [235, 170], [235, 140]]} dashed />
      <Tag x={370} y={170} text="proven expired: rebuild" />
      <Arrow pts={[[195, 140], [195, 218], [300, 218]]} />
      <Block x={300} y={190} w={140} h={56} label="failed" sub="terminal, HTTP 200" fill={C.orchard} />
      <Arrow pts={[[650, 140], [650, 190]]} dashed />
      <Block x={590} y={190} w={120} h={56} label="unconfirmed" sub="after reorg" dashed />

      <Tag x={360} y={280} text="Same key + same body: returns the stored row at any stage" fill={C.ironwood} />
      <Tag x={360} y={310} text="New key: a second payment · different payment, same key: HTTP 409" fill={C.orchard} />
    </Diagram>
  );
}

/** THS mining: reorg replaces recent blocks, rollback removes them. */
export function ThsReorgRollback() {
  const xs = [210, 330, 450, 570];
  const heights = ['100', '101', '102', '103'];
  const rows = [
    { y: 30, name: 'Before', note: '' },
    { y: 130, name: 'ths reorg --depth 3', note: 'Same tip height, new hashes. --keep-txs tries to re-include dropped transactions.' },
    { y: 240, name: 'ths rollback --depth 3', note: 'Tip drops to 100. Nothing replaces the removed blocks.' },
  ];
  return (
    <Diagram
      width={720}
      height={370}
      title="Two alternative operations on the same chain at height 103. Both make the wallet rewind and rescan. Affected payments show unconfirmed until a later block includes them again."
    >
      {rows.map((r, ri) => (
        <g key={r.name}>
          <Note x={20} y={r.y + 25} text={r.name} strong size={13} />
          <Wire pts={[[xs[0], r.y + 25], [xs[3] + 100, r.y + 25]]} />
          {heights.map((h, i) => {
            const replaced = i > 0 && ri === 1;
            const removed = i > 0 && ri === 2;
            return (
              <Block
                key={h}
                x={xs[i]}
                y={r.y}
                w={100}
                h={50}
                label={h}
                sub={removed ? 'removed' : replaced ? 'new hash' : 'original'}
                fill={replaced ? C.focus : undefined}
                dashed={removed}
              />
            );
          })}
          {r.note && <Note x={20} y={r.y + 68} text={r.note} size={12} />}
        </g>
      ))}
      <Tag x={360} y={348} text="Affected activity: unconfirmed, txid and key kept; confirmed again if re-included" />
    </Diagram>
  );
}

/** THS retries: what to read after a lost payment response, by what the caller holds. */
export function ThsRetryDecision() {
  const branches = [
    { x: 10, label: 'Location header', sub: 'GET that path on\nthe dashboard URL' },
    { x: 188, label: 'Send / faucet key', sub: 'GET /api/v1/activity\n?idempotency_key=…' },
    { x: 366, label: 'Address-faucet key', sub: 'GET …/faucet/address\n?idempotency_key=<key>' },
    { x: 544, label: 'CLI, key retained', sub: 'rerun the identical\ncommand, same instance' },
  ];
  return (
    <Diagram
      width={720}
      height={300}
      title="After a lost response, read the stored record with whatever you still hold. Only the CLI resumes by rerunning, and only while its journal still holds the key."
    >
      <Block x={260} y={16} w={200} h={56} label="Response lost" sub="what do you hold?" fill={C.focus} />
      <Wire pts={[[360, 72], [360, 100]]} />
      <Wire pts={[[92, 100], [626, 100]]} />
      {branches.map((b) => (
        <g key={b.label}>
          <Arrow pts={[[b.x + 82, 100], [b.x + 82, 130]]} />
          <Block x={b.x} y={130} w={165} h={70} label={b.label} sub={b.sub} />
        </g>
      ))}
      <Tag x={360} y={234} text="Pending: read again later · terminal: confirmed or failed" fill={C.ironwood} />
      <Tag x={360} y={266} text="Txid only: ask Zakura. Nothing: recover the key first. Never resend with a new key." fill={C.orchard} />
    </Diagram>
  );
}
