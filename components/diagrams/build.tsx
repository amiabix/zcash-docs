import { Arrow, Block, C, Diagram, Label, Note, Step, Tag, Wire } from "./kit";

const border = "var(--color-fd-border)";

/** Build / index: which parts of the stack each kind of project uses. */
export function BuildPaths() {
  const cols = [
    { x: 297, label: "zcash.js", sub: "wallet client", fill: C.focus },
    { x: 412, label: "lightwalletd", sub: "compact blocks" },
    { x: 527, label: "Zakura RPC", sub: "chain data" },
    { x: 642, label: "Own Zakura", sub: "you operate it" },
  ];
  // 'u' = use, 'o' = optional, '' = not needed
  const rows = [
    {
      name: "Consumer wallet",
      sub: "phone, desktop, browser",
      cells: ["u", "u", "", "o"],
    },
    { name: "Merchant", sub: "accepts payments", cells: ["u", "u", "", "o"] },
    {
      name: "Exchange or custodian",
      sub: "deposits and withdrawals",
      cells: ["u", "u", "u", "u"],
    },
    {
      name: "Backend service",
      sub: "reads chain data",
      cells: ["", "o", "u", "o"],
    },
    {
      name: "Node operator",
      sub: "validates and relays",
      cells: ["", "o", "o", "u"],
    },
    {
      name: "Explorer or indexer",
      sub: "serves history",
      cells: ["", "o", "u", "u"],
    },
  ];
  const rowY = (i: number) => 112 + i * 46;
  return (
    <Diagram
      width={720}
      height={460}
      title="Which parts of the stack each kind of project uses. Yellow: you need it. Dashed: optional. Every row starts on a local Regtest chain."
    >
      {cols.map((c) => (
        <Block
          key={c.label}
          x={c.x - 52}
          y={20}
          w={104}
          h={50}
          label={c.label}
          sub={c.sub}
          fill={c.fill}
        />
      ))}
      {rows.map((r, i) => (
        <g key={r.name}>
          <Wire
            pts={[
              [20, rowY(i) - 23],
              [700, rowY(i) - 23],
            ]}
            color={border}
            width={1}
          />
          <Note x={20} y={rowY(i) - 8} text={r.name} strong size={14} />
          <Note x={20} y={rowY(i) + 10} text={r.sub} size={12} />
          {r.cells.map((cell, j) => {
            const x = (cols[j]?.x ?? 0) - 43;
            if (cell === "u")
              return (
                <Block
                  key={cols[j]?.label}
                  x={x}
                  y={rowY(i) - 15}
                  w={86}
                  h={30}
                  label="use"
                  fill={C.focus}
                />
              );
            if (cell === "o")
              return (
                <Block
                  key={cols[j]?.label}
                  x={x}
                  y={rowY(i) - 15}
                  w={86}
                  h={30}
                  label="optional"
                  dashed
                />
              );
            return (
              <Note
                key={cols[j]?.label}
                x={x + 43}
                y={rowY(i)}
                text="–"
                anchor="middle"
              />
            );
          })}
        </g>
      ))}
      <Block
        x={20}
        y={392}
        w={680}
        h={50}
        label="Thus Spoke Zakura"
        sub="Zakura + lightwalletd + dashboard on a local Regtest chain, for every row"
      />
    </Diagram>
  );
}

