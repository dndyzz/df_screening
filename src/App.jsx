import { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Users,
  Brain,
  Target,
  FileText,
  Cpu,
  Download,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Calendar,
  TrendingUp,
  Activity,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  ChevronDown,
  Settings,
  LogOut,
  X,
  Filter,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Info
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  AreaChart,
  Area,
  ComposedChart
} from 'recharts';

// ==================== MOCK DATA ====================

const participants = [
  { id: "P001", name: "Anak Ahmad", age: 8, gender: "L", class: "3A", school: "SD Negeri 1 Jakarta", assessmentDates: { qeeg: "2026-03-15", flanker: "2026-03-15", aufei: "2026-03-15" }, status: "complete", efStatus: "optimal" },
  { id: "P002", name: "Anak Budi", age: 7, gender: "L", class: "2B", school: "SD Negeri 2 Jakarta", assessmentDates: { qeeg: "2026-03-16", flanker: "2026-03-16", aufei: "2026-03-16" }, status: "complete", efStatus: "suboptimal" },
  { id: "P003", name: "Anak Citra", age: 9, gender: "P", class: "4A", school: "SD Negeri 3 Jakarta", assessmentDates: { qeeg: "2026-03-17", flanker: "2026-03-17", aufei: "2026-03-17" }, status: "complete", efStatus: "optimal" },
  { id: "P004", name: "Anak Dewi", age: 10, gender: "P", class: "5B", school: "SD Negeri 1 Bandung", assessmentDates: { qeeg: "2026-03-18", flanker: "2026-03-18", aufei: "2026-03-18" }, status: "complete", efStatus: "suboptimal" },
  { id: "P005", name: "Anak Eko", age: 6, gender: "L", class: "1A", school: "SD Negeri 2 Bandung", assessmentDates: { qeeg: "2026-03-19", flanker: "2026-03-19", aufei: null }, status: "in_progress", efStatus: null },
  { id: "P006", name: "Anak Fitri", age: 11, gender: "P", class: "6A", school: "SD Negeri 3 Bandung", assessmentDates: { qeeg: "2026-03-20", flanker: "2026-03-20", aufei: "2026-03-20" }, status: "complete", efStatus: "optimal" },
  { id: "P007", name: "Anak Gilang", age: 8, gender: "L", class: "3B", school: "SD Negeri 1 Surabaya", assessmentDates: { qeeg: "2026-03-21", flanker: null, aufei: null }, status: "in_progress", efStatus: null },
  { id: "P008", name: "Anak Hana", age: 9, gender: "P", class: "4B", school: "SD Negeri 2 Surabaya", assessmentDates: { qeeg: null, flanker: null, aufei: null }, status: "pending", efStatus: null },
  { id: "P009", name: "Anak Irfan", age: 7, gender: "L", class: "2A", school: "SD Negeri 3 Surabaya", assessmentDates: { qeeg: "2026-03-22", flanker: "2026-03-22", aufei: "2026-03-22" }, status: "complete", efStatus: "suboptimal" },
  { id: "P010", name: "Anak Jasmine", age: 10, gender: "P", class: "5A", school: "SD Negeri 1 Yogyakarta", assessmentDates: { qeeg: "2026-03-23", flanker: "2026-03-23", aufei: "2026-03-23" }, status: "complete", efStatus: "optimal" },
  { id: "P011", name: "Anak Kevin", age: 12, gender: "L", class: "6B", school: "SD Negeri 2 Yogyakarta", assessmentDates: { qeeg: "2026-03-24", flanker: "2026-03-24", aufei: "2026-03-24" }, status: "complete", efStatus: "optimal" },
  { id: "P012", name: "Anak Lina", age: 8, gender: "P", class: "3A", school: "SD Negeri 3 Yogyakarta", assessmentDates: { qeeg: "2026-03-25", flanker: "2026-03-25", aufei: "2026-03-25" }, status: "complete", efStatus: "suboptimal" },
];

const qeegData = {
  P001: {
    participantId: "P001",
    condition: "eyes_open",
    psd: Array.from({ length: 45 }, (_, i) => ({
      frequency: i + 1,
      power: Math.exp(-0.05 * (i - 10) ** 2) * 20 + Math.random() * 3 + 2
    })),
    bandPower: {
      delta: { absolute: 15.2, relative: 0.25 },
      theta: { absolute: 12.8, relative: 0.21 },
      alpha: { absolute: 18.5, relative: 0.31 },
      beta: { absolute: 13.5, relative: 0.23 }
    },
    tbr: { fz: 1.8, f3: 1.6, f4: 1.7, average: 1.7 },
    coherence: { frontalParietal: 0.65, interHemispheric: 0.72 },
    topography: {
      fp1: 12.3, fp2: 11.8, f7: 14.2, f3: 15.1, fz: 16.8, f4: 15.4, f8: 13.9,
      t3: 10.2, c3: 13.5, cz: 14.2, c4: 13.8, t4: 10.5,
      t5: 9.8, p3: 11.2, pz: 12.1, p4: 11.5, t6: 9.5,
      o1: 8.2, o2: 8.5
    }
  },
  P002: {
    participantId: "P002",
    condition: "eyes_open",
    psd: Array.from({ length: 45 }, (_, i) => ({
      frequency: i + 1,
      power: Math.exp(-0.04 * (i - 8) ** 2) * 25 + Math.random() * 4 + 3
    })),
    bandPower: {
      delta: { absolute: 18.5, relative: 0.28 },
      theta: { absolute: 16.2, relative: 0.25 },
      alpha: { absolute: 15.8, relative: 0.24 },
      beta: { absolute: 14.8, relative: 0.23 }
    },
    tbr: { fz: 2.4, f3: 2.2, f4: 2.3, average: 2.3 },
    coherence: { frontalParietal: 0.52, interHemispheric: 0.58 },
    topography: {
      fp1: 14.5, fp2: 14.2, f7: 16.8, f3: 17.5, fz: 19.2, f4: 17.8, f8: 16.2,
      t3: 12.5, c3: 15.2, cz: 16.1, c4: 15.5, t4: 12.8,
      t5: 11.2, p3: 13.5, pz: 14.2, p4: 13.8, t6: 11.5,
      o1: 10.2, o2: 10.5
    }
  }
};

