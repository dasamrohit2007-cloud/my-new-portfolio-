export type AppView = 'home' | 'dashboards' | 'videos';

export const ASSETS = {
  portrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrCoBo-oSKnWFrlg1Nm8qk5JBZncJ1_w28MxVKkdaML8C5dPczsF5Cir1RXOJmRKJqLknJaO_wJxTO75KRyHjPbut83KNknq_r1IqNA1Za08sOSoUpTuRe1wI-T0T9fAO0yuJGrglf9I1pBvugOCid_URfGa95YetZTvDnQkuBsbFFMVAw6PmlrxzItqmXqgvAHjihFbT5pZt2KBw_WFSn-hV7Y5oUDdf66RGoXmoE79tLcIfdjd5zjMJ2-SpMU',
  biDashboard: '/src/assets/images/bi_dashboard_preview_1798566614316.jpg',
  videoStudio: '/src/assets/images/video_reel_preview_1798566616158.jpg',
  avatar1: '/src/assets/images/client_avatar_1_1798566615530.jpg',
  avatar2: '/src/assets/images/client_avatar_2_1798566617625.jpg',
  avatar3: '/src/assets/images/client_avatar_3_1798566617935.jpg',
};

export const ROLE_WORDS = [
  'Entrepreneur',
  'Consultant',
  'Founder',
  'BI Architect',
  'Ads Strategist',
];

export const HERO_WORDS = [
  'brands.',
  'dashboards.',
  'automations.',
  'campaigns.',
];

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  accent: 'lime' | 'lavender' | 'peach' | 'neutral';
  iconName: 'MousePointerClick' | 'BarChart3' | 'Workflow' | 'Clapperboard';
  targetView: 'dashboards' | 'videos' | 'book';
  actionLabel: string;
}

export const SKILLS: SkillItem[] = [
  {
    id: 'ads-marketing',
    title: 'Ads Marketing',
    description:
      'Meta, Google & LinkedIn performance campaigns engineered for profitable CAC and repeatable creative testing.',
    meta: 'Meta · Google · ROAS',
    accent: 'lime',
    iconName: 'MousePointerClick',
    targetView: 'dashboards',
    actionLabel: 'View attribution data',
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    description:
      'Unified Power BI, Looker Studio & SQL pipelines turning scattered ad and CRM data into real-time executive clarity.',
    meta: 'Power BI · SQL · Looker',
    accent: 'lavender',
    iconName: 'BarChart3',
    targetView: 'dashboards',
    actionLabel: 'Explore dashboards',
  },
  {
    id: 'automation-systems',
    title: 'Automation Systems',
    description:
      'End-to-end lead routing, WhatsApp/email sequences, and automated reporting workflows that eliminate manual ops.',
    meta: 'n8n · Make · Webhooks',
    accent: 'peach',
    iconName: 'Workflow',
    targetView: 'book',
    actionLabel: 'Discuss workflow build',
  },
  {
    id: 'videos-storytelling',
    title: 'Videos & Storytelling',
    description:
      'High-retention ad creatives, dashboard walkthroughs, and founder reels shared directly inside the creator feed.',
    meta: 'Reels · Ad Creative · Demo',
    accent: 'neutral',
    iconName: 'Clapperboard',
    targetView: 'videos',
    actionLabel: 'Watch video library',
  },
];

export type TimezoneKey = 'EST' | 'GMT' | 'CET' | 'GST' | 'SGT' | 'IST';

export interface TimezoneConfig {
  label: string;
  shortLabel: string;
  slots: string[];
}

