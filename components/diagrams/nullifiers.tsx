import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from './kit';

/** Nullifiers: two public values from one note, linked only through nk. */
export function NullifierDerivation() {
  return (
    <Diagram
      width={720}
      height={360}
      title="One note, two public values. cmx (the commitment's x-coordinate) is published when the note is created, nf when it is spent. Only a holder of nk can connect them."
    >
      <Label x={30} y={18} text="private: inside Alice's wallet" anchor="start" />
      <Block x={130} y={34} w={300} h={70} label="Alice's note" sub={'receiver · value 3 ZEC · ρ · ψ · rseed'} fill={C.ironwood} />
      <Block x={500} y={34} w={170} h={70} label="nk" sub={"nullifier deriving key\nin Alice's FVK"} fill={C.focus} />

      <Arrow pts={[[230, 104], [230, 150]]} />
      <Block x={140} y={150} w={180} h={50} label="NoteCommit" sub="hiding, binding" />
      <Arrow pts={[[400, 104], [400, 128], [530, 128], [530, 150]]} />
      <Arrow pts={[[630, 104], [630, 150]]} />
      <Block x={470} y={150} w={200} h={50} label="DeriveNullifier" sub="nk, ρ, ψ, cm" />
      <Arrow pts={[[320, 175], [470, 175]]} />
      <Tag x={395} y={175} text="cm (full point)" />

      <Wire pts={[[20, 236], [700, 236]]} color="var(--color-fd-border)" />
      <Label x={30} y={252} text="public: on chain" anchor="start" />

      <Arrow pts={[[230, 200], [230, 282]]} />
      <Tag x={230} y={218} text="Extract_P" />
      <Block x={140} y={282} w={180} h={56} label="cmx₃" sub="tree leaf, at creation" />
      <Arrow pts={[[570, 200], [570, 282]]} />
      <Block x={470} y={282} w={200} h={56} label="nf₃" sub="revealed when spent" fill={C.focus} />
      <Note x={395} y={306} text="?" anchor="middle" size={20} strong />
      <Note x={395} y={330} text="no visible link" anchor="middle" size={11} />
    </Diagram>
  );
}

/** Nullifiers: Orchard-protocol ρ chaining inside one Action. */
export function RhoChain() {
  return (
    <Diagram
      width={720}
      height={300}
      title="In the Orchard protocol, the new note's ρ is the nullifier revealed by the same Action. Revealed nullifiers never repeat in a pool, so every output's ρ is fresh."
    >
      <rect x={20} y={20} width={680} height={200} fill="none" stroke={C.ironwood} strokeWidth={1.5} strokeDasharray="5 4" />
      <Label x={34} y={38} text="one Action" anchor="start" />

      <Label x={170} y={66} text="spend side" />
      <Block x={60} y={80} w={220} h={56} label="spent note" sub="Alice's cm₃" fill={C.ironwood} />
      <Arrow pts={[[170, 136], [170, 170]]} />
      <Block x={60} y={170} w={220} h={40} label="nf₃ (public bytes)" fill={C.focus} />

      <Label x={550} y={66} text="output side" />
      <Block x={440} y={80} w={220} h={56} label="new note" sub={'Bob\'s 1 ZEC'} fill={C.ironwood} />
      <Block x={440} y={170} w={220} h={40} label="ρ = nf₃" fill={C.focus} />
      <Arrow pts={[[280, 190], [440, 190]]} />
      <Tag x={360} y={174} text="circuit enforces" />
      <Arrow pts={[[550, 170], [550, 136]]} />

      <Note x={360} y={250} text="Later, Bob's note gets its own nullifier from (nk_Bob, ρ = nf₃, ψ, cm)." anchor="middle" strong />
      <Note x={360} y={274} text="If the spend side is a dummy, its dummy nullifier becomes ρ." anchor="middle" />
    </Diagram>
  );
}

/** Nullifiers: how a node checks them (Zakura's two paths). */
export function NullifierChecks() {
  const lane = (x: number, title: string, steps: { t: string; s: string }[]) => (
    <g>
      <Label x={x} y={20} text={title} anchor="start" />
      {steps.map((st, i) => (
        <g key={st.t}>
          <Step x={x + 10} y={58 + i * 58} n={i + 1} />
          <Note x={x + 30} y={50 + i * 58} text={st.t} strong size={13.5} />
          <Note x={x + 30} y={68 + i * 58} text={st.s} size={11.5} />
        </g>
      ))}
    </g>
  );
  return (
    <Diagram
      width={720}
      height={300}
      title="Two separate checks. A transaction entering the mempool is checked against the best chain and other pending transactions. A block is checked against the branch it extends, then its nullifiers are inserted into each pool's set."
    >
      {lane(20, 'mempool admission', [
        { t: 'Within the transaction', s: 'no repeat inside one tx, per pool' },
        { t: 'Against the best chain', s: 'before proof verification runs' },
        { t: 'Against other pending txs', s: 'at most one of a conflicting pair kept' },
      ])}
      <Wire pts={[[345, 30], [345, 210]]} color="var(--color-fd-border)" />
      {lane(370, 'block acceptance', [
        { t: 'Within each transaction', s: 'same rule as above' },
        { t: 'Against the branch it extends', s: 'finalized state + that branch' },
        { t: 'Insert, rejecting repeats', s: 'also between txs in the block;\nremoved if the block rolls back' },
      ])}
      {[
        { x: 40, l: 'sapling', f: C.sapling },
        { x: 200, l: 'orchard', f: C.orchard },
        { x: 360, l: 'ironwood', f: C.ironwood },
        { x: 520, l: 'sprout (historical)', f: C.sprout },
      ].map((b) => (
        <Block key={b.l} x={b.x} y={232} w={150} h={46} label={b.l} sub="nullifier set" fill={b.f} />
      ))}
    </Diagram>
  );
}

/** Nullifiers: what a reorg undoes, in two cases. */
export function ReorgCases() {
  const blk = (x: number, y: number, label: string, fill?: string, dashed?: boolean) => (
    <Block x={x} y={y} w={92} h={40} label={label} fill={fill} dashed={dashed} />
  );
  const row = (y: number, title: string, recv: boolean, outcome: string, fill: string) => (
    <g>
      <Label x={20} y={y - 14} text={title} anchor="start" />
      {blk(20, y, 'B₁')}
      <Arrow pts={[[112, y + 20], [132, y + 20]]} />
      {blk(132, y, recv ? 'B₂ · cm₃' : 'B₂', recv ? C.ironwood : undefined)}
      <Arrow pts={[[224, y + 20], [244, y + 20]]} />
      {recv ? blk(244, y, 'B₃ · nf₃', undefined, true) : blk(244, y, 'B₃ · cm₃', undefined, true)}
      <Wire pts={[[224, y + 20], [234, y + 20], [234, y + 64], [244, y + 64]]} />
      {blk(244, y + 46, "B₃'")}
      <Note x={360} y={y + 8} text="dropped" size={11} />
      <Note x={360} y={y + 66} text="new branch" size={11} />
      <Tag x={460} y={y + 36} text={outcome} fill={fill} anchor="start" />
    </g>
  );
  return (
    <Diagram
      width={720}
      height={310}
      title="A reorg replaces the last block. What Alice's wallet must undo depends on which of her blocks was dropped. Dashed: the orphaned block."
    >
      {row(40, 'case 1: only the spend is dropped', true, "cm₃ unspent again\n(until a spend reappears)", C.ironwood)}
      {row(180, 'case 2: the receive is dropped', false, "cm₃ leaves inventory\n(not 'unspent')", C.orchard)}
    </Diagram>
  );
}
