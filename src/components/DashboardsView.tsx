import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowLeft, ArrowRight, Layers, X } from 'lucide-react';
import {
  CHANNEL_METRICS,
  COHORT_DATA,
  DASHBOARD_BLUEPRINTS,
  REVENUE_SERIES,
  type ChannelKey,
  type DashboardBlueprint,
  type TimeframeKey,
} from '../data/portfolioData';
import { TiltCard } from './TiltCard';

interface DashboardsViewProps {
  onBackHome: () => void;
  onOpenBooking: (topic?: string) => void;
}

const TIMEFRAMES: TimeframeKey[] = ['30D', '90D', '12M'];
const CHANNELS: ChannelKey[] = ['All', 'Meta', 'Google', 'LinkedIn'];

const getAccentBg = (accent: DashboardBlueprint['accent']) => {
  switch (accent) {
    case 'lime':
      return 'bg-[#D9F99D]';
    case 'lavender':
      return 'bg-[#DDD6FE]';
    case 'peach':
      return 'bg-[#FED7AA]';
  }
};

const getCohortShade = (value: number | null) => {
  if (value === null) return 'bg-transparent text-[#77767B]';
  if (value >= 90) return 'bg-[#1C1B1C] text-white';
  if (value >= 84) return 'bg-[#D9F99D] text-[#1C1B1C]';
  if (value >= 78) return 'bg-[#ECFCCB] text-[#1C1B1C]';
  return 'bg-[#F1EDE9] text-[#1C1B1C]';
};