export const TIMEZONES: Record<TimezoneKey, TimezoneConfig> = {
  EST: {
    label: 'US Eastern (EST / UTC-5)',
    shortLabel: 'EST',
    slots: [
      '08:00 AM (6:30 PM IST)',
      '09:00 AM (7:30 PM IST)',
      '10:30 AM (9:00 PM IST)',
      '12:00 PM (10:30 PM IST)',
    ],
  },
  GMT: {
    label: 'United Kingdom (GMT / UTC+0)',
    shortLabel: 'GMT',
    slots: [
      '09:00 AM (2:30 PM IST)',
      '11:30 AM (5:00 PM IST)',
      '02:00 PM (7:30 PM IST)',
      '04:30 PM (10:00 PM IST)',
    ],
  },
  CET: {
    label: 'Central Europe (CET / UTC+1)',
    shortLabel: 'CET',
    slots: [
      '10:00 AM (2:30 PM IST)',
      '12:30 PM (5:00 PM IST)',
      '03:00 PM (7:30 PM IST)',
      '05:30 PM (10:00 PM IST)',
    ],
  },
  GST: {
    label: 'Dubai / UAE (GST / UTC+4)',
    shortLabel: 'GST',
    slots: [
      '10:00 AM (11:30 AM IST)',
      '01:00 PM (2:30 PM IST)',
      '04:00 PM (5:30 PM IST)',
      '07:00 PM (8:30 PM IST)',
    ],
  },
  SGT: {
    label: 'Singapore (SGT / UTC+8)',
    shortLabel: 'SGT',
    slots: [
      '11:00 AM (8:30 AM IST)',
      '02:00 PM (11:30 AM IST)',
      '05:00 PM (2:30 PM IST)',
      '08:00 PM (5:30 PM IST)',
    ],
  },
  IST: {
    label: 'India (IST / UTC+5:30)',
    shortLabel: 'IST',
    slots: [
      '11:00 AM IST',
      '02:30 PM IST',
      '05:00 PM IST',
      '07:30 PM IST',
    ],
  },
};

export type TimeframeKey = '30D' | '90D' | '12M';
export type ChannelKey = 'All' | 'Meta' | 'Google' | 'LinkedIn';

export interface RevenuePoint {
  period: string;
  revenue: number;
  adSpend: number;
  roas: number;
}

export const REVENUE_SERIES: Record<TimeframeKey, RevenuePoint[]> = {
  '30D': [
    { period: 'Wk 1', revenue: 42.4, adSpend: 11.8, roas: 3.59 },
    { period: 'Wk 2', revenue: 48.9, adSpend: 12.6, roas: 3.88 },
    { period: 'Wk 3', revenue: 51.2, adSpend: 13.4, roas: 3.82 },
    { period: 'Wk 4', revenue: 57.6, adSpend: 14.1, roas: 4.09 },
  ],
  '90D': [
    { period: 'Month 1', revenue: 164.0, adSpend: 46.5, roas: 3.53 },
    { period: 'Month 2', revenue: 189.2, adSpend: 50.8, roas: 3.72 },
    { period: 'Month 3', revenue: 218.5, adSpend: 54.9, roas: 3.98 },
  ],
  '12M': [
    { period: 'Jan', revenue: 98, adSpend: 31, roas: 3.16 },
    { period: 'Feb', revenue: 112, adSpend: 34, roas: 3.29 },
    { period: 'Mar', revenue: 128, adSpend: 38, roas: 3.37 },
    { period: 'Apr', revenue: 141, adSpend: 40, roas: 3.53 },
    { period: 'May', revenue: 155, adSpend: 42, roas: 3.69 },
    { period: 'Jun', revenue: 164, adSpend: 46, roas: 3.57 },
    { period: 'Jul', revenue: 173, adSpend: 47, roas: 3.68 },
    { period: 'Aug', revenue: 189, adSpend: 51, roas: 3.71 },
    { period: 'Sep', revenue: 204, adSpend: 52, roas: 3.92 },
    { period: 'Oct', revenue: 218, adSpend: 55, roas: 3.96 },
    { period: 'Nov', revenue: 242, adSpend: 60, roas: 4.03 },
    { period: 'Dec', revenue: 268, adSpend: 64, roas: 4.19 },
  ],
};

export interface ChannelMetric {
  channel: Exclude<ChannelKey, 'All'>;
  spend: number;
  revenue: number;
  roas: number;
  cac: number;
  conversions: number;
  share: number;
}

