import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from "recharts";

/* ────────────────────── PALETTE ────────────────────── */
const C = {
  navy: "#1B2A4A", slate: "#3D4F6F", gold: "#D4A843", rust: "#C45B3E",
  teal: "#2A8F8F", cream: "#FDF8F0", warmGray: "#E8E2D8", lightTeal: "#E6F4F1",
  dark: "#1A1A1A", muted: "#5C6370", white: "#FFFFFF",
  green: "#3A7D5C", amber: "#D4943A", red: "#B8443A", lightRust: "#FDF0EC",
  lightNavy: "#EEF1F6",
};

/* ────────────────────── TABS ────────────────────── */
const TABS = [
  { label: "Overview", icon: "📊" },
  { label: "Population", icon: "👥" },
  { label: "Economic", icon: "💰" },
  { label: "Housing", icon: "🏠" },
  { label: "Food Security", icon: "🍎" },
  { label: "Child Care", icon: "👶" },
  { label: "Health Access", icon: "🏥" },
];

/* ────────────────────── HELPERS ────────────────────── */
const Sev = ({ level }) => {
  const m = {
    critical: { bg: C.red, label: "Critical" },
    high: { bg: C.amber, label: "High Need" },
    moderate: { bg: C.gold, label: "Moderate" },
  };
  const s = m[level] || m.moderate;
  return (
    <span style={{ background: s.bg, color: "#fff", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600, letterSpacing: .3, textTransform: "uppercase" }}>
      {s.label}
    </span>
  );
};

const Card = ({ children, delay = 0, style = {} }) => (
  <div style={{
    background: C.white, borderRadius: 14, padding: "22px 20px",
    boxShadow: "0 1px 4px rgba(27,42,74,.07)", border: `1px solid ${C.warmGray}`,
    animation: `fadeUp .5s ease ${delay}ms both`, ...style,
  }}>{children}</div>
);

const Big = ({ value, sub, color = C.navy }) => (
  <div>
    <div style={{ fontSize: 38, fontWeight: 700, color, fontFamily: "var(--serif)", lineHeight: 1.1 }}>{value}</div>
    {sub && <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>{sub}</div>}
  </div>
);

const Gauge = ({ label, value, max = 100, color, suffix = "%", note, delay = 0 }) => (
  <div style={{ marginBottom: 18, animation: `fadeUp .5s ease ${delay}ms both` }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
      <span style={{ fontSize: 14, fontWeight: 500, color: C.dark }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 700, color }}>{value}{suffix}</span>
    </div>
    <div style={{ height: 10, borderRadius: 5, background: C.warmGray, overflow: "hidden" }}>
      <div style={{ height: "100%", borderRadius: 5, background: color, width: `${(typeof value === "number" ? value / max * 100 : 50)}%`, transition: "width 1s ease" }} />
    </div>
    {note && <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{note}</div>}
  </div>
);

const Callout = ({ color = C.teal, bg = C.lightTeal, title, children, delay = 0 }) => (
  <div style={{ marginTop: 22, padding: "18px 22px", background: bg, borderRadius: 12, borderLeft: `4px solid ${color}`, animation: `fadeUp .5s ease ${delay}ms both` }}>
    {title && <div style={{ fontSize: 13, fontWeight: 600, color, marginBottom: 4, textTransform: "uppercase", letterSpacing: .5 }}>{title}</div>}
    <div style={{ fontSize: 14, color: C.dark, lineHeight: 1.55 }}>{children}</div>
  </div>
);

const CompareRow = ({ label, harvey, marion, ks, bold }) => (
  <tr>
    <td style={{ padding: "10px 12px", fontSize: 14, fontWeight: bold ? 600 : 400, color: C.dark, borderBottom: `1px solid ${C.warmGray}` }}>{label}</td>
    <td style={{ padding: "10px 12px", fontSize: 14, fontWeight: 600, color: C.navy, borderBottom: `1px solid ${C.warmGray}`, textAlign: "right" }}>{harvey}</td>
    <td style={{ padding: "10px 12px", fontSize: 14, fontWeight: 600, color: C.slate, borderBottom: `1px solid ${C.warmGray}`, textAlign: "right" }}>{marion}</td>
    {ks !== undefined && <td style={{ padding: "10px 12px", fontSize: 14, fontWeight: 500, color: C.muted, borderBottom: `1px solid ${C.warmGray}`, textAlign: "right" }}>{ks}</td>}
  </tr>
);