/** Build / local chain: what `ths start` runs and which port your code talks to. */
export function LocalStack() {
  return (
    <Diagram
      width={720}
      height={310}
      title="One THS instance. Everything listens on 127.0.0.1; your code picks the service that owns the data it needs."
    >
      <Block
        x={20}
        y={110}
        w={170}
        h={80}
        label="Your app"
        sub="zcash.js, scripts, tests"
        fill={C.focus}
      />

      <rect
        x={240}
        y={20}
        width={460}
        height={275}
        fill="none"
        stroke={border}
        strokeWidth={1.5}
        strokeDasharray="5 4"
      />
      <Label x={470} y={38} text="THS instance · 127.0.0.1" />

      <Block
        x={270}
        y={58}
        w={180}
        h={58}
        label="Dashboard + API"
        sub=":32805 · accounts 1–5"
      />
      <Block
        x={270}
        y={142}
        w={180}
        h={58}
        label="lightwalletd"
        sub=":9067 · gRPC, plaintext"
      />
      <Block
        x={500}
        y={142}
        w={180}
        h={58}
        label="Zakura"
        sub=":18232 RPC · :18233 P2P"
        fill={C.transparent}
      />

      <Arrow
        pts={[
          [190, 125],
          [230, 125],
          [230, 87],
          [270, 87],
        ]}
      />
      <Arrow
        pts={[
          [190, 171],
          [270, 171],
        ]}
      />
      <Tag x={230} y={171} text="sync, send" />
      <Arrow
        pts={[
          [105, 190],
          [105, 232],
          [590, 232],
          [590, 200],
        ]}
      />
      <Tag x={345} y={232} text="chain queries" fill={C.transparent} />
      <Arrow
        pts={[
          [450, 171],
          [500, 171],
        ]}
      />
      <Arrow
        pts={[
          [360, 116],
          [360, 142],
        ]}
      />

      <Note
        x={470}
        y={268}
        text={
          "Ports shift together with --port-offset.\nRead them from ths endpoints --json."
        }
        anchor="middle"
        size={12}
      />
    </Diagram>
  );
}

/** Build / first payment: who talks to whom during Alice's payment on THS. */
export function FirstPaymentSequence() {
  const lane = { code: 95, sdk: 270, lwd: 445, node: 620 };
  const y = (n: number) => 80 + n * 48;
  const scan = (n: number) => (
    <>
      <Note x={lane.code + 8} y={y(n)} text="sync()" />
      <Arrow
        pts={[
          [lane.node, y(n)],
          [lane.lwd, y(n)],
        ]}
      />
      <Arrow
        pts={[
          [lane.lwd, y(n)],
          [lane.sdk, y(n)],
        ]}
      />
      <Tag x={357} y={y(n)} text="compact blocks" fill={C.transparent} />
    </>
  );
  return (
    <Diagram
      width={720}
      height={640}
      title="Alice pays Bob on a THS sandbox. Your code drives zcash.js and the THS helper; zcash.js only talks to lightwalletd, which talks to Zakura."
    >
      <Block
        x={lane.code - 75}
        y={14}
        w={150}
        h={36}
        label="Your code"
        fill={C.focus}
      />
      <Block x={lane.sdk - 75} y={14} w={150} h={36} label="zcash.js" />
      <Block x={lane.lwd - 75} y={14} w={150} h={36} label="lightwalletd" />
      <Block
        x={lane.node - 75}
        y={14}
        w={150}
        h={36}
        label="Zakura (THS)"
        fill={C.transparent}
      />
      {Object.values(lane).map((x) => (
        <Wire
          key={x}
          pts={[
            [x, 50],
            [x, 625],
          ]}
          color={border}
          width={1}
        />
      ))}

      <Step x={30} y={y(0)} n={1} />
      <Arrow
        pts={[
          [lane.code, y(0)],
          [lane.node, y(0)],
        ]}
      />
      <Tag x={357} y={y(0)} text="withTestTHS: start a sandbox" />

      <Step x={30} y={y(1)} n={2} />
      {scan(1)}

      <Step x={30} y={y(2)} n={3} />
      <Arrow
        pts={[
          [lane.code, y(2)],
          [lane.sdk, y(2)],
        ]}
      />
      <Tag x={183} y={y(2)} text="accounts, addresses" />

      <Step x={30} y={y(3)} n={4} />
      <Arrow
        pts={[
          [lane.code, y(3)],
          [lane.node, y(3)],
        ]}
      />
      <Tag x={357} y={y(3)} text="fundAddress(Alice, 3 ZEC)" />

      <Step x={30} y={y(4)} n={5} />
      <Arrow
        pts={[
          [lane.code, y(4)],
          [lane.node, y(4)],
        ]}
      />
      <Tag x={357} y={y(4)} text="produceBlock(4): Alice can spend" />

      <Step x={30} y={y(5)} n={6} />
      {scan(5)}

      <Step x={30} y={y(6)} n={7} />
      <Arrow
        pts={[
          [lane.code, y(6)],
          [lane.sdk, y(6)],
        ]}
      />
      <Tag x={183} y={y(6)} text="propose 1 ZEC" />

      <Step x={30} y={y(7)} n={8} />
      <Arrow
        pts={[
          [lane.code, y(7)],
          [lane.sdk, y(7)],
        ]}
      />
      <Tag x={183} y={y(7)} text="send()" />
      <Note x={lane.sdk + 8} y={y(7)} text="build v6 tx, prove, sign" />

      <Step x={30} y={y(8)} n={9} />
      <Arrow
        pts={[
          [lane.sdk, y(8)],
          [lane.lwd, y(8)],
        ]}
      />
      <Tag x={357} y={y(8)} text="signed tx" />
      <Arrow
        pts={[
          [lane.lwd, y(8)],
          [lane.node, y(8)],
        ]}
      />
      <Tag x={532} y={y(8)} text="sendrawtransaction" />

      <Step x={30} y={y(9)} n={10} />
      <Arrow
        pts={[
          [lane.code, y(9)],
          [lane.node, y(9)],
        ]}
      />
      <Tag x={357} y={y(9)} text="produceBlock(3): 3 confirmations" />

      <Step x={30} y={y(10)} n={11} />
      {scan(10)}
      <Note x={lane.code + 8} y={y(10) + 16} text="wait()" />

      <Step x={30} y={y(11)} n={12} />
      <Tag x={190} y={y(11)} text="Bob: 1 ZEC" fill={C.ironwood} />
      <Tag x={350} y={y(11)} text="Alice: 1.9999 change" fill={C.ironwood} />
    </Diagram>
  );
}