export const CHANNEL_METRICS: Record<TimeframeKey, ChannelMetric[]> = {
  '30D': [
    { channel: 'Meta', spend: 24.5, revenue: 96.4, roas: 3.93, cac: 38, conversions: 645, share: 48 },
    { channel: 'Google', spend: 19.2, revenue: 74.9, roas: 3.9, cac: 44, conversions: 436, share: 37 },
    { channel: 'LinkedIn', spend: 8.2, revenue: 28.8, roas: 3.51, cac: 68, conversions: 121, share: 15 },
  ],
  '90D': [
    { channel: 'Meta', spend: 72.1, revenue: 281.2, roas: 3.9, cac: 39, conversions: 1848, share: 49 },
    { channel: 'Google', spend: 56.4, revenue: 212.5, roas: 3.77, cac: 45, conversions: 1253, share: 37 },
    { channel: 'LinkedIn', spend: 23.7, revenue: 78.0, roas: 3.29, cac: 71, conversions: 334, share: 14 },
  ],
  '12M': [
    { channel: 'Meta', spend: 268, revenue: 1031, roas: 3.85, cac: 40, conversions: 6700, share: 49 },
    { channel: 'Google', spend: 210, revenue: 785, roas: 3.74, cac: 46, conversions: 4565, share: 37 },
    { channel: 'LinkedIn', spend: 82, revenue: 276, roas: 3.37, cac: 69, conversions: 1188, share: 14 },
  ],
};

export interface DashboardBlueprint {
  id: string;
  title: string;
  stack: string;
  impact: string;
  summary: string;
  metrics: { label: string; value: string }[];
  details: string[];
  accent: 'lime' | 'lavender' | 'peach';
}

export const DASHBOARD_BLUEPRINTS: DashboardBlueprint[] = [
  {
    id: 'executive-attribution',
    title: 'Executive Growth & Attribution Suite',
    stack: 'Power BI · SQL · Meta & Google APIs',
    impact: '18h/wk reporting saved',
    summary:
      'Blends ad spend, CRM closed-won deals, and subscription renewals into one daily executive view across channels.',
    metrics: [
      { label: 'Blended ROAS', value: '3.8x' },
      { label: 'Data Latency', value: '15 min' },
      { label: 'Channels Synced', value: '6' },
    ],
    details: [
      'Automated nightly ETL pulls Meta Ads, Google Ads, LinkedIn Campaign Manager, and HubSpot deals.',
      'First-touch and linear attribution toggles allow founders to compare channel efficiency without spreadsheet exports.',
      'Slack morning brief sends spend anomalies and high-performing creative hooks straight to leadership.',
    ],
    accent: 'lime',
  },
  {
    id: 'cohort-retention',
    title: 'Cohort Retention & LTV Command',
    stack: 'Looker Studio · BigQuery · Stripe',
    impact: '22% lift in payback clarity',
    summary:
      'Tracks monthly customer retention curves, net revenue retention, and payback period segmented by acquisition campaign.',
    metrics: [
      { label: 'Avg Payback', value: '2.4 mo' },
      { label: 'M6 Retention', value: '74%' },
      { label: 'NRR', value: '112%' },
    ],
    details: [
      'Maps every Stripe customer back to their originating UTM campaign and landing page variant.',
      'Surfaces churn risk cohorts early based on onboarding milestone completion and usage frequency.',
      'Includes scenario sliders for forecasting 12-month cash flow under varying CAC assumptions.',
    ],
    accent: 'lavender',
  },
  {
    id: 'automation-ops',
    title: 'Lead Routing & Ops Automation Pulse',
    stack: 'n8n · Webhooks · WhatsApp Business',
    impact: '4.2x faster lead response',
    summary:
      'Monitors automated lead qualification, instant WhatsApp follow-ups, and booking conversion rates from ad click to calendar.',
    metrics: [
      { label: 'Median Response', value: '48 sec' },
      { label: 'Show Rate', value: '86%' },
      { label: 'Tasks Automated', value: '1,400/wk' },
    ],
    details: [
      'Captures instant lead forms across Meta and LinkedIn, enriches company size, and routes priority accounts immediately.',
      'Sends timezone-adjusted calendar reminders and pre-call briefing docs automatically.',
      'Logs every workflow step to an audit sheet so ops teams never miss a dropped webhook.',
    ],
    accent: 'peach',
  },
];

export type VideoCategory = 'All' | 'Ads Creative' | 'BI Walkthroughs' | 'Automation' | 'Behind the Scenes';

