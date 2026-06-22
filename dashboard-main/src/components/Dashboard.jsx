// src/components/Dashboard.jsx
import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { FolderOpen, Users, CheckCircle2, Clock, AlertCircle, TrendingUp, Zap } from "lucide-react";
import { PROJECTS, RECENT_ACTIVITY } from "../data/projects";
import { format } from "date-fns";

const overallProgressData = PROJECTS.map((p) => ({
  name: p.shortName,
  progress: p.progress,
  fill: p.progress > 50 ? "#F5C400" : p.progress > 20 ? "#3B82F6" : "#9CA3AF",
}));

const activityIcons = {
  complete: <CheckCircle2 size={15} className="text-green-500" />,
  update: <Clock size={15} className="text-blue-500" />,
  new: <AlertCircle size={15} className="text-yellow-500" />,
};

export default function Dashboard() {
  const [now, setNow] = useState(new Date());
  const [showAllRecent, setShowAllRecent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain scrollable-smooth bg-gradient-to-br from-white via-[#FFFBEA]/40 to-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">
            {greeting}, Team! 👋
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            KESCO Summer Internship 2026 · Overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-gray-400 font-medium">
              {format(now, "EEEE, d MMM yyyy")}
            </p>
            <p className="text-lg font-display font-bold text-gray-800 tabular-nums">
              {format(now, "HH:mm:ss")}
            </p>
          </div>
          <div className="w-px h-10 bg-gray-200" />
          <span className="text-xs bg-yellow-100 text-yellow-700 font-semibold px-3 py-1.5 rounded-full border border-yellow-200">
            June 08 – Jul 18, 2026
          </span>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-4">
          <KpiCard
            icon={<FolderOpen className="text-yellow-600" size={22} />}
            label="Total Projects"
            value="4"
            sub="Across all domains"
            bg="from-yellow-50 to-yellow-100/60"
          />
          <KpiCard
            icon={<Users className="text-blue-500" size={22} />}
            label="Team Members"
            value="13"
            sub="Actively contributing"
            bg="from-blue-50 to-blue-100/60"
          />
          {/* Project Status */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm p-2">
  <div className="flex items-center justify-between mb-3">
  <span className="text-sm text-gray-600">
    Overall Completion
  </span>

  <span className="font-bold text-[#D79A00]">
    20%
  </span>
</div>

<div className="flex gap-1 mb-4">
  {[...Array(16)].map((_, i) => (
    <div
      key={i}
      className={`h-3 flex-1 rounded-sm transition-all ${
        i < 2
          ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
          : "bg-gray-200"
      }`}
    />
  ))}
</div>



  {/* Compact Milestones */}
  <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
    <div className="flex items-center gap-2">
      <span className="text-green-600 font-bold">✓</span>
      <span className="text-gray-700">Collection</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="text-green-600 font-bold">✓</span>
      <span className="text-gray-700">Cleaning</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="text-yellow-600 font-bold">◐</span>
      <span className="text-gray-700">Analysis</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="text-gray-400 font-bold">○</span>
      <span className="text-gray-700">Validation</span>
    </div>

    <div className="flex items-center gap-2">
      <span className="text-gray-400 font-bold">○</span>
      <span className="text-gray-700">Presentation</span>
    </div>
  </div>
</div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Project Progress Bar */}
          <GlassCard title="Project Progress Overview" icon={<TrendingUp size={16} />}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={overallProgressData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6B7280" }} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} unit="%" domain={[0, 100]} />
                <Tooltip
                  formatter={(v) => [`${v}%`, "Progress"]}
                  contentStyle={{ borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 12 }}
                />
                <Bar dataKey="progress" radius={[6, 6, 0, 0]}>
                  {overallProgressData.map((e, i) => (
                    <Cell key={i} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Monthly Load Trend */}
          <GlassCard title="Monthly Load Forecast vs Actual (MW)" icon={<Zap size={16} />}>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={PROJECTS[0].chartData.bar}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} unit="MW" />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="forecast" stroke="#F5C400" strokeWidth={2.5} dot={{ r: 4 }} name="Forecast" />
                <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} name="Actual" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Second charts row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Consumer Segmentation Pie */}
          <GlassCard title="Consumer Segmentation (CBA)" icon={<Users size={16} />}>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie
                    data={PROJECTS[1].chartData.pie}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={62}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {PROJECTS[1].chartData.pie.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}%`]} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {PROJECTS[1].chartData.pie.map((s) => (
                  <div key={s.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                    <span className="text-xs text-gray-600 flex-1">{s.name}</span>
                    <span className="text-xs font-bold text-gray-800">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* AT&C Loss per Division */}
          <GlassCard title="AT&C Loss % by Division (RGA)" icon={<AlertCircle size={16} />}>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={PROJECTS[2].chartData.bar} barSize={22}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="division" tick={{ fontSize: 11, fill: "#6B7280" }} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} unit="%" domain={[0, 50]} />
                <Tooltip
                  formatter={(v) => [`${v}%`, "AT&C Loss"]}
                  contentStyle={{ borderRadius: 10, fontSize: 12 }}
                />
                <Bar dataKey="loss" radius={[5, 5, 0, 0]}>
                  {PROJECTS[2].chartData.bar.map((e, i) => (
                    <Cell key={i} fill={e.loss > 35 ? "#EF4444" : e.loss > 25 ? "#F59E0B" : "#10B981"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Recent Activity */}
        <GlassCard
          title="Recent Activity"
          rightAction={
            <button
              type="button"
              onClick={() => setShowAllRecent((prev) => !prev)}
              className="text-xs font-semibold text-yellow-600 hover:underline"
            >
              {showAllRecent ? 'Show less' : 'View all'}
            </button>
          }
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 font-medium border-b border-gray-100">
                <th className="text-left pb-2">Activity</th>
                <th className="text-left pb-2">Project</th>
                <th className="text-left pb-2">Member</th>
                <th className="text-left pb-2">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(showAllRecent ? RECENT_ACTIVITY : RECENT_ACTIVITY.slice(0, 4)).map((a, i) => (
                <tr key={i} className="hover:bg-yellow-50/40 transition-colors">
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2">
                      {activityIcons[a.type]}
                      <span className="text-gray-700 font-medium">{a.task}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-4 text-gray-500 text-xs">{a.project}</td>
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-yellow-200 flex items-center justify-center text-[10px] font-bold text-yellow-800">
                        {a.avatar}
                      </span>
                      <span className="text-gray-600 text-xs">{a.member}</span>
                    </div>
                  </td>
                  <td className="py-2.5 text-gray-400 text-xs">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>

        {/* Footer Banner */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#F5C400]/20 to-yellow-50 rounded-2xl px-6 py-4 border border-yellow-200/60">
          <div className="flex items-center gap-3">
            <Zap size={20} className="text-yellow-500" />
            <div>
              <p className="text-sm font-bold text-gray-800">Every task brings us closer to a brighter tomorrow.</p>
              <p className="text-xs text-gray-500">Let's keep the momentum going!</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-700">KESCO</p>
            <p className="text-xs text-gray-400">Powering Lives. Energizing Future.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value, sub, bg }) {
  return (
    <div className={`bg-gradient-to-br ${bg} rounded-2xl border border-white/60 shadow-sm p-5 flex items-start gap-4`}>
      <div className="w-10 h-10 bg-white/70 rounded-xl flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
        <p className="text-3xl font-display font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

function GlassCard({ title, icon, children, rightAction }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
          {icon && <span className="text-yellow-600">{icon}</span>}
          {title}
        </div>
        {rightAction}
      </div>
      {children}
    </div>
  );
}