const DataTable = ({ headers, children, delay = 0 }) => (
  <Card delay={delay} style={{ padding: 0, overflow: "hidden" }}>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: C.lightNavy }}>
          {headers.map((h, i) => (
            <th key={i} style={{ padding: "12px 12px", fontSize: 12, fontWeight: 600, color: C.slate, textTransform: "uppercase", letterSpacing: .5, textAlign: i === 0 ? "left" : "right", borderBottom: `2px solid ${C.warmGray}` }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </Card>
);

/* ────────────────────── TAB: OVERVIEW ────────────────────── */
const sdoh = [
  { domain: "Population Decline", icon: "👥", stat: "-0.85%", detail: "Marion Co. annual loss; Harvey at -0.5%", severity: "moderate" },
  { domain: "Economic Stability", icon: "💰", stat: "39%", detail: "of KS households below ALICE threshold", severity: "high" },
  { domain: "Housing", icon: "🏠", stat: "42.3%", detail: "YoY home price increase in Newton", severity: "critical" },
  { domain: "Food Security", icon: "🍎", stat: "19.1%", detail: "of KS children food insecure (up from 13.4%)", severity: "high" },
  { domain: "Child Care", icon: "👶", stat: "27%", detail: "of local demand met (Harvey & Marion combined)", severity: "critical" },
  { domain: "Health Access", icon: "🏥", stat: "67", detail: "rural KS hospitals at risk of closure (of 100)", severity: "critical" },
  { domain: "Federal Funding", icon: "📉", stat: "$4.05B", detail: "projected KS Medicaid loss over 10 years", severity: "critical" },
];

function OverviewTab() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Community Conditions at a Glance</h2>
        <p style={{ fontSize: 14, color: C.muted, margin: 0, lineHeight: 1.5 }}>
          Key indicators across the social determinants of health in Harvey &amp; Marion Counties, Kansas.
          Data compiled March 2026, covering 2022 through present.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
        {sdoh.map((d, i) => (
          <Card key={d.domain} delay={i * 70}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 22 }}>{d.icon}</span>
              <Sev level={d.severity} />
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, color: C.navy, lineHeight: 1.1, fontFamily: "var(--serif)" }}>{d.stat}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginTop: 6 }}>{d.domain}</div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.4, marginTop: 2 }}>{d.detail}</div>
          </Card>
        ))}
      </div>
      <Callout title="Why This Matters" delay={600}>
        These conditions don't exist in isolation. Housing instability affects health outcomes. Food insecurity impacts childhood development.
        Population loss shrinks the tax base that funds schools, infrastructure, and services. Economic hardship drives demand across every domain.
        UWHMC's model connects these dots through collective impact, direct service, and strategic community investment.
      </Callout>
    </div>
  );
}

/* ────────────────────── TAB: POPULATION ────────────────────── */
function PopulationTab() {
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Population &amp; Demographics</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Both counties are experiencing population decline, a trend common across rural Kansas. Marion County is shrinking faster, driven by domestic out-migration and deaths outpacing births.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <Card delay={100}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.teal, textTransform: "uppercase", letterSpacing: .5, marginBottom: 12 }}>Harvey County</div>
          <Big value="33,170" sub="Estimated population (2025)" />
          <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
            <div><div style={{ fontSize: 22, fontWeight: 700, color: C.rust }}>-0.5%</div><div style={{ fontSize: 12, color: C.muted }}>Annual change</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 700, color: C.navy }}>40.2</div><div style={{ fontSize: 12, color: C.muted }}>Median age</div></div>
          </div>
        </Card>
        <Card delay={200}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.teal, textTransform: "uppercase", letterSpacing: .5, marginBottom: 12 }}>Marion County</div>
          <Big value="11,474" sub="Estimated population (2026)" />
          <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
            <div><div style={{ fontSize: 22, fontWeight: 700, color: C.rust }}>-0.85%</div><div style={{ fontSize: 12, color: C.muted }}>Annual change</div></div>
            <div><div style={{ fontSize: 22, fontWeight: 700, color: C.navy }}>43.5</div><div style={{ fontSize: 12, color: C.muted }}>Median age</div></div>
          </div>
        </Card>
      </div>
      <DataTable headers={["Indicator", "Harvey Co.", "Marion Co."]} delay={300}>
        <CompareRow label="Racial Composition" harvey="81.2% White, 12.1% Hispanic" marion="92.7% White, 4.1% Hispanic" />
        <CompareRow label="Rural Classification" harvey="Part of Wichita MSA" marion="100% rural" />
        <CompareRow label="Life Expectancy" harvey="75.6 years" marion="76.6 years" />
      </DataTable>
      <Callout color={C.amber} bg={C.lightRust} title="Population Trend" delay={400}>
        Marion County lost 98 residents between 2023 and 2024 alone. Population decline erodes the local tax base, reduces political representation, and threatens the viability of essential services like schools, hospitals, and child care providers.
      </Callout>
    </div>
  );
}