export interface VideoReel {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'All'>;
  duration: string;
  durationSeconds: number;
  published: string;
  views: string;
  description: string;
  thumbnail: string;
  chapters: { time: string; label: string }[];
  takeaways: string[];
}

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'roas-system-breakdown',
    title: 'How We Rebuilt a Multi-Channel Attribution Stack',
    category: 'BI Walkthroughs',
    duration: '06:42',
    durationSeconds: 402,
    published: 'Dec 2026',
    views: '14.2K',
    description:
      'A step-by-step tour of consolidating Meta, Google, and CRM revenue into a single clean Power BI executive brief that replaced five weekly spreadsheets.',
    thumbnail: ASSETS.biDashboard,
    chapters: [
      { time: '00:00', label: 'Why platform-reported ROAS misleads founders' },
      { time: '01:55', label: 'Joining ad spend with CRM deal stages' },
      { time: '04:10', label: 'Reading blended MER vs. marginal CAC' },
      { time: '05:40', label: 'Setting up the morning summary alert' },
    ],
    takeaways: [
      'Always measure blended Marketing Efficiency Ratio alongside platform-level ROAS.',
      'Standardize UTM naming before automating SQL joins to prevent orphan spend rows.',
    ],
  },
  {
    id: 'founder-studio-setup',
    title: 'Behind the Scenes: High-Retention Founder Video Desk',
    category: 'Behind the Scenes',
    duration: '04:18',
    durationSeconds: 258,
    published: 'Nov 2026',
    views: '9.8K',
    description:
      'Lighting, audio routing, and framing choices for shooting crisp weekly Reels and ad creative hooks straight from a compact desk setup.',
    thumbnail: ASSETS.videoStudio,
    chapters: [
      { time: '00:00', label: 'Compact key light placement for natural skin tone' },
      { time: '01:28', label: 'Acoustic wall dampening on a tight footprint' },
      { time: '02:50', label: 'Batch-recording 5 ad hooks in 35 minutes' },
    ],
    takeaways: [
      'Clear audio outperforms ultra-sharp 8K video for ad hold rates.',
      'Keep the camera mounted and preset so recording takes zero friction.',
    ],
  },
  {
    id: 'creative-testing-matrix',
    title: 'Structured Meta Creative Testing Without Wasting Budget',
    category: 'Ads Creative',
    duration: '05:15',
    durationSeconds: 315,
    published: 'Nov 2026',
    views: '18.6K',
    description:
      'Breaking down hook rate, hold rate, and CPA thresholds so you can promote winning creative angles systematically every week.',
    thumbnail: ASSETS.videoStudio,
    chapters: [
      { time: '00:00', label: 'Separating concept tests from hook swaps' },
      { time: '01:45', label: '3-second thumbstop benchmarks by vertical' },
      { time: '03:35', label: 'When to graduate creatives to scaling campaigns' },
    ],
    takeaways: [
      'Test three distinct opening hooks per core script before rewriting the offer.',
      'Kill ads decisively when thumbstop passes but outbound CTR stalls.',
    ],
  },
  {
    id: 'lead-to-whatsapp-automation',
    title: '48-Second Lead Response With n8n & WhatsApp',
    category: 'Automation',
    duration: '07:04',
    durationSeconds: 424,
    published: 'Oct 2026',
    views: '11.4K',
    description:
      'Live walkthrough of the exact webhook flow that captures incoming ad leads, enriches company context, and drops a personalized booking link.',
    thumbnail: ASSETS.biDashboard,
    chapters: [
      { time: '00:00', label: 'The real cost of waiting 6 hours to follow up' },
      { time: '02:10', label: 'Webhook payload normalization in n8n' },
      { time: '04:30', label: 'Timezone-aware booking confirmation flow' },
    ],
    takeaways: [
      'Instant acknowledgement with a single calendar link lifts booked-call rate dramatically.',
      'Always build a fallback alert if the primary messaging API times out.',
    ],
  },
];

export const COHORT_DATA = [
  { cohort: 'Jul 2026', m0: 100, m1: 88, m2: 81, m3: 76, m4: 72 },
  { cohort: 'Aug 2026', m0: 100, m1: 90, m2: 83, m3: 78, m4: 75 },
  { cohort: 'Sep 2026', m0: 100, m1: 91, m2: 85, m3: 80, m4: null },
  { cohort: 'Oct 2026', m0: 100, m1: 93, m2: 87, m3: null, m4: null },
  { cohort: 'Nov 2026', m0: 100, m1: 94, m2: null, m3: null, m4: null },
];