export const DashboardsView: React.FC<DashboardsViewProps> = ({
  onBackHome,
  onOpenBooking,
}) => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('12M');
  const [channel, setChannel] = useState<ChannelKey>('All');
  const [selectedBlueprint, setSelectedBlueprint] = useState<DashboardBlueprint | null>(null);

  const channelList = CHANNEL_METRICS[timeframe];

  const activeSummary = useMemo(() => {
    const filtered =
      channel === 'All' ? channelList : channelList.filter((item) => item.channel === channel);
    const totalRevenue = filtered.reduce((sum, item) => sum + item.revenue, 0);
    const totalSpend = filtered.reduce((sum, item) => sum + item.spend, 0);
    const totalConversions = filtered.reduce((sum, item) => sum + item.conversions, 0);
    const blendedRoas = totalSpend > 0 ? totalRevenue / totalSpend : 0;
    const blendedCac = totalConversions > 0 ? (totalSpend * 1000) / totalConversions : 0;

    return {
      revenue: totalRevenue,
      spend: totalSpend,
      roas: blendedRoas,
      cac: blendedCac,
      conversions: totalConversions,
    };
  }, [channel, channelList]);

  const seriesData = useMemo(() => {
    const base = REVENUE_SERIES[timeframe];
    if (channel === 'All') return base;
    const selectedMetric = channelList.find((item) => item.channel === channel);
    const shareFactor = selectedMetric ? selectedMetric.share / 100 : 1;
    const roasFactor = selectedMetric ? selectedMetric.roas / 3.8 : 1;

    return base.map((point) => {
      const scaledSpend = Number((point.adSpend * shareFactor).toFixed(1));
      const scaledRev = Number((point.revenue * shareFactor * roasFactor).toFixed(1));
      return {
        period: point.period,
        adSpend: scaledSpend,
        revenue: scaledRev,
        roas: scaledSpend > 0 ? Number((scaledRev / scaledSpend).toFixed(2)) : 0,
      };
    });
  }, [timeframe, channel, channelList]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
      {/* Top Intro Row */}
      <div className="flex flex-col gap-6 pb-8 border-b border-[#C8C5CB]/35">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#47464B] hover:text-[#1C1B1C] transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#47464B] mb-2">
              Interactive BI Showcase · Representative Portfolio Dataset
            </p>
            <h1
              className="text-[#1C1B1C] font-medium text-balance"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                lineHeight: '1.08',
                letterSpacing: '-0.02em',
              }}
            >
              Executive Growth <em className="italic font-normal">&amp; Attribution Suite.</em>
            </h1>
            <p className="mt-3 text-[16px] text-[#47464B] max-w-2xl leading-[1.55]">
              Explore how paid media spend, CRM pipeline revenue, and retention cohorts come
              together in one unified founder dashboard.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('BI Dashboards')}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shrink-0 hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <span>Request custom build</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div
            role="group"
            aria-label="Filter by channel"
            className="inline-flex items-center gap-1 p-1 bg-[#F1EDE9] rounded-xl"
          >
            {CHANNELS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChannel(item)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  channel === item
                    ? 'bg-white text-[#1C1B1C] shadow-xs'
                    : 'text-[#47464B] hover:text-[#1C1B1C]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Select timeframe"
            className="inline-flex items-center gap-1 p-1 bg-[#F1EDE9] rounded-xl"
          >
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                  timeframe === tf
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#47464B] hover:text-[#1C1B1C]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4-Column KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 my-8">
        <div className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-5">
          <p className="text-xs font-bold text-[#47464B]">Attributed Revenue</p>
          <p className="mt-2 text-2xl md:text-3xl font-bold text-[#1C1B1C] tabular-nums">
            ${activeSummary.revenue.toFixed(1)}K
          </p>
          <p className="mt-1 text-xs text-[#47464B] tabular-nums">
            {channel} · {timeframe}
          </p>
        </div>

        <div className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-5">
          <p className="text-xs font-bold text-[#47464B]">Total Ad Spend</p>
          <p className="mt-2 text-2xl md:text-3xl font-bold text-[#1C1B1C] tabular-nums">
            ${activeSummary.spend.toFixed(1)}K
          </p>
          <p className="mt-1 text-xs text-[#47464B] tabular-nums">
            {activeSummary.conversions.toLocaleString()} conversions
          </p>
        </div>

        <div className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-5">
          <p className="text-xs font-bold text-[#47464B]">Blended ROAS</p>
          <p className="mt-2 text-2xl md:text-3xl font-bold text-[#1C1B1C] tabular-nums">
            {activeSummary.roas.toFixed(2)}x
          </p>
          <p className="mt-1 text-xs text-[#47464B]">Revenue / Spend ratio</p>
        </div>

        <div className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-5">
          <p className="text-xs font-bold text-[#47464B]">Blended CAC</p>
          <p className="mt-2 text-2xl md:text-3xl font-bold text-[#1C1B1C] tabular-nums">
            ${Math.round(activeSummary.cac)}
          </p>
          <p className="mt-1 text-xs text-[#47464B]">Cost per acquired customer</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Revenue vs Spend Trend */}
        <article className="lg:col-span-8 bg-white border border-[#C8C5CB]/45 rounded-2xl p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <div>
              <h2 className="text-[18px] font-bold text-[#1C1B1C]">Revenue vs. Ad Spend</h2>
              <p className="text-xs text-[#47464B]">
                Values in $K · Hover points to inspect period ROAS
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#47464B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#1C1B1C]" aria-hidden="true" />
                Revenue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#A3C94A]" aria-hidden="true" />
                Ad Spend
              </span>
            </div>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seriesData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1C1B1C" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#1C1B1C" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D9F99D" stopOpacity={0.65} />
                    <stop offset="95%" stopColor="#D9F99D" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E0DB" vertical={false} />
                <XAxis
                  dataKey="period"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#47464B', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#47464B', fontSize: 12 }}
                  tickFormatter={(v) => `$${v}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#C8C5CB',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#1C1B1C',
                  }}
                  formatter={(value, name) => [
                    `$${Number(value ?? 0).toFixed(1)}K`,
                    name === 'revenue' ? 'Revenue' : 'Ad Spend',
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#1C1B1C"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="adSpend"
                  stroke="#84A92C"
                  strokeWidth={2}
                  fill="url(#spendGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* Channel Efficiency Comparison */}
        <article className="lg:col-span-4 bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-[18px] font-bold text-[#1C1B1C]">Channel ROAS</h2>
            <p className="text-xs text-[#47464B] mb-5">Return on ad spend by platform ({timeframe})</p>

            <div className="w-full h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={channelList} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E0DB" vertical={false} />
                  <XAxis
                    dataKey="channel"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#47464B', fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 4.5]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#47464B', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#C8C5CB',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                    formatter={(val) => [`${Number(val ?? 0).toFixed(2)}x`, 'ROAS']}
                  />
                  <Bar dataKey="roas" fill="#1C1B1C" radius={[8, 8, 0, 0]} barSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#C8C5CB]/30 flex flex-col gap-2 text-xs">
            {channelList.map((item) => (
              <div key={item.channel} className="flex items-center justify-between text-[#47464B]">
                <span className="font-bold text-[#1C1B1C]">{item.channel}</span>
                <span className="tabular-nums">
                  ${item.spend}K spend · ${item.cac} CAC
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* Cohort Retention Matrix */}
      <article className="bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 mb-12 overflow-x-auto">
        <div className="mb-4">
          <h2 className="text-[18px] font-bold text-[#1C1B1C]">Monthly Cohort Retention</h2>
          <p className="text-xs text-[#47464B]">
            Percentage of acquired customers active in each subsequent month
          </p>
        </div>

        <table className="w-full min-w-[540px] border-separate border-spacing-y-1.5 border-spacing-x-1.5 text-sm">
          <thead>
            <tr className="text-left text-xs text-[#47464B]">
              <th className="py-1.5 px-2 font-bold">Cohort</th>
              <th className="py-1.5 px-2 text-center font-bold">M0</th>
              <th className="py-1.5 px-2 text-center font-bold">M1</th>
              <th className="py-1.5 px-2 text-center font-bold">M2</th>
              <th className="py-1.5 px-2 text-center font-bold">M3</th>
              <th className="py-1.5 px-2 text-center font-bold">M4</th>
            </tr>
          </thead>
          <tbody>
            {COHORT_DATA.map((row) => (
              <tr key={row.cohort}>
                <td className="py-2 px-2 font-bold text-[#1C1B1C] tabular-nums whitespace-nowrap">
                  {row.cohort}
                </td>
                {[row.m0, row.m1, row.m2, row.m3, row.m4].map((val, idx) => (
                  <td
                    key={idx}
                    className={`py-2 px-2 text-center rounded-lg font-bold tabular-nums text-xs ${getCohortShade(
                      val
                    )}`}
                  >
                    {val !== null ? `${val}%` : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </article>

      {/* Dashboard Blueprints */}
      <div>
        <h2
          className="text-[#1C1B1C] font-medium mb-2"
          style={{
            fontFamily: 'var(--font-headline)',
            fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
            letterSpacing: '-0.02em',
          }}
        >
          Signature BI Blueprints
        </h2>
        <p className="text-[15px] text-[#47464B] mb-6">
          Select any system to inspect data sources, architecture notes, and deliverables.
        </p>

        <div className="perspective-stage grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {DASHBOARD_BLUEPRINTS.map((bp) => (
            <TiltCard key={bp.id} intensity={5} className="h-full">
              <article className="h-full bg-white border border-[#C8C5CB]/45 rounded-2xl p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`w-9 h-9 rounded-full ${getAccentBg(
                        bp.accent
                      )} flex items-center justify-center shrink-0`}
                    >
                      <Layers className="w-4 h-4 text-[#1C1B1C]" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#47464B]">{bp.impact}</span>
                  </div>
                  <h3 className="text-[20px] font-bold text-[#1C1B1C] leading-snug">{bp.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#47464B]">{bp.summary}</p>
                  <p className="mt-3 text-xs text-[#47464B]">{bp.stack}</p>
                </div>

                <div className="pt-4 border-t border-[#C8C5CB]/30 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedBlueprint(bp)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1B1C] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Inspect architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Blueprint Inspection Modal */}
      {selectedBlueprint && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
          onClick={() => setSelectedBlueprint(null)}
        >
          <div
            className="bg-white border border-[#C8C5CB]/60 rounded-2xl max-w-lg w-full p-6 md:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold text-[#47464B] mb-1">
                  {selectedBlueprint.stack}
                </p>
                <h3
                  id="blueprint-modal-title"
                  className="text-[28px] leading-tight text-[#1C1B1C] font-medium"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  {selectedBlueprint.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlueprint(null)}
                aria-label="Close architecture modal"
                className="w-9 h-9 rounded-full bg-[#F7F4F1] text-[#1C1B1C] flex items-center justify-center shrink-0 hover:bg-[#EBE7E2] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[14px] leading-[1.55] text-[#47464B] mb-5">
              {selectedBlueprint.summary}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {selectedBlueprint.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#F7F4F1] rounded-xl p-3 border border-[#C8C5CB]/30"
                >
                  <p className="text-[16px] font-bold text-[#1C1B1C] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#47464B] mt-0.5">{metric.label}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5 text-[14px] text-[#1C1B1C] mb-6">
              {selectedBlueprint.details.map((line, i) => (
                <li key={i} className="flex gap-2.5 leading-snug">
                  <span className="text-xs font-bold text-[#77767B] tabular-nums mt-0.5">
                    0{i + 1}.
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#C8C5CB]/30">
              <button
                type="button"
                onClick={() => setSelectedBlueprint(null)}
                className="px-4 py-2 rounded-full bg-[#F1EDE9] text-[#1C1B1C] text-sm font-bold hover:bg-[#E5E0DB] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedBlueprint.title;
                  setSelectedBlueprint(null);
                  onOpenBooking(title);
                }}
                className="px-5 py-2 rounded-full bg-black text-white text-sm font-bold hover:scale-[1.02] transition-transform cursor-pointer"
              >
                Book walkthrough
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