/* ────────────────────── TAB: ECONOMIC ────────────────────── */
function EconomicTab() {
  const incomeData = [
    { name: "Harvey Co.", value: 73269, color: C.navy },
    { name: "Marion Co.", value: 64695, color: C.slate },
    { name: "Kansas", value: 74275, color: C.gold },
  ];
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Income &amp; Economic Stability</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Both counties show median household incomes below the Kansas statewide median of $74,275. Statewide, 39% of households fall below the ALICE threshold, earning above the poverty level but unable to afford basic essentials.
      </p>
      <Card delay={100} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: C.dark, margin: "0 0 16px" }}>Median Household Income</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={incomeData} layout="vertical" margin={{ left: 10, right: 40, top: 5, bottom: 5 }}>
            <XAxis type="number" domain={[0, 80000]} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12, fill: C.muted }} />
            <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 13, fill: C.dark, fontWeight: 500 }} />
            <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={30}>
              {incomeData.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <DataTable headers={["Indicator", "Harvey Co.", "Marion Co.", "Kansas"]} delay={200}>
        <CompareRow label="Median Household Income" harvey="$73,269" marion="$64,695" ks="$74,275" />
        <CompareRow label="Per Capita Income" harvey="$44,165" marion="$43,509" ks="—" />
        <CompareRow label="Poverty Rate" harvey="7.96%" marion="9.15%" ks="—" />
        <CompareRow label="Below ALICE Threshold" harvey="—" marion="—" ks="39%" bold />
        <CompareRow label="Unemployment (Dec 2025)" harvey="—" marion="—" ks="3.4%" />
      </DataTable>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
        <Card delay={300}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.red, textTransform: "uppercase", letterSpacing: .5, marginBottom: 6 }}>Minimum Wage Gap</div>
          <Big value="$7.25/hr" sub="Kansas minimum wage, unchanged since 2009" color={C.rust} />
          <div style={{ fontSize: 13, color: C.muted, marginTop: 10, lineHeight: 1.5 }}>
            A full-time minimum wage worker earns ~$15,000/year, more than $4,000 below the poverty line for a single parent with one child.
          </div>
        </Card>
        <Card delay={400}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, textTransform: "uppercase", letterSpacing: .5, marginBottom: 6 }}>ALICE Statewide</div>
          <Big value="39%" sub="of Kansas households below ALICE threshold (2022)" color={C.amber} />
          <div style={{ fontSize: 13, color: C.muted, marginTop: 10, lineHeight: 1.5 }}>
            Earning above the Federal Poverty Level but unable to afford housing, child care, food, transportation, and health care.
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ────────────────────── TAB: HOUSING ────────────────────── */
function HousingTab() {
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Housing Conditions</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Housing is one of the most acute pressure points for both counties. Newton's market is highly competitive, with a 42.3% year-over-year price increase. Aging housing stock (median year built: 1965) and near-zero functional vacancy compound the challenge.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { stat: "42.3%", label: "Price Increase", sub: "Newton YoY", color: C.red, icon: "📈" },
          { stat: "$185K", label: "Median Sale Price", sub: "Newton (Sept 2025)", color: C.navy, icon: "🏡" },
          { stat: "8 days", label: "Days on Market", sub: "Newton average", color: C.amber, icon: "⏱️" },
          { stat: "86/100", label: "Competitiveness", sub: "Redfin score", color: C.rust, icon: "🔥" },
        ].map((item, i) => (
          <Card key={i} delay={i * 80} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: item.color, fontFamily: "var(--serif)", lineHeight: 1.1 }}>{item.stat}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginTop: 6 }}>{item.label}</div>
            <div style={{ fontSize: 12, color: C.muted }}>{item.sub}</div>
          </Card>
        ))}
      </div>
      <Card delay={350} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: C.dark, margin: "0 0 18px" }}>Key Indicators</h3>
        <Gauge label="Severe Housing Cost Burden (Harvey)" value={8.7} color={C.amber} delay={400} />
        <Gauge label="Severe Housing Problems (Harvey)" value={10.9} color={C.rust} delay={450} />
        <Gauge label="Homeownership Rate (Harvey)" value={69.5} color={C.green} delay={500} />
        <Gauge label="Homeownership Rate (Marion, est.)" value={71} color={C.green} delay={550} />
      </Card>
      <DataTable headers={["Indicator", "Harvey Co.", "Marion Co."]} delay={600}>
        <CompareRow label="Total Housing Units" harvey="~18,806" marion="~6,100 (est.)" />
        <CompareRow label="Homeownership Rate" harvey="69.5%" marion="~71% (est.)" />
        <CompareRow label="Median Home Value (Newton)" harvey="$153,882 (ZHVI)" marion="N/A" />
        <CompareRow label="Average Rent (Newton)" harvey="$721/mo" marion="N/A" />
        <CompareRow label="Avg. Monthly Housing Cost" harvey="~$909/mo" marion="Lower (rural)" />
        <CompareRow label="Median Year Built" harvey="1965" marion="—" />
      </DataTable>
      <Callout color={C.rust} bg={C.lightRust} title="Statewide Context" delay={700}>
        Kansas entered 2025 as a seller's market with only 2 months of housing supply and a statewide median of $262,900 (up 6.5% YoY). While Kansas's cost of living index sits at 87.7 (12.3% below the national average), local markets like Newton are seeing affordability pressures grow rapidly, making this an increasingly urgent issue for workforce retention and family stability.
      </Callout>
    </div>
  );
}

