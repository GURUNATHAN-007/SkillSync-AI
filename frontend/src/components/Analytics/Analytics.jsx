import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";

import { FaChartLine, FaFire, FaCode, FaBriefcase } from "react-icons/fa";

import "./Analytics.css";

const chartData = [
  { month: "Jan", score: 52 },
  { month: "Feb", score: 61 },
  { month: "Mar", score: 69 },
  { month: "Apr", score: 74 },
  { month: "May", score: 81 },
  { month: "Jun", score: 85 },
];

export default function Analytics() {
  return (
    <div className="analytics-grid">
      {/* Chart */}

      <div className="analytics-card chart-card">
        <div className="card-header">
          <div>
            <h2>Career Analytics</h2>
            <p>Resume performance over time</p>
          </div>

          <FaChartLine className="header-icon" />
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="score" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              tick={{ fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Area
              dataKey="score"
              stroke="#38bdf8"
              strokeWidth={3}
              fill="url(#score)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats */}

      <div className="analytics-card">
        <div className="mini-card">
          <FaBriefcase />
          <div>
            <h3>128</h3>
            <p>Applications</p>
          </div>
        </div>

        <div className="mini-card">
          <FaFire />
          <div>
            <h3>15</h3>
            <p>Coding Streak</p>
          </div>
        </div>

        <div className="mini-card">
          <FaCode />
          <div>
            <h3>67%</h3>
            <p>Roadmap</p>
          </div>
        </div>
      </div>
    </div>
  );
}