/** Build / accept payments: one order from request to fulfilment. */
export function MerchantFlow() {
  const w = 155;
  return (
    <Diagram
      width={720}
      height={430}
      title="One order. Only the address paid attributes a receipt; the memo is a cross-check. Anything the rule cannot place goes to a person, and a reorg can take an accepted receipt back."
    >
      <Block
        x={20}
        y={20}
        w={200}
        h={80}
        label="Order"
        sub={"price and order ID,\naddress saved first"}
      />
      <Block
        x={260}
        y={20}
        w={200}
        h={80}
        label="Payment request"
        sub={"fresh unified address\nzcash: URI, memo = ID"}
        fill={C.focus}
      />
      <Block
        x={500}
        y={20}
        w={200}
        h={80}
        label="Customer pays"
        sub={"with or without\nthe memo"}
        dashed
      />

      <Block
        x={545}
        y={170}
        w={w}
        h={80}
        label="Wallet sync"
        sub={"complete scans\nonly"}
      />
      <Block
        x={370}
        y={170}
        w={w}
        h={80}
        label="Attribute"
        sub={"by address only;\nmemo cross-checks"}
        fill={C.focus}
      />
      <Block
        x={195}
        y={170}
        w={w}
        h={80}
        label="Confirmations"
        sub={"your depth policy;\na reorg can revoke"}
      />
      <Block
        x={20}
        y={170}
        w={w}
        h={80}
        label="Fulfil"
        sub={"once, recorded;\nrefunds keyed"}
        fill={C.ironwood}
      />
      <Block
        x={370}
        y={300}
        w={w}
        h={60}
        label="Review queue"
        sub="conflict or unknown"
        fill={C.orchard}
      />

      <Arrow
        pts={[
          [220, 60],
          [260, 60],
        ]}
      />
      <Arrow
        pts={[
          [460, 60],
          [500, 60],
        ]}
      />
      <Arrow
        pts={[
          [622, 100],
          [622, 170],
        ]}
      />
      <Arrow
        pts={[
          [545, 210],
          [525, 210],
        ]}
      />
      <Arrow
        pts={[
          [370, 210],
          [350, 210],
        ]}
      />
      <Arrow
        pts={[
          [195, 210],
          [175, 210],
        ]}
      />
      <Arrow
        pts={[
          [447, 250],
          [447, 300],
        ]}
      />

      <Label x={20} y={400} text="Order state" anchor="start" />
      <Tag x={190} y={400} text="unpaid" fill={C.sprout} />
      <Tag x={270} y={400} text="seen" />
      <Tag x={365} y={400} text="underpaid" fill={C.orchard} />
      <Tag x={460} y={400} text="paid" fill={C.ironwood} />
      <Tag x={545} y={400} text="overpaid" fill={C.orchard} />
    </Diagram>
  );
}

