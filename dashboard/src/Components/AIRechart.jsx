import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

import { Globe } from 'lucide-react';

import gray_png from '../assets/Grey.png';
import black_png from '../assets/Black.png';

const data = [
  { date: "8/11", active: 12000, new: 9000, bounce: 50, engaged: 140 },
  { date: "9/11", active: 11000, new: 8700, bounce: 48, engaged: 150 },
  { date: "10/11", active: 11500, new: 8800, bounce: 47, engaged: 135 },
  { date: "11/11", active: 13000, new: 9100, bounce: 46, engaged: 160 },
  { date: "12/11", active: 12500, new: 8900, bounce: 44, engaged: 155 },
  { date: "13/11", active: 11400, new: 8700, bounce: 45, engaged: 153 },
  { date: "14/11", active: 11800, new: 9200, bounce: 43, engaged: 170 },
];

const colors = {
  active: "#7C4DFF",
  new: "#FF9F1C",
  bounce: "#22C55E",
  engaged: "#3DB7FF",
};

// scale
const bounceScale = 200;
const engagedScale = 40;

const chartData = data.map((d) => ({
  ...d,
  bounce_scaled: d.bounce * bounceScale,
  engaged_scaled: d.engaged * engagedScale,
}));

// Tooltip
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const p = payload[0].payload;

  const Row = ({ color, label, value }) => (
    <div className="flex items-center mt-1 gap-3">
      <div
        style={{
          background: color,
        }}
        className={`w-2 h-2 rounded-xs-custom mr-2`}
      />
      <span className="text-xs">{label}</span>
      <span className="text-xs">{value}</span>
    </div>
  );

  return (
    <div
      style={{
        background: "#fff",
        padding: 14,
        borderRadius: 12,
        border: "1px solid #eee",
        boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
      }}
    >
      <p className="text-base-custom font-regular-custom">PC</p>
      <Row color={colors.active} label="Active Users" value={(p.active / 1000).toFixed(1) + "k"} />
      <Row color={colors.new} label="New Users" value={(p.new / 1000).toFixed(1) + "k"} />
      <Row color={colors.bounce} label="Bounce Rate" value={p.bounce + "%"} />
      <Row
        color={colors.engaged}
        label="Avg. Engagement"
        value={`${Math.floor(p.engaged / 60)}m ${p.engaged % 60}s`}
      />
    </div>
  );
};

const AIRechart = () => {
  return (
    <div className="max-w-[900px] bg-neutral-n100 rounded-2xl-custom">
      <div className="flex gap-3 items-center">
        <div><Globe size={24} className="text-neutral-n800" /></div>
        <div>
          <p className="text-xl-custom text-neutral-n800 font-medium-custom" >Website Performance</p>
          <p className="text-neutral-n600 text-sm-custom font-regular-custom">Average</p>
        </div>
      </div>


      <div style={{ height: 200, }}>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData} margin={{ top: 20, right: 20, left: 10, bottom: 0 }}>

            <CartesianGrid stroke="#e0e0e0" strokeDasharray="4 4" />

            <YAxis
              type="number"
              domain={["dataMin", "dataMax"]}
              tickCount={6}
              tickFormatter={() => ""} // hide ticks
              axisLine={false}
              tickLine={false}
              width={10}
            />

            <XAxis dataKey="date" tick={{ fill: "#001413", fontSize: 13 }} tickMargin={10} />

            <Tooltip content={<CustomTooltip />} />

            <Legend
              verticalAlign="bottom"
              align="center"
              height={36}
              wrapperStyle={{
                paddingTop: 10,
                fontSize: 12,
              }}
            />

            <Line dataKey="active" name="active users" stroke={colors.active} strokeWidth={3} dot={false} />
            <Line dataKey="new" name="new users" stroke={colors.new} strokeWidth={3} dot={false} />
            <Line dataKey="bounce_scaled" name="bounce rate" stroke={colors.bounce} strokeWidth={3} dot={false} />
            <Line dataKey="engaged_scaled" name="avg. engagement" stroke={colors.engaged} strokeWidth={3} dot={false} />

          </LineChart>

        </ResponsiveContainer>
      </div>

      <div className="mt-3-custom flex justify-between">
        <div className=" w-18 h-8 relative">
          <div className="w-8 h-8 absolute">
            <img src={black_png} alt="icon" className="h-8 w-8" />
          </div>
          <div className="w-8 h-8 absolute right-4">
            <img src={gray_png} alt="icon" className="h-8 w-8" /></div>
        </div>
        <div className="bg-primary-p100 rounded-xl-custom font-medium">
          <button className="font-medium-custom text-base-custom text-primary-p500 px-3-custom py-1-custom rounded-xl-custom">Get detailed</button>
        </div>
      </div>
    </div>
  );
}
export default AIRechart;