/* ────────────────────── TAB: FOOD SECURITY ────────────────────── */
function FoodTab() {
  const trendData = [
    { year: "2021", rate: 13.4 },
    { year: "2022", rate: 19.1 },
  ];
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Food Security</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Food insecurity is a persistent challenge, especially for children. Following the expiration of pandemic-era supports, child food insecurity statewide spiked from 13.4% to 19.1%, with every Kansas county seeing increases.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <Card delay={100}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.red, textTransform: "uppercase", letterSpacing: .5, marginBottom: 12 }}>Child Food Insecurity (Statewide)</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trendData} margin={{ left: 0, right: 20, top: 10, bottom: 5 }}>
              <XAxis dataKey="year" tick={{ fontSize: 13, fill: C.dark }} />
              <YAxis domain={[0, 25]} tickFormatter={v => `${v}%`} tick={{ fontSize: 12, fill: C.muted }} />
              <Tooltip formatter={v => `${v}%`} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }} />
              <Bar dataKey="rate" radius={[6, 6, 0, 0]} barSize={50}>
                <Cell fill={C.amber} />
                <Cell fill={C.red} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 6, textAlign: "center" }}>131,430 Kansas children food insecure in 2022</div>
        </Card>
        <Card delay={200}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, textTransform: "uppercase", letterSpacing: .5, marginBottom: 12 }}>Harvey County</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.navy, fontFamily: "var(--serif)", lineHeight: 1 }}>18.5%</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginTop: 4 }}>of Children Food Insecure</div>
              <div style={{ fontSize: 13, color: C.muted }}>~4,160 food-insecure individuals total (12% overall)</div>
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.rust, fontFamily: "var(--serif)", lineHeight: 1 }}>11.6%</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginTop: 4 }}>Marion Co. Food Insecure</div>
              <div style={{ fontSize: 13, color: C.muted }}>10.1% with limited food access</div>
            </div>
          </div>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {[
          { stat: "3rd", label: "From Last", sub: "KS SNAP accessibility rank among states", icon: "📋" },
          { stat: "$7.25", label: "Minimum Wage", sub: "Unchanged since 2009", icon: "💵" },
          { stat: "2018", label: "Last Grocery Store", sub: "Hesston has been without one since", icon: "🏪" },
        ].map((item, i) => (
          <Card key={i} delay={300 + i * 80} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.navy, fontFamily: "var(--serif)" }}>{item.stat}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginTop: 4 }}>{item.label}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{item.sub}</div>
          </Card>
        ))}
      </div>
      <Callout title="Pandemic Cliff" delay={600}>
        The spike in child food insecurity followed the expiration of enhanced SNAP benefits, the expanded child tax credit, and free school meals. These weren't new problems; pandemic-era supports were temporarily masking them. Potential federal reductions to SNAP benefits would compound this challenge further.
      </Callout>
    </div>
  );
}