/** Build / exchange: deposit and withdrawal paths, including the TEX two-step. */
export function ExchangeFlows() {
  return (
    <Diagram
      width={720}
      height={480}
      title="Deposits arrive at a per-user address and are credited once, by output, after your confirmation depth. Paying a TEX address from shielded funds takes two transactions; if the second expires, the funds wait at the ephemeral address."
    >
      <Label x={20} y={22} text="Deposits" anchor="start" />
      <Block x={20} y={48} w={150} h={64} label="User's wallet" dashed />
      <Block
        x={230}
        y={40}
        w={200}
        h={50}
        label="Unified address"
        sub="Ironwood receiver"
        fill={C.ironwood}
      />
      <Block
        x={230}
        y={110}
        w={200}
        h={50}
        label="Transparent address"
        sub="public on chain"
        fill={C.transparent}
      />
      <Block
        x={500}
        y={60}
        w={200}
        h={80}
        label="Exchange wallet"
        sub={"credit once, by output,\nafter your depth"}
        fill={C.focus}
      />
      <Arrow
        pts={[
          [170, 65],
          [230, 65],
        ]}
      />
      <Arrow
        pts={[
          [170, 95],
          [200, 95],
          [200, 135],
          [230, 135],
        ]}
      />
      <Arrow
        pts={[
          [430, 65],
          [465, 65],
          [465, 85],
          [500, 85],
        ]}
      />
      <Arrow
        pts={[
          [430, 135],
          [465, 135],
          [465, 115],
          [500, 115],
        ]}
      />
      <Note
        x={600}
        y={172}
        text={"shield transparent deposits\ninto Ironwood"}
        anchor="middle"
        size={12}
      />

      <Wire
        pts={[
          [20, 215],
          [700, 215],
        ]}
        color={border}
        width={1}
      />

      <Label x={20} y={240} text="Withdrawals" anchor="start" />
      <Label x={230} y={356} text="Shielded funds to TEX" anchor="start" />
      <Block
        x={20}
        y={265}
        w={170}
        h={64}
        label="Exchange wallet"
        sub="propose, check, send"
        fill={C.focus}
      />
      <Block
        x={530}
        y={265}
        w={170}
        h={64}
        label="User's address"
        sub={"UA, t-address, or TEX\nfrom transparent funds"}
        dashed
      />
      <Arrow
        pts={[
          [190, 297],
          [530, 297],
        ]}
      />
      <Tag x={360} y={297} text="one transaction" />

      <Block
        x={230}
        y={370}
        w={160}
        h={64}
        label="Ephemeral t-addr"
        sub={"if step 2 expires,\nfunds wait here"}
        fill={C.transparent}
      />
      <Block
        x={530}
        y={370}
        w={170}
        h={64}
        label="TEX address"
        sub="e.g. another exchange"
        fill={C.transparent}
      />
      <Arrow
        pts={[
          [105, 329],
          [105, 402],
          [230, 402],
        ]}
      />
      <Tag x={160} y={402} text="step 1" />
      <Arrow
        pts={[
          [390, 402],
          [530, 402],
        ]}
      />
      <Tag x={460} y={402} text="step 2" />
      <Note
        x={460}
        y={455}
        text="transparent inputs only"
        anchor="middle"
        size={12}
      />
    </Diagram>
  );
}

