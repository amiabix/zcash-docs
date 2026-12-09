// Diagrams for this section. Each export is registered as an MDX component in components/mdx.tsx.
import { Arrow, Block, C, Diagram, Label, Note, Tag, Wire } from './kit';

/** Reference / migrating from zcashd: one process did everything; now keys live in your app. */
export function ZcashdBeforeAfter() {
  return (
    <Diagram
      width={720}
      height={300}
      title="Before: one zcashd process held the keys and followed the chain. Now: your app holds keys and scans, lightwalletd serves compact blocks, Zakura validates."
    >
      <Label x={170} y={25} text="zcashd era" />
      <Label x={530} y={25} text="today" />
      <Wire pts={[[345, 20], [345, 290]]} color="var(--color-fd-border)" />

      <Block x={90} y={50} w={160} h={60} label="Your app" sub="no keys" />
      <Arrow pts={[[170, 110], [170, 150]]} />
      <Tag x={210} y={130} text="wallet RPC" fill={C.transparent} />
      <Block x={80} y={150} w={180} h={80} label="zcashd" sub={'node + wallet\nkeys in wallet.dat'} fill={C.sprout} />
      <Note x={170} y={262} text={'Stopped following the\nchain at NU6.3'} anchor="middle" />

      <Block x={430} y={50} w={200} h={60} label="Your app + SDK" sub="keys, scanning, signing" fill={C.focus} />
      <Arrow pts={[[530, 110], [530, 150]]} />
      <Tag x={575} y={130} text="gRPC" fill={C.transparent} />
      <Block x={430} y={150} w={200} h={44} label="lightwalletd" />
      <Arrow pts={[[530, 194], [530, 240]]} />
      <Tag x={590} y={217} text="JSON-RPC" fill={C.transparent} />
      <Block x={430} y={240} w={200} h={44} label="Zakura" />
      <Arrow pts={[[630, 80], [680, 80], [680, 262], [630, 262]]} dashed />
      <Note x={655} y={130} text={'optional\ndirect\nRPC'} anchor="middle" size={11} />
    </Diagram>
  );
}

/** Reference / Zakura RPC: the listeners a Zakura node can open, and who connects to each. */
export function ZakuraListeners() {
  const rows = [
    { y: 105, tag: 'RPC 8232', label: 'lightwalletd', sub: 'apps, miners' },
    { y: 175, tag: 'admin 8231\n(example)', label: 'Operator', sub: 'loopback, cookie' },
    { y: 245, tag: 'indexer 8230\n(example)', label: 'Indexer', sub: 'gRPC, mTLS off-host' },
  ];
  return (
    <Diagram
      width={720}
      height={345}
      title="Zakura's listeners on Mainnet. P2P is on by default; every RPC listener is off until you set its address. Admin and indexer ports are the config examples, not defaults."
    >
      <Label x={85} y={40} text="network" />
      <Label x={350} y={40} text="node" />
      <Label x={635} y={40} text="your side" />

      <Block x={20} y={140} w={130} h={70} label="Zcash P2P" sub="peers" dashed />
      <Arrow pts={[[150, 155], [270, 155]]} both />
      <Tag x={210} y={139} text="8233/tcp" fill={C.transparent} />
      <Arrow pts={[[150, 195], [270, 195]]} both dashed />
      <Tag x={210} y={179} text="8234/udp" fill={C.transparent} />
      <Note x={85} y={250} text={'8234: QUIC P2P v2,\nexperimental, off\non Mainnet'} anchor="middle" size={11.5} />

      <Block x={270} y={70} w={160} h={210} label="zakurad" sub={'validator\nno wallet'} fill={C.focus} />

      {rows.map((r) => (
        <g key={r.tag}>
          <Arrow pts={[[560, r.y], [430, r.y]]} />
          <Tag x={495} y={r.y - (r.tag.includes('\n') ? 23 : 15)} text={r.tag} fill={C.transparent} />
          <Block x={560} y={r.y - 27} w={150} h={54} label={r.label} sub={r.sub} />
        </g>
      ))}

      <Note
        x={360}
        y={315}
        text="Testnet: RPC 18232, P2P 18233. Regtest P2P: 18344."
        anchor="middle"
        size={12}
      />
    </Diagram>
  );
}