/* ────────────────────── TAB: CHILD CARE ────────────────────── */
function ChildCareTab() {
  const localData = [
    { name: "Harvey Co.", met: 25, unmet: 75 },
    { name: "Marion Co.", met: 33, unmet: 67 },
  ];
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Child Care Access</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Licensed child care supply meets only 49% of potential demand statewide (down from 54% in 2019). Locally, the picture is worse: only 27% of combined two-county demand is met, with 1,613 additional slots needed.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
        {[
          { stat: "1,613", label: "Slots Needed", sub: "Combined two-county gap", color: C.red },
          { stat: "27%", label: "Demand Met", sub: "Harvey & Marion combined", color: C.amber },
          { stat: "-2", label: "Net Facilities Lost", sub: "Harvey Co. since 2024", color: C.rust },
        ].map((item, i) => (
          <Card key={i} delay={i * 80} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: item.color, fontFamily: "var(--serif)", lineHeight: 1.1 }}>{item.stat}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginTop: 8 }}>{item.label}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{item.sub}</div>
          </Card>
        ))}
      </div>
      <Card delay={250} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: C.dark, margin: "0 0 14px" }}>Local Capacity by County</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={localData} margin={{ left: 0, right: 20, top: 10, bottom: 5 }}>
            <XAxis dataKey="name" tick={{ fontSize: 13, fill: C.dark }} />
            <YAxis tickFormatter={v => `${v}%`} domain={[0, 100]} tick={{ fontSize: 12, fill: C.muted }} />
            <Tooltip formatter={v => `${v}%`} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }} />
            <Bar dataKey="met" name="Demand Met" fill={C.teal} radius={[6, 6, 0, 0]} barSize={40} />
            <Bar dataKey="unmet" name="Unmet Demand" fill={C.warmGray} radius={[6, 6, 0, 0]} barSize={40} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <DataTable headers={["Indicator", "Harvey Co.", "Marion Co."]} delay={350}>
        <CompareRow label="Children Under 6" harvey="2,450" marion="710" />
        <CompareRow label="All Parents Working" harvey="1,814" marion="388" />
        <CompareRow label="Demand Met" harvey="25%" marion="33%" bold />
        <CompareRow label="Additional Slots Needed" harvey="1,352" marion="261" bold />
        <CompareRow label="Licensed Facilities" harvey="39 (4 ctrs, 24 family)" marion="16 (2 ctrs, 12 family)" />
        <CompareRow label="FT/FY Enrolled" harvey="358" marion="106" />
        <CompareRow label="Licensed Capacity" harvey="540" marion="249" />
        <CompareRow label="Evening/Weekend Care" harvey="2 homes only" marion="None" />
        <CompareRow label="Infant Cost (Center)" harvey="$290/wk" marion="—" />
        <CompareRow label="Infant Cost (Family Home)" harvey="$181/wk" marion="$126/wk" />
        <CompareRow label="Child Care Cost Burden" harvey="26.3% of HH income" marion="17.9% of HH income" />
      </DataTable>
      <Callout title="Statewide Context" delay={500}>
        An estimated 37-44% of Kansans live in a child care desert. 15 of 105 counties had zero licensed infant/toddler openings. Only 6.4% of programs offered evening hours, 3.6% weekend care, and 1.2% overnight. Despite nearly 12,000 children enrolled in the subsidy program, only 12.5% of eligible children participate.
      </Callout>
      <Callout color={C.green} bg="#EDF6F0" title="UWHMC Response" delay={600}>
        The Early Childhood Initiative, Harvey County Child Care Task Force, and Child Care Zones Year 2 grant are working to expand capacity. The ECBG SFY2027 application ($236,960) targets 121 children ages 0-4 across five partners. The Kansas Child Care Capacity Accelerator has created 5,101 new slots statewide, with nearly 30% (1,496) for infants.
      </Callout>
    </div>
  );
}