/** Build / run a node: a production deployment and its listeners. */
export function NodeTopology() {
  return (
    <Diagram
      width={720}
      height={360}
      title="A typical deployment. Only P2P faces the internet; RPC stays on a private network and the admin listener on loopback."
    >
      <Block
        x={20}
        y={30}
        w={150}
        h={60}
        label="Zcash peers"
        sub="the internet"
        dashed
      />
      <Block
        x={250}
        y={20}
        w={220}
        h={110}
        label="zakurad"
        sub={
          ":8233 P2P (public)\n:8232 RPC (if configured)\n:8231 admin (loopback)"
        }
        fill={C.transparent}
      />
      <Block
        x={530}
        y={40}
        w={170}
        h={70}
        label="Your services"
        sub="monitoring, explorer"
        fill={C.focus}
      />
      <Block
        x={250}
        y={210}
        w={220}
        h={70}
        label="lightwalletd"
        sub="gRPC :9067, TLS in production"
      />
      <Block
        x={530}
        y={210}
        w={170}
        h={70}
        label="Wallet apps"
        sub="zcash.js"
        fill={C.focus}
      />
      <Block
        x={20}
        y={210}
        w={150}
        h={70}
        label="Monitoring"
        sub={"metrics,\n/healthy, /ready"}
      />

      <Arrow
        pts={[
          [170, 60],
          [250, 60],
        ]}
        both
      />
      <Arrow
        pts={[
          [530, 75],
          [470, 75],
        ]}
      />
      <Arrow
        pts={[
          [360, 210],
          [360, 130],
        ]}
      />
      <Tag x={360} y={170} text="JSON-RPC" fill={C.transparent} />
      <Arrow
        pts={[
          [530, 245],
          [470, 245],
        ]}
      />
      <Arrow
        pts={[
          [95, 210],
          [95, 110],
          [250, 110],
        ]}
      />

      <Note
        x={360}
        y={322}
        text={
          "Ports are the defaults for Mainnet. Testnet uses 18233 (P2P) and 18232 (RPC)."
        }
        anchor="middle"
        size={12}
      />
    </Diagram>
  );
}

/** Build / production: testing a payment across the NU7 boundary on THS. */
export function UpgradeBoundaryTest() {
  return (
    <Diagram
      width={720}
      height={200}
      title="ths start --nu7-height 150. A payment planned under NU6.3 commits to the old branch ID and cannot be mined from block 150 on; your app must plan and sign it again under NU7."
    >
      <Tag x={300} y={36} text="unbuilt proposal at 145" />
      <Arrow
        pts={[
          [300, 46],
          [300, 80],
        ]}
      />
      <Block
        x={40}
        y={80}
        w={340}
        h={54}
        label="NU6.3 rules, blocks 1–149"
        sub="branch ID 0x37a5165b"
      />
      <Block
        x={400}
        y={80}
        w={280}
        h={54}
        label="NU7 rules, block 150 on"
        sub="branch ID 0x77190ad9"
        fill={C.transparent}
      />
      <Arrow
        pts={[
          [300, 134],
          [300, 176],
          [540, 176],
          [540, 134],
        ]}
      />
      <Tag x={420} y={176} text="sent after 150: stale" fill={C.orchard} />
      <Tag x={625} y={176} text="propose again" fill={C.ironwood} />
    </Diagram>
  );
}