const flankerData = {
  P001: {
    participantId: "P001",
    accuracy: { total: 0.92, congruent: 0.96, incongruent: 0.88 },
    rt: { total: 485, congruent: 420, incongruent: 550 },
    flankerEffect: 130,
    performance: "normal",
    trials: Array.from({ length: 100 }, (_, i) => ({
      trial: i + 1,
      type: Math.random() > 0.5 ? "congruent" : "incongruent",
      correct: Math.random() > 0.08,
      rt: Math.random() > 0.5 ? 400 + Math.random() * 80 : 500 + Math.random() * 120
    }))
  },
  P002: {
    participantId: "P002",
    accuracy: { total: 0.78, congruent: 0.88, incongruent: 0.68 },
    rt: { total: 580, congruent: 490, incongruent: 670 },
    flankerEffect: 180,
    performance: "below_average",
    trials: Array.from({ length: 100 }, (_, i) => ({
      trial: i + 1,
      type: Math.random() > 0.5 ? "congruent" : "incongruent",
      correct: Math.random() > 0.22,
      rt: Math.random() > 0.5 ? 450 + Math.random() * 100 : 600 + Math.random() * 150
    }))
  }
};

const aufeiData = {
  P001: {
    participantId: "P001",
    domains: { workingMemory: 72, inhibitoryControl: 68, spiritualFunctioning: 85 },
    totalScore: 75,
    percentile: 45,
    classification: "optimal"
  },
  P002: {
    participantId: "P002",
    domains: { workingMemory: 55, inhibitoryControl: 48, spiritualFunctioning: 62 },
    totalScore: 55,
    percentile: 22,
    classification: "suboptimal"
  }
};

const mlPredictions = {
  P001: {
    participantId: "P001",
    predictedClass: "optimal",
    confidence: 0.82,
    topFeatures: [
      { feature: "TBR_Fz", importance: 0.23, value: 1.8, direction: "low" },
      { feature: "Theta_F3", importance: 0.18, value: 12.8, direction: "normal" },
      { feature: "Alpha_Pz", importance: 0.15, value: 18.5, direction: "normal" },
      { feature: "Coherence_FP", importance: 0.12, value: 0.65, direction: "normal" },
      { feature: "Beta_Fz", importance: 0.10, value: 13.5, direction: "normal" }
    ]
  },
  P002: {
    participantId: "P002",
    predictedClass: "suboptimal",
    confidence: 0.78,
    topFeatures: [
      { feature: "TBR_Fz", importance: 0.25, value: 2.4, direction: "high" },
      { feature: "Theta_F3", importance: 0.20, value: 16.2, direction: "high" },
      { feature: "Coherence_FP", importance: 0.15, value: 0.52, direction: "low" },
      { feature: "Alpha_Pz", importance: 0.12, value: 15.8, direction: "normal" },
      { feature: "Beta_Fz", importance: 0.08, value: 14.8, direction: "normal" }
    ]
  }
};

const dataCollectionProgress = [
  { week: "Week 1", target: 5, collected: 3 },
  { week: "Week 2", target: 10, collected: 8 },
  { week: "Week 3", target: 15, collected: 14 },
  { week: "Week 4", target: 20, collected: 19 },
  { week: "Week 5", target: 25, collected: 24 },
  { week: "Week 6", target: 30, collected: 28 },
  { week: "Week 7", target: 35, collected: 33 },
  { week: "Week 8", target: 40, collected: 38 },
  { week: "Week 9", target: 45, collected: 42 },
  { week: "Week 10", target: 50, collected: 45 },
];

const ageDistribution = [
  { age: "6-7 tahun", count: 12, male: 7, female: 5 },
  { age: "8-9 tahun", count: 18, male: 9, female: 9 },
  { age: "10-12 tahun", count: 15, male: 8, female: 7 },
];

const efDistribution = [
  { name: "Optimal", value: 28, color: "#10B981" },
  { name: "Suboptimal", value: 17, color: "#F59E0B" },
];

const modelMetrics = {
  accuracy: 0.847,
  sensitivity: 0.823,
  specificity: 0.871,
  aucRoc: 0.892,
  confusionMatrix: {
    truePositive: 24,
    falsePositive: 4,
    trueNegative: 27,
    falseNegative: 5
  }
};

const featureImportance = [
  { feature: "TBR_Fz", importance: 0.23 },
  { feature: "Theta_Power_F3", importance: 0.18 },
  { feature: "Alpha_Power_Pz", importance: 0.15 },
  { feature: "Coherence_FP", importance: 0.12 },
  { feature: "Beta_Power_Fz", importance: 0.10 },
  { feature: "Delta_Power_Cz", importance: 0.08 },
  { feature: "TBR_F3", importance: 0.06 },
  { feature: "Inter_Hem_Coh", importance: 0.04 },
  { feature: "Alpha_Asymmetry", importance: 0.03 },
  { feature: "Theta_F4", importance: 0.01 },
];

const rocCurveData = [
  { fpr: 0, tpr: 0 },
  { fpr: 0.05, tpr: 0.35 },
  { fpr: 0.1, tpr: 0.55 },
  { fpr: 0.15, tpr: 0.68 },
  { fpr: 0.2, tpr: 0.76 },
  { fpr: 0.25, tpr: 0.82 },
  { fpr: 0.3, tpr: 0.86 },
  { fpr: 0.4, tpr: 0.90 },
  { fpr: 0.5, tpr: 0.93 },
  { fpr: 0.6, tpr: 0.95 },
  { fpr: 0.7, tpr: 0.97 },
  { fpr: 0.8, tpr: 0.98 },
  { fpr: 0.9, tpr: 0.99 },
  { fpr: 1, tpr: 1 },
];