/* ────────────────────── TAB: HEALTH ────────────────────── */
function HealthTab() {
  const providerData = [
    { metric: "Primary Care", harvey: 1353, marion: 5856 },
    { metric: "Mental Health", harvey: 206, marion: 1299 },
    { metric: "Dentist", harvey: 1352, marion: 2374 },
  ];
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: C.navy, margin: "0 0 6px", fontFamily: "var(--serif)" }}>Health &amp; Health Care Access</h2>
      <p style={{ fontSize: 14, color: C.muted, margin: "0 0 24px", lineHeight: 1.5 }}>
        Kansas has more rural hospitals at risk of closure than any other state. 67 of 100 rural hospitals face closure risk, with 26-30 at immediate risk. 87% of Kansas hospitals are operating in the red, with a median operating margin of negative 12.7%.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <Card delay={100}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.red, textTransform: "uppercase", letterSpacing: .5, marginBottom: 8 }}>Hospital Crisis</div>
          <Big value="67 of 100" sub="Rural KS hospitals at risk of closure" color={C.red} />
          <div style={{ marginTop: 16 }}>
            <Gauge label="Operating in the Red" value={87} color={C.red} suffix="%" delay={150} />
            <Gauge label="Median Operating Margin (KS)" value={12.7} max={20} color={C.rust} suffix="%" note="Negative; national avg is -3.8%" delay={200} />
          </div>
        </Card>
        <Card delay={200}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, textTransform: "uppercase", letterSpacing: .5, marginBottom: 8 }}>Federal Funding Impact</div>
          <Big value="$4.05B" sub="Projected KS Medicaid loss over 10 years" color={C.rust} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
            <div style={{ fontSize: 14, color: C.dark, lineHeight: 1.5 }}>
              <strong style={{ color: C.red }}>Year 1:</strong> $826M in combined state &amp; federal Medicaid funds. Hospitals alone lose $664M.
            </div>
            <div style={{ fontSize: 14, color: C.dark, lineHeight: 1.5 }}>
              <strong style={{ color: C.navy }}>Decade total:</strong> Hospitals face $2.8B in cuts. An est. 13,000 fewer Kansans could enroll.
            </div>
          </div>
        </Card>
      </div>
      <Card delay={300} style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: C.dark, margin: "0 0 14px" }}>Provider-to-Population Ratios</h3>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Lower ratios mean better access. Marion County's provider shortages are especially severe.</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={providerData} margin={{ left: 0, right: 20, top: 10, bottom: 5 }}>
            <XAxis dataKey="metric" tick={{ fontSize: 13, fill: C.dark }} />
            <YAxis tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} tick={{ fontSize: 12, fill: C.muted }} />
            <Tooltip formatter={v => `1 : ${v.toLocaleString()}`} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }} />
            <Bar dataKey="harvey" name="Harvey Co." fill={C.navy} radius={[6, 6, 0, 0]} barSize={30} />
            <Bar dataKey="marion" name="Marion Co." fill={C.rust} radius={[6, 6, 0, 0]} barSize={30} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <DataTable headers={["Indicator", "Harvey Co.", "Marion Co."]} delay={400}>
        <CompareRow label="Life Expectancy" harvey="75.6 years" marion="76.6 years" />
        <CompareRow label="Uninsured Rate" harvey="11% (6% children)" marion="11.1%" />
        <CompareRow label="Frequent Mental Distress" harvey="16.9%" marion="16.4%" />
        <CompareRow label="Adult Obesity" harvey="37.3%" marion="38.7%" />
        <CompareRow label="Infant Mortality (per 1,000)" harvey="8.9" marion="—" />
        <CompareRow label="Suicide Rate (age-adj)" harvey="16.0" marion="—" />
        <CompareRow label="Injury Death Rate" harvey="—" marion="111.7" />
        <CompareRow label="Feel Lonely" harvey="35.5%" marion="—" />
        <CompareRow label="Exercise Access" harvey="73.6%" marion="55%" />
        <CompareRow label="Smoking Rate" harvey="15.2%" marion="—" />
        <CompareRow label="Excessive Drinking" harvey="17.9%" marion="—" />
        <CompareRow label="Drug Overdose Rate" harvey="15.7" marion="—" />
        <CompareRow label="Prenatal Care Gap" harvey="—" marion="—" />
        <CompareRow label="Drinking Water Violations" harvey="None" marion="Yes" bold />
      </DataTable>
      <Callout color={C.rust} bg={C.lightRust} title="Compounding Pressure" delay={550}>
        Kansas is one of only 10 states that has not expanded Medicaid. Medicaid reimburses about 65 cents per dollar of care. The One Big Beautiful Bill Act (signed July 4, 2025) cuts reimbursement by 10% annually starting in 2028. A recent CMS-approved increase in the state Medicaid provider tax (3% to 6%) provides a temporary buffer, but hospital leaders describe it as a short window before deeper federal cuts begin. 1 in 5 Kansas babies is born to a mother who did not receive routine prenatal care.
      </Callout>
    </div>
  );
}

