"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function SkillsChart({ skills }: { skills: { name: string; level: number }[] }) {
  return (
    <div style={{ width: "100%", height: skills.length * 40 + 20 }}>
      <ResponsiveContainer>
        <BarChart data={skills} layout="vertical" margin={{ left: 24 }}>
          <XAxis type="number" domain={[0, 5]} hide />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{
              background: "#161b24",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 6,
              fontSize: 12,
              color: "#e2e8f0",
            }}
          />
          <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={10}>
            {skills.map((_, i) => (
              <Cell key={i} fill="#5b8cff" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