const correlationData = [
  { tbr: 1.5, flankerEffect: 100, participant: "P001" },
  { tbr: 2.4, flankerEffect: 180, participant: "P002" },
  { tbr: 1.8, flankerEffect: 130, participant: "P003" },
  { tbr: 2.1, flankerEffect: 155, participant: "P004" },
  { tbr: 1.6, flankerEffect: 115, participant: "P005" },
  { tbr: 2.8, flankerEffect: 195, participant: "P006" },
  { tbr: 1.4, flankerEffect: 95, participant: "P007" },
  { tbr: 2.2, flankerEffect: 165, participant: "P008" },
  { tbr: 1.9, flankerEffect: 140, participant: "P009" },
  { tbr: 2.5, flankerEffect: 175, participant: "P010" },
];

const thetaAufeiCorrelation = [
  { theta: 12.8, aufei: 75, participant: "P001" },
  { theta: 16.2, aufei: 55, participant: "P002" },
  { theta: 14.5, aufei: 68, participant: "P003" },
  { theta: 15.8, aufei: 58, participant: "P004" },
  { theta: 13.2, aufei: 72, participant: "P005" },
  { theta: 17.5, aufei: 48, participant: "P006" },
  { theta: 11.8, aufei: 82, participant: "P007" },
  { theta: 15.2, aufei: 62, participant: "P008" },
  { theta: 14.8, aufei: 65, participant: "P009" },
  { theta: 16.8, aufei: 52, participant: "P010" },
];

// ==================== COMPONENTS ====================

// Sidebar Component
const Sidebar = ({ collapsed, setCollapsed, activePage, setActivePage }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'participants', label: 'Participants', icon: Users },
    { id: 'qeeg', label: 'QEEG Analysis', icon: Brain },
    { id: 'flanker', label: 'Flanker Results', icon: Target },
    { id: 'aufei', label: 'AUFEI Scores', icon: FileText },
    { id: 'ml', label: 'ML Prediction', icon: Cpu },
    { id: 'export', label: 'Export', icon: Download },
  ];

  return (
    <div className={`bg-white border-r border-slate-200 h-screen flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-800 text-sm">Talenta Center</h1>
              <p className="text-xs text-slate-500">QEEG Research</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4 text-slate-600" /> : <ChevronLeft className="w-4 h-4 text-slate-600" />}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-200">
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-slate-500 mb-1">Data Collection</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-800">45 / 60</span>
              <span className="text-xs text-slate-500">75%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Header Component
const Header = ({ searchQuery, setSearchQuery }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, message: "New participant P012 data uploaded", time: "5 min ago", unread: true },
    { id: 2, message: "ML model retrained with latest data", time: "1 hour ago", unread: true },
    { id: 3, message: "QEEG data quality check completed", time: "2 hours ago", unread: false },
  ];

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search participants by ID or name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
              <div className="p-3 border-b border-slate-200">
                <h3 className="font-semibold text-slate-800">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`p-3 border-b border-slate-100 hover:bg-slate-50 ${notif.unread ? 'bg-blue-50' : ''}`}>
                    <p className="text-sm text-slate-700">{notif.message}</p>
                    <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-slate-700">Dr. Researcher</span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-slate-50">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// Stats Card Component
const StatsCard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color = "blue" }) => {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    purple: "bg-purple-50 text-purple-600"
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-xs ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

// Status Badge Component
const StatusBadge = ({ status }) => {
  const statusConfig = {
    complete: { label: 'Complete', class: 'bg-emerald-100 text-emerald-700' },
    in_progress: { label: 'In Progress', class: 'bg-blue-100 text-blue-700' },
    pending: { label: 'Pending', class: 'bg-slate-100 text-slate-600' },
    optimal: { label: 'Optimal', class: 'bg-emerald-100 text-emerald-700' },
    suboptimal: { label: 'Suboptimal', class: 'bg-amber-100 text-amber-700' },
    at_risk: { label: 'At Risk', class: 'bg-red-100 text-red-700' },
    normal: { label: 'Normal', class: 'bg-emerald-100 text-emerald-700' },
    below_average: { label: 'Below Average', class: 'bg-amber-100 text-amber-700' },
    impaired: { label: 'Impaired', class: 'bg-red-100 text-red-700' },
  };

  const config = statusConfig[status] || { label: status, class: 'bg-slate-100 text-slate-600' };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${config.class}`}>
      {config.label}
    </span>
  );
};