/* ────────────────────── MAIN DASHBOARD ────────────────────── */
export default function Dashboard() {
  const [tab, setTab] = useState(0);
  const panels = [<OverviewTab />, <PopulationTab />, <EconomicTab />, <HousingTab />, <FoodTab />, <ChildCareTab />, <HealthTab />];

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: C.cream, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@400;600;700&display=swap');
        :root { --serif: 'Source Serif 4', Georgia, serif; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 0; width: 0; }
      `}</style>

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${C.navy} 0%, ${C.slate} 100%)`, padding: "32px 32px 24px", color: C.white }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", opacity: .7, marginBottom: 8 }}>
            United Way of Harvey &amp; Marion Counties
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px", fontFamily: "var(--serif)", lineHeight: 1.2 }}>
            Community Conditions Dashboard
          </h1>
          <p style={{ fontSize: 14, opacity: .8, margin: 0, maxWidth: 620, lineHeight: 1.5 }}>
            A snapshot of the social determinants shaping well-being in Harvey &amp; Marion Counties, Kansas. Data compiled March 2026.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.warmGray}`, position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", overflowX: "auto", padding: "0 32px" }}>
          {TABS.map((t, i) => (
            <button key={t.label} onClick={() => setTab(i)} style={{
              padding: "13px 16px", fontSize: 13, fontWeight: tab === i ? 700 : 500,
              color: tab === i ? C.navy : C.muted, background: "none", border: "none", cursor: "pointer",
              borderBottom: tab === i ? `3px solid ${C.gold}` : "3px solid transparent",
              transition: "all .2s", whiteSpace: "nowrap", fontFamily: "'DM Sans',sans-serif",
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <span style={{ fontSize: 15 }}>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div key={tab} style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 32px 48px" }}>
        {panels[tab]}
      </div>

      {/* Footer */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 32px", fontSize: 12, color: C.muted, textAlign: "center", borderTop: `1px solid ${C.warmGray}`, paddingTop: 20 }}>
        Sources: U.S. Census Bureau ACS 2023; United For ALICE 2024; Child Care Aware of Kansas PIT Data (March 2026); County Health Rankings 2025;
        Kansas Action for Children (2024 Kids Count); Kansas Appleseed; Center for Healthcare Quality &amp; Payment Reform; Manatt Health/REACH Healthcare Foundation;
        Redfin; Zillow; CEDBR Kansas Economic Outlook; Kansas Children's Cabinet; UWHMC Resource Navigation Data (FY2025-26).
      </div>
    </div>
  );
}