// Overview Page
const OverviewPage = ({ setActivePage, setSelectedParticipant }) => {
  const completedParticipants = participants.filter(p => p.status === 'complete').length;
  const totalParticipants = participants.length;
  const completionRate = ((completedParticipants / 60) * 100).toFixed(1);

  const avgEFScore = 68.5;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatsCard
          title="Total Participants"
          value={`${totalParticipants} / 60`}
          subtitle="Target recruitment"
          icon={Users}
          trend="up"
          trendValue="+3 this week"
          color="blue"
        />
        <StatsCard
          title="Data Completion"
          value={`${completionRate}%`}
          subtitle={`${completedParticipants} fully assessed`}
          icon={CheckCircle}
          trend="up"
          trendValue="+5.2% from last week"
          color="green"
        />
        <StatsCard
          title="Average EF Score"
          value={avgEFScore}
          subtitle="AUFEI composite"
          icon={Activity}
          color="purple"
        />
        <StatsCard
          title="ML Model Accuracy"
          value={`${(modelMetrics.accuracy * 100).toFixed(1)}%`}
          subtitle="Cross-validated"
          icon={Cpu}
          trend="up"
          trendValue="+2.1% after retrain"
          color="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Data Collection Progress */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 col-span-2">
          <h3 className="font-semibold text-slate-800 mb-4">Data Collection Progress</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={dataCollectionProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '8px' }}
              />
              <Legend />
              <Area type="monotone" dataKey="target" stroke="#94A3B8" fill="#F1F5F9" name="Target" />
              <Area type="monotone" dataKey="collected" stroke="#2563EB" fill="#DBEAFE" name="Collected" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* EF Classification Distribution */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">EF Classification</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={efDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {efDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {efDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-slate-600">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Age Distribution & Recent Activity */}
      <div className="grid grid-cols-3 gap-4">
        {/* Age Distribution */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Participants by Age</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ageDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="age" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="male" fill="#3B82F6" name="Male" radius={[4, 4, 0, 0]} />
              <Bar dataKey="female" fill="#EC4899" name="Female" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity Table */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Recent Activity</h3>
            <button
              onClick={() => setActivePage('participants')}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">ID</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">Name</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">Age</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">Last Assessment</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {participants.slice(0, 5).map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                    onClick={() => {
                      setSelectedParticipant(p);
                      setActivePage('participant-detail');
                    }}
                  >
                    <td className="py-3 px-3 text-sm font-medium text-blue-600">{p.id}</td>
                    <td className="py-3 px-3 text-sm text-slate-700">{p.name}</td>
                    <td className="py-3 px-3 text-sm text-slate-600">{p.age} tahun</td>
                    <td className="py-3 px-3 text-sm text-slate-600">
                      {p.assessmentDates.qeeg || p.assessmentDates.flanker || p.assessmentDates.aufei || '-'}
                    </td>
                    <td className="py-3 px-3"><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Participants Page
const ParticipantsPage = ({ searchQuery, setSelectedParticipant, setActivePage }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [efFilter, setEfFilter] = useState('all');

  const filteredParticipants = useMemo(() => {
    return participants.filter(p => {
      const matchesSearch = p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesEF = efFilter === 'all' || p.efStatus === efFilter;
      return matchesSearch && matchesStatus && matchesEF;
    });
  }, [searchQuery, statusFilter, efFilter]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800">Participants</h2>
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="complete">Complete</option>
            <option value="in_progress">In Progress</option>
            <option value="pending">Pending</option>
          </select>
          <select
            value={efFilter}
            onChange={(e) => setEfFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All EF Status</option>
            <option value="optimal">Optimal</option>
            <option value="suboptimal">Suboptimal</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">ID</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Name</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Age</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Gender</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">School</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">QEEG</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Flanker</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">AUFEI</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Status</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">EF Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredParticipants.map((p) => (
              <tr
                key={p.id}
                className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                onClick={() => {
                  setSelectedParticipant(p);
                  setActivePage('participant-detail');
                }}
              >
                <td className="py-3 px-4 text-sm font-medium text-blue-600">{p.id}</td>
                <td className="py-3 px-4 text-sm text-slate-700">{p.name}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{p.age}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{p.gender === 'L' ? 'Male' : 'Female'}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{p.school}</td>
                <td className="py-3 px-4 text-sm">
                  {p.assessmentDates.qeeg ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-slate-400" />
                  )}
                </td>
                <td className="py-3 px-4 text-sm">
                  {p.assessmentDates.flanker ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-slate-400" />
                  )}
                </td>
                <td className="py-3 px-4 text-sm">
                  {p.assessmentDates.aufei ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-slate-400" />
                  )}
                </td>
                <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                <td className="py-3 px-4">
                  {p.efStatus ? <StatusBadge status={p.efStatus} /> : <span className="text-slate-400">-</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredParticipants.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            No participants found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

// Participant Detail Page
const ParticipantDetailPage = ({ participant, setActivePage }) => {
  const [activeTab, setActiveTab] = useState('qeeg');

  if (!participant) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500">Please select a participant to view details.</p>
      </div>
    );
  }

  const qeeg = qeegData[participant.id] || qeegData.P001;
  const flanker = flankerData[participant.id] || flankerData.P001;
  const aufei = aufeiData[participant.id] || aufeiData.P001;

  const tabs = [
    { id: 'qeeg', label: 'QEEG Analysis' },
    { id: 'flanker', label: 'Flanker Test' },
    { id: 'aufei', label: 'AUFEI Scores' },
    { id: 'correlation', label: 'Correlations' },
  ];

  const bandPowerChartData = [
    { band: 'Delta', absolute: qeeg.bandPower.delta.absolute, relative: qeeg.bandPower.delta.relative * 100 },
    { band: 'Theta', absolute: qeeg.bandPower.theta.absolute, relative: qeeg.bandPower.theta.relative * 100 },
    { band: 'Alpha', absolute: qeeg.bandPower.alpha.absolute, relative: qeeg.bandPower.alpha.relative * 100 },
    { band: 'Beta', absolute: qeeg.bandPower.beta.absolute, relative: qeeg.bandPower.beta.relative * 100 },
  ];

  const radarData = [
    { domain: 'Working Memory', score: aufei.domains.workingMemory, fullMark: 100 },
    { domain: 'Inhibitory Control', score: aufei.domains.inhibitoryControl, fullMark: 100 },
    { domain: 'Spiritual Functioning', score: aufei.domains.spiritualFunctioning, fullMark: 100 },
  ];

  const flankerComparisonData = [
    { type: 'Congruent', accuracy: flanker.accuracy.congruent * 100, rt: flanker.rt.congruent },
    { type: 'Incongruent', accuracy: flanker.accuracy.incongruent * 100, rt: flanker.rt.incongruent },
  ];

  const trialData = flanker.trials.map(t => ({
    ...t,
    color: t.correct ? '#10B981' : '#EF4444'
  }));

  return (
    <div className="space-y-4">
      {/* Back Button & Header */}
      <button
        onClick={() => setActivePage('participants')}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-2"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="text-sm">Back to Participants</span>
      </button>

      {/* Participant Header */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-slate-800">{participant.name}</h2>
                <span className="text-sm text-slate-500">({participant.id})</span>
                {participant.efStatus && <StatusBadge status={participant.efStatus} />}
              </div>
              <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                <span>{participant.age} tahun</span>
                <span className="text-slate-300">|</span>
                <span>{participant.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</span>
                <span className="text-slate-300">|</span>
                <span>Kelas {participant.class}</span>
                <span className="text-slate-300">|</span>
                <span>{participant.school}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 mb-1">Assessment Dates</p>
            <div className="space-y-1 text-sm">
              <p className="text-slate-600">QEEG: {participant.assessmentDates.qeeg || '-'}</p>
              <p className="text-slate-600">Flanker: {participant.assessmentDates.flanker || '-'}</p>
              <p className="text-slate-600">AUFEI: {participant.assessmentDates.aufei || '-'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="border-b border-slate-200">
          <nav className="flex gap-1 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-5">
          {/* QEEG Tab */}
          {activeTab === 'qeeg' && (
            <div className="space-y-6">
              {/* PSD Chart */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Power Spectral Density</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={qeeg.psd}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="frequency" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Frequency (Hz)', position: 'bottom', fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Power (μV²)', angle: -90, position: 'insideLeft', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="power" stroke="#2563EB" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Band Power */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Band Power Distribution</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={bandPowerChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="band" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="absolute" fill="#2563EB" name="Absolute (μV²)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="relative" fill="#10B981" name="Relative (%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* TBR Gauges */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Theta/Beta Ratio</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-slate-800">{qeeg.tbr.fz.toFixed(2)}</p>
                      <p className="text-xs text-slate-500 mt-1">Fz</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-slate-800">{qeeg.tbr.f3.toFixed(2)}</p>
                      <p className="text-xs text-slate-500 mt-1">F3</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-slate-800">{qeeg.tbr.f4.toFixed(2)}</p>
                      <p className="text-xs text-slate-500 mt-1">F4</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-blue-600">{qeeg.tbr.average.toFixed(2)}</p>
                      <p className="text-xs text-blue-600 mt-1">Average</p>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-amber-50 rounded-lg flex items-start gap-2">
                    <Info className="w-4 h-4 text-amber-600 mt-0.5" />
                    <div className="text-xs text-amber-700">
                      <p className="font-medium">Reference Range</p>
                      <p>Normal TBR: 1.0 - 2.0 | Elevated: &gt;2.0</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coherence */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Coherence Values</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Frontal-Parietal</span>
                      <span className="text-lg font-semibold text-slate-800">{qeeg.coherence.frontalParietal.toFixed(2)}</span>
                    </div>
                    <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${qeeg.coherence.frontalParietal * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Inter-Hemispheric</span>
                      <span className="text-lg font-semibold text-slate-800">{qeeg.coherence.interHemispheric.toFixed(2)}</span>
                    </div>
                    <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-emerald-600 h-2 rounded-full"
                        style={{ width: `${qeeg.coherence.interHemispheric * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Topography Placeholder */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Topographic Map</h3>
                <div className="bg-slate-50 rounded-lg p-8 flex items-center justify-center">
                  <div className="text-center">
                    <Brain className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm text-slate-500">Topographic visualization placeholder</p>
                    <p className="text-xs text-slate-400">EEG electrode positions with power values</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Flanker Tab */}
          {activeTab === 'flanker' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-slate-800">{(flanker.accuracy.total * 100).toFixed(1)}%</p>
                  <p className="text-xs text-slate-500 mt-1">Total Accuracy</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-slate-800">{flanker.rt.total}</p>
                  <p className="text-xs text-slate-500 mt-1">Mean RT (ms)</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-amber-600">{flanker.flankerEffect}</p>
                  <p className="text-xs text-slate-500 mt-1">Flanker Effect (ms)</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <StatusBadge status={flanker.performance} />
                  <p className="text-xs text-slate-500 mt-2">Performance</p>
                </div>
              </div>

              {/* Comparison Chart */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Accuracy by Condition</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={flankerComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="type" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#10B981" name="Accuracy (%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Reaction Time by Condition</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={flankerComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="type" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip />
                      <Bar dataKey="rt" fill="#2563EB" name="RT (ms)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Trial-by-Trial */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Trial-by-Trial Performance</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="trial" type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Trial Number', position: 'bottom', fontSize: 12 }} />
                    <YAxis dataKey="rt" type="number" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'RT (ms)', angle: -90, position: 'insideLeft', fontSize: 12 }} />
                    <Tooltip content={({ payload }) => {
                      if (payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-2 border border-slate-200 rounded-lg shadow-sm">
                            <p className="text-sm">Trial {data.trial}</p>
                            <p className="text-sm">RT: {data.rt.toFixed(0)} ms</p>
                            <p className="text-sm">Type: {data.type}</p>
                            <p className="text-sm">Correct: {data.correct ? 'Yes' : 'No'}</p>
                          </div>
                        );
                      }
                      return null;
                    }} />
                    <Scatter data={trialData.filter(t => t.correct)} fill="#10B981" name="Correct" />
                    <Scatter data={trialData.filter(t => !t.correct)} fill="#EF4444" name="Incorrect" />
                  </ScatterChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-xs text-slate-600">Correct</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs text-slate-600">Incorrect</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AUFEI Tab */}
          {activeTab === 'aufei' && (
            <div className="space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold text-slate-800">{aufei.totalScore}</p>
                  <p className="text-xs text-slate-500 mt-1">Total Score</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold text-slate-800">{aufei.percentile}<sup className="text-lg">th</sup></p>
                  <p className="text-xs text-slate-500 mt-1">Percentile</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <StatusBadge status={aufei.classification} />
                  <p className="text-xs text-slate-500 mt-2">Classification</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Radar Chart */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Domain Profile</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#E2E8F0" />
                      <PolarAngleAxis dataKey="domain" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748B' }} />
                      <Radar name="Score" dataKey="score" stroke="#2563EB" fill="#2563EB" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Domain Scores */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Domain Scores</h3>
                  <div className="space-y-4">
                    {Object.entries(aufei.domains).map(([key, value]) => {
                      const labels = {
                        workingMemory: 'Working Memory',
                        inhibitoryControl: 'Inhibitory Control',
                        spiritualFunctioning: 'Spiritual Functioning'
                      };
                      return (
                        <div key={key}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-slate-600">{labels[key]}</span>
                            <span className="text-sm font-semibold text-slate-800">{value}/100</span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-2.5">
                            <div
                              className={`h-2.5 rounded-full ${value >= 70 ? 'bg-emerald-500' : value >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                              style={{ width: `${value}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Correlation Tab */}
          {activeTab === 'correlation' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                {/* TBR vs Flanker Effect */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">TBR vs Flanker Effect</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="tbr" type="number" domain={[1, 3]} tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'TBR', position: 'bottom', fontSize: 12 }} />
                      <YAxis dataKey="flankerEffect" type="number" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Flanker Effect (ms)', angle: -90, position: 'insideLeft', fontSize: 12 }} />
                      <Tooltip content={({ payload }) => {
                        if (payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-2 border border-slate-200 rounded-lg shadow-sm">
                              <p className="text-sm font-medium">{data.participant}</p>
                              <p className="text-xs">TBR: {data.tbr.toFixed(2)}</p>
                              <p className="text-xs">Flanker Effect: {data.flankerEffect} ms</p>
                            </div>
                          );
                        }
                        return null;
                      }} />
                      <Scatter data={correlationData} fill="#2563EB" />
                    </ScatterChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-slate-500 mt-2 text-center">r = 0.82, p &lt; 0.001</p>
                </div>

                {/* Theta vs AUFEI */}
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3">Theta Power vs AUFEI Score</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="theta" type="number" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Theta Power (μV²)', position: 'bottom', fontSize: 12 }} />
                      <YAxis dataKey="aufei" type="number" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'AUFEI Score', angle: -90, position: 'insideLeft', fontSize: 12 }} />
                      <Tooltip content={({ payload }) => {
                        if (payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-2 border border-slate-200 rounded-lg shadow-sm">
                              <p className="text-sm font-medium">{data.participant}</p>
                              <p className="text-xs">Theta: {data.theta.toFixed(1)} μV²</p>
                              <p className="text-xs">AUFEI: {data.aufei}</p>
                            </div>
                          );
                        }
                        return null;
                      }} />
                      <Scatter data={thetaAufeiCorrelation} fill="#10B981" />
                    </ScatterChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-slate-500 mt-2 text-center">r = -0.78, p &lt; 0.001</p>
                </div>
              </div>

              {/* Correlation Matrix */}
              <div>
                <h3 className="font-semibold text-slate-800 mb-3">Correlation Matrix</h3>
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr>
                          <th className="p-2 text-left text-slate-500"></th>
                          <th className="p-2 text-center text-slate-600">TBR</th>
                          <th className="p-2 text-center text-slate-600">Theta</th>
                          <th className="p-2 text-center text-slate-600">Alpha</th>
                          <th className="p-2 text-center text-slate-600">Flanker</th>
                          <th className="p-2 text-center text-slate-600">AUFEI</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: 'TBR', values: [1.00, 0.85, -0.42, 0.82, -0.76] },
                          { name: 'Theta', values: [0.85, 1.00, -0.38, 0.75, -0.78] },
                          { name: 'Alpha', values: [-0.42, -0.38, 1.00, -0.35, 0.45] },
                          { name: 'Flanker', values: [0.82, 0.75, -0.35, 1.00, -0.68] },
                          { name: 'AUFEI', values: [-0.76, -0.78, 0.45, -0.68, 1.00] },
                        ].map((row) => (
                          <tr key={row.name}>
                            <td className="p-2 text-slate-600 font-medium">{row.name}</td>
                            {row.values.map((val, i) => {
                              const intensity = Math.abs(val);
                              const color = val > 0
                                ? `rgba(37, 99, 235, ${intensity})`
                                : `rgba(239, 68, 68, ${intensity})`;
                              return (
                                <td
                                  key={i}
                                  className="p-2 text-center text-white font-medium"
                                  style={{ backgroundColor: val === 1 ? '#64748B' : color }}
                                >
                                  {val.toFixed(2)}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// QEEG Analysis Page (Group View)
const QEEGAnalysisPage = () => {
  const groupBandPower = [
    { band: 'Delta', optimal: 14.2, suboptimal: 17.8 },
    { band: 'Theta', optimal: 11.5, suboptimal: 15.8 },
    { band: 'Alpha', optimal: 19.2, suboptimal: 16.1 },
    { band: 'Beta', optimal: 14.8, suboptimal: 13.2 },
  ];

  const tbrDistribution = [
    { range: '< 1.5', optimal: 12, suboptimal: 3 },
    { range: '1.5-2.0', optimal: 14, suboptimal: 5 },
    { range: '2.0-2.5', optimal: 2, suboptimal: 8 },
    { range: '> 2.5', optimal: 0, suboptimal: 6 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">QEEG Analysis - Group Overview</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Band Power Comparison */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Band Power by EF Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={groupBandPower}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="band" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Power (μV²)', angle: -90, position: 'insideLeft', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="optimal" fill="#10B981" name="Optimal EF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="suboptimal" fill="#F59E0B" name="Suboptimal EF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* TBR Distribution */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">TBR Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tbrDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="optimal" stackId="a" fill="#10B981" name="Optimal" />
              <Bar dataKey="suboptimal" stackId="a" fill="#F59E0B" name="Suboptimal" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Group Statistics Table */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Group Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 px-3 text-xs font-medium text-slate-500 uppercase">Measure</th>
                <th className="text-center py-2 px-3 text-xs font-medium text-slate-500 uppercase">Optimal (n=28)</th>
                <th className="text-center py-2 px-3 text-xs font-medium text-slate-500 uppercase">Suboptimal (n=17)</th>
                <th className="text-center py-2 px-3 text-xs font-medium text-slate-500 uppercase">t-value</th>
                <th className="text-center py-2 px-3 text-xs font-medium text-slate-500 uppercase">p-value</th>
              </tr>
            </thead>
            <tbody>
              {[
                { measure: 'TBR (Fz)', optimal: '1.62 ± 0.28', suboptimal: '2.35 ± 0.42', t: '-6.82', p: '< .001 ***' },
                { measure: 'Theta Power (F3)', optimal: '11.5 ± 2.1', suboptimal: '15.8 ± 3.2', t: '-5.45', p: '< .001 ***' },
                { measure: 'Alpha Power (Pz)', optimal: '19.2 ± 3.5', suboptimal: '16.1 ± 2.8', t: '3.21', p: '.002 **' },
                { measure: 'Coherence (F-P)', optimal: '0.68 ± 0.08', suboptimal: '0.54 ± 0.12', t: '4.78', p: '< .001 ***' },
                { measure: 'Inter-Hemispheric Coh', optimal: '0.72 ± 0.07', suboptimal: '0.61 ± 0.10', t: '4.12', p: '< .001 ***' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-3 px-3 text-sm text-slate-700">{row.measure}</td>
                  <td className="py-3 px-3 text-sm text-center text-slate-600">{row.optimal}</td>
                  <td className="py-3 px-3 text-sm text-center text-slate-600">{row.suboptimal}</td>
                  <td className="py-3 px-3 text-sm text-center text-slate-600">{row.t}</td>
                  <td className="py-3 px-3 text-sm text-center font-medium text-emerald-600">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Flanker Results Page (Group View)
const FlankerResultsPage = () => {
  const flankerGroupData = [
    { measure: 'Accuracy', optimal: 94.2, suboptimal: 81.5 },
    { measure: 'Congruent Acc', optimal: 97.1, suboptimal: 88.2 },
    { measure: 'Incongruent Acc', optimal: 91.3, suboptimal: 74.8 },
  ];

  const rtGroupData = [
    { measure: 'Mean RT', optimal: 445, suboptimal: 562 },
    { measure: 'Congruent RT', optimal: 398, suboptimal: 478 },
    { measure: 'Incongruent RT', optimal: 492, suboptimal: 646 },
    { measure: 'Flanker Effect', optimal: 94, suboptimal: 168 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">Flanker Test Results - Group Overview</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Accuracy Comparison */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Accuracy by EF Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={flankerGroupData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="measure" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="optimal" fill="#10B981" name="Optimal EF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="suboptimal" fill="#F59E0B" name="Suboptimal EF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* RT Comparison */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Reaction Time by EF Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={rtGroupData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="measure" tick={{ fontSize: 10, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="optimal" fill="#10B981" name="Optimal EF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="suboptimal" fill="#F59E0B" name="Suboptimal EF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Classification */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Performance Classification Distribution</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-emerald-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">32</p>
            <p className="text-sm text-emerald-700 mt-1">Normal</p>
            <p className="text-xs text-emerald-600">71.1%</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">10</p>
            <p className="text-sm text-amber-700 mt-1">Below Average</p>
            <p className="text-xs text-amber-600">22.2%</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-red-600">3</p>
            <p className="text-sm text-red-700 mt-1">Impaired</p>
            <p className="text-xs text-red-600">6.7%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// AUFEI Scores Page (Group View)
const AUFEIScoresPage = () => {
  const aufeiGroupData = [
    { domain: 'Working Memory', optimal: 75.8, suboptimal: 52.4 },
    { domain: 'Inhibitory Control', optimal: 72.3, suboptimal: 48.6 },
    { domain: 'Spiritual Functioning', optimal: 82.1, suboptimal: 65.2 },
  ];

  const scoreDistribution = [
    { range: '< 50', count: 8 },
    { range: '50-60', count: 12 },
    { range: '60-70', count: 10 },
    { range: '70-80', count: 9 },
    { range: '> 80', count: 6 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">AUFEI Scores - Group Overview</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Domain Comparison */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Domain Scores by EF Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={aufeiGroupData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis dataKey="domain" type="category" tick={{ fontSize: 11, fill: '#64748B' }} width={120} />
              <Tooltip />
              <Legend />
              <Bar dataKey="optimal" fill="#10B981" name="Optimal EF" radius={[0, 4, 4, 0]} />
              <Bar dataKey="suboptimal" fill="#F59E0B" name="Suboptimal EF" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Score Distribution */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Total Score Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563EB" name="Participants" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Classification Summary */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Classification Summary</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Optimal</span>
                <span className="text-sm font-semibold text-emerald-600">28 (62.2%)</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '62.2%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Suboptimal</span>
                <span className="text-sm font-semibold text-amber-600">17 (37.8%)</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div className="bg-amber-500 h-3 rounded-full" style={{ width: '37.8%' }}></div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-slate-700 mb-2">Descriptive Statistics</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <span className="text-slate-500">Mean:</span>
              <span className="text-slate-700">66.8</span>
              <span className="text-slate-500">SD:</span>
              <span className="text-slate-700">14.2</span>
              <span className="text-slate-500">Min:</span>
              <span className="text-slate-700">38</span>
              <span className="text-slate-500">Max:</span>
              <span className="text-slate-700">92</span>
              <span className="text-slate-500">Median:</span>
              <span className="text-slate-700">68</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ML Prediction Page
const MLPredictionPage = () => {
  const [selectedParticipant, setSelectedParticipant] = useState('');
  const [predictionResult, setPredictionResult] = useState(null);

  const handlePredict = () => {
    if (selectedParticipant) {
      const pred = mlPredictions[selectedParticipant] || mlPredictions.P001;
      setPredictionResult(pred);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">ML Prediction Model</h2>

      {/* Model Performance */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 text-center">
          <p className="text-3xl font-bold text-blue-600">{(modelMetrics.accuracy * 100).toFixed(1)}%</p>
          <p className="text-sm text-slate-500 mt-1">Accuracy</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 text-center">
          <p className="text-3xl font-bold text-emerald-600">{(modelMetrics.sensitivity * 100).toFixed(1)}%</p>
          <p className="text-sm text-slate-500 mt-1">Sensitivity</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 text-center">
          <p className="text-3xl font-bold text-purple-600">{(modelMetrics.specificity * 100).toFixed(1)}%</p>
          <p className="text-sm text-slate-500 mt-1">Specificity</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 text-center">
          <p className="text-3xl font-bold text-amber-600">{modelMetrics.aucRoc.toFixed(3)}</p>
          <p className="text-sm text-slate-500 mt-1">AUC-ROC</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* ROC Curve */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">ROC Curve</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={rocCurveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="fpr" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'False Positive Rate', position: 'bottom', fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="tpr" stroke="#2563EB" strokeWidth={2} dot={false} name="Model" />
              <Line type="monotone" data={[{ fpr: 0, tpr: 0 }, { fpr: 1, tpr: 1 }]} dataKey="tpr" stroke="#94A3B8" strokeDasharray="5 5" dot={false} name="Random" />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-slate-500 text-center mt-2">AUC = {modelMetrics.aucRoc.toFixed(3)}</p>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Confusion Matrix</h3>
          <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-2 w-64">
              <div className="bg-emerald-100 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-emerald-700">{modelMetrics.confusionMatrix.truePositive}</p>
                <p className="text-xs text-emerald-600 mt-1">True Positive</p>
              </div>
              <div className="bg-red-100 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-red-700">{modelMetrics.confusionMatrix.falsePositive}</p>
                <p className="text-xs text-red-600 mt-1">False Positive</p>
              </div>
              <div className="bg-red-100 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-red-700">{modelMetrics.confusionMatrix.falseNegative}</p>
                <p className="text-xs text-red-600 mt-1">False Negative</p>
              </div>
              <div className="bg-emerald-100 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-emerald-700">{modelMetrics.confusionMatrix.trueNegative}</p>
                <p className="text-xs text-emerald-600 mt-1">True Negative</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-500">Predicted: Rows | Actual: Columns</p>
          </div>
        </div>
      </div>

      {/* Feature Importance */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Feature Importance (Top 10)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={featureImportance} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis type="number" domain={[0, 0.3]} tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis dataKey="feature" type="category" tick={{ fontSize: 11, fill: '#64748B' }} width={120} />
            <Tooltip />
            <Bar dataKey="importance" fill="#2563EB" name="Importance" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Prediction Tool */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Prediction Tool</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-slate-600 mb-2">Select Participant</label>
            <select
              value={selectedParticipant}
              onChange={(e) => setSelectedParticipant(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Participant --</option>
              {participants.filter(p => p.status === 'complete').map(p => (
                <option key={p.id} value={p.id}>{p.id} - {p.name}</option>
              ))}
            </select>
            <button
              onClick={handlePredict}
              disabled={!selectedParticipant}
              className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              Generate Prediction
            </button>
          </div>

          {predictionResult && (
            <div className="bg-slate-50 rounded-lg p-4">
              <h4 className="font-medium text-slate-700 mb-3">Prediction Result</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Predicted Class:</span>
                  <StatusBadge status={predictionResult.predictedClass} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Confidence:</span>
                  <span className="text-sm font-semibold text-slate-800">{(predictionResult.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${predictionResult.confidence > 0.8 ? 'bg-emerald-500' : predictionResult.confidence > 0.6 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${predictionResult.confidence * 100}%` }}
                  ></div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-slate-500 mb-2">Top Contributing Features:</p>
                  {predictionResult.topFeatures.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-1">
                      <span className="text-slate-600">{f.feature}</span>
                      <span className={`font-medium ${f.direction === 'high' ? 'text-red-600' : f.direction === 'low' ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {f.value} ({f.direction})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Export Page
const ExportPage = () => {
  const [selectedData, setSelectedData] = useState({
    participants: true,
    qeeg: true,
    flanker: true,
    aufei: true,
    mlPredictions: false
  });
  const [format, setFormat] = useState('csv');
  const [dateRange, setDateRange] = useState({ start: '2026-03-01', end: '2026-03-31' });

  const handleExport = () => {
    alert('Export functionality would be implemented here. Selected data would be exported as ' + format.toUpperCase());
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">Export Data</h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Data Selection */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Select Data Types</h3>
          <div className="space-y-3">
            {[
              { key: 'participants', label: 'Participant Demographics', desc: 'ID, name, age, gender, school' },
              { key: 'qeeg', label: 'QEEG Data', desc: 'Band power, TBR, coherence values' },
              { key: 'flanker', label: 'Flanker Results', desc: 'Accuracy, RT, trial data' },
              { key: 'aufei', label: 'AUFEI Scores', desc: 'Domain scores, classification' },
              { key: 'mlPredictions', label: 'ML Predictions', desc: 'Predicted class, confidence' },
            ].map((item) => (
              <label key={item.key} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={selectedData[item.key]}
                  onChange={(e) => setSelectedData({ ...selectedData, [item.key]: e.target.checked })}
                  className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <div>
                  <p className="text-sm font-medium text-slate-700">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4">Export Format</h3>
            <div className="grid grid-cols-3 gap-2">
              {['csv', 'xlsx', 'json'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    format === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4">Date Range</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-600 mb-1">Start Date</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1">End Date</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-4">Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Selected data types:</span>
                <span className="text-slate-800 font-medium">{Object.values(selectedData).filter(Boolean).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Format:</span>
                <span className="text-slate-800 font-medium">{format.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Participants:</span>
                <span className="text-slate-800 font-medium">45</span>
              </div>
            </div>
            <button
              onClick={handleExport}
              className="mt-4 w-full px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activePage, setActivePage] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage setActivePage={setActivePage} setSelectedParticipant={setSelectedParticipant} />;
      case 'participants':
        return <ParticipantsPage searchQuery={searchQuery} setSelectedParticipant={setSelectedParticipant} setActivePage={setActivePage} />;
      case 'participant-detail':
        return <ParticipantDetailPage participant={selectedParticipant} setActivePage={setActivePage} />;
      case 'qeeg':
        return <QEEGAnalysisPage />;
      case 'flanker':
        return <FlankerResultsPage />;
      case 'aufei':
        return <AUFEIScoresPage />;
      case 'ml':
        return <MLPredictionPage />;
      case 'export':
        return <ExportPage />;
      default:
        return <OverviewPage setActivePage={setActivePage} setSelectedParticipant={setSelectedParticipant} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        activePage={activePage}
        setActivePage={setActivePage}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
