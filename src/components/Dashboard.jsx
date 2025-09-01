import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  ComposedChart,
  ScatterChart,
  Scatter,
  Treemap,
  FunnelChart,
  Funnel,
  LabelList,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';

// Dummy data for various charts
const revenueData = [
  { month: 'Jan', revenue: 4200, users: 2400, orders: 1200 },
  { month: 'Feb', revenue: 5800, users: 3200, orders: 1800 },
  { month: 'Mar', revenue: 6200, users: 3800, orders: 2100 },
  { month: 'Apr', revenue: 7100, users: 4200, orders: 2400 },
  { month: 'May', revenue: 8500, users: 4800, orders: 2800 },
  { month: 'Jun', revenue: 9200, users: 5200, orders: 3100 },
  { month: 'Jul', revenue: 10800, users: 5800, orders: 3600 },
  { month: 'Aug', revenue: 11200, users: 6100, orders: 3800 },
  { month: 'Sep', revenue: 12400, users: 6800, orders: 4200 },
  { month: 'Oct', revenue: 13100, users: 7200, orders: 4500 },
  { month: 'Nov', revenue: 14500, users: 7800, orders: 4900 },
  { month: 'Dec', revenue: 15800, users: 8400, orders: 5300 },
];

const categoryData = [
  { category: 'Electronics', sales: 85000, profit: 23000 },
  { category: 'Clothing', sales: 62000, profit: 18500 },
  { category: 'Books', sales: 38000, profit: 12000 },
  { category: 'Home & Garden', sales: 54000, profit: 16200 },
  { category: 'Sports', sales: 41000, profit: 14500 },
  { category: 'Beauty', sales: 29000, profit: 9800 },
];

const trafficData = [
  { time: '00:00', visitors: 1200, pageViews: 3400 },
  { time: '04:00', visitors: 800, pageViews: 2100 },
  { time: '08:00', visitors: 2800, pageViews: 6200 },
  { time: '12:00', visitors: 4200, pageViews: 8900 },
  { time: '16:00', visitors: 3800, pageViews: 7600 },
  { time: '20:00', visitors: 2200, pageViews: 4800 },
];

const marketShareData = [
  { name: 'Desktop', value: 45, color: '#3b82f6' },
  { name: 'Mobile', value: 38, color: '#10b981' },
  { name: 'Tablet', value: 17, color: '#f59e0b' },
];

const performanceData = [
  { metric: 'CPU Usage', value: 68, color: '#ef4444' },
  { metric: 'Memory', value: 45, color: '#3b82f6' },
  { metric: 'Storage', value: 82, color: '#f59e0b' },
  { metric: 'Network', value: 35, color: '#10b981' },
];

// New data sets for additional charts
const skillsData = [
  { skill: 'React', current: 95, target: 100, fullMark: 100 },
  { skill: 'TypeScript', current: 88, target: 95, fullMark: 100 },
  { skill: 'Node.js', current: 82, target: 90, fullMark: 100 },
  { skill: 'Python', current: 75, target: 85, fullMark: 100 },
  { skill: 'AWS', current: 70, target: 80, fullMark: 100 },
  { skill: 'Docker', current: 65, target: 75, fullMark: 100 },
];

const correlationData = [
  { hours: 5, satisfaction: 3.2, productivity: 65 },
  { hours: 6, satisfaction: 4.1, productivity: 72 },
  { hours: 7, satisfaction: 4.8, productivity: 78 },
  { hours: 8, satisfaction: 5.5, productivity: 85 },
  { hours: 9, satisfaction: 4.9, productivity: 82 },
  { hours: 10, satisfaction: 4.2, productivity: 75 },
  { hours: 11, satisfaction: 3.8, productivity: 68 },
  { hours: 12, satisfaction: 3.1, productivity: 60 },
];

const conversionData = [
  { name: 'Website Visits', value: 10000, fill: '#3b82f6' },
  { name: 'Product Views', value: 6500, fill: '#06b6d4' },
  { name: 'Add to Cart', value: 3200, fill: '#10b981' },
  { name: 'Checkout', value: 1800, fill: '#f59e0b' },
  { name: 'Payment', value: 1200, fill: '#ef4444' },
  { name: 'Purchase', value: 950, fill: '#8b5cf6' },
];

const hierarchicalData = [
  { name: 'Technology', size: 45000, fill: '#3b82f6' },
  { name: 'Marketing', size: 32000, fill: '#10b981' },
  { name: 'Sales', size: 28000, fill: '#f59e0b' },
  { name: 'Support', size: 18000, fill: '#ef4444' },
  { name: 'HR', size: 12000, fill: '#8b5cf6' },
  { name: 'Finance', size: 15000, fill: '#06b6d4' },
];

const quarterlyData = [
  { quarter: 'Q1', newCustomers: 1200, returning: 2800, revenue: 45000 },
  { quarter: 'Q2', newCustomers: 1800, returning: 3200, revenue: 52000 },
  { quarter: 'Q3', newCustomers: 2100, returning: 3600, revenue: 58000 },
  { quarter: 'Q4', newCustomers: 2400, returning: 4100, revenue: 65000 },
];

const channelData = [
  { channel: 'Organic Search', sessions: 4500, conversions: 320 },
  { channel: 'Social Media', sessions: 3200, conversions: 180 },
  { channel: 'Email Marketing', sessions: 2800, conversions: 420 },
  { channel: 'Direct Traffic', sessions: 2100, conversions: 160 },
  { channel: 'Referrals', sessions: 1500, conversions: 95 },
  { channel: 'Paid Ads', sessions: 1200, conversions: 110 },
];

const engagementData = [
  { name: 'Very High', value: 18, color: '#10b981' },
  { name: 'High', value: 32, color: '#3b82f6' },
  { name: 'Medium', value: 28, color: '#f59e0b' },
  { name: 'Low', value: 15, color: '#ef4444' },
  { name: 'Very Low', value: 7, color: '#6b7280' },
];

const kpiData = [
  {
    title: 'Total Revenue',
    value: '$124,590',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Active Users',
    value: '8,420',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Total Orders',
    value: '5,340',
    change: '+15.3%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Bounce Rate',
    value: '24.8%',
    change: '-3.1%',
    trend: 'down',
    icon: Activity,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Analytics Dashboard
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
            Comprehensive insights and metrics to drive your business forward with real-time data visualization
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className={`absolute inset-0 ${kpi.bgColor} opacity-20`} />
                <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-slate-600">{kpi.title}</CardTitle>
                  <Icon className={`h-5 w-5 ${kpi.color}`} />
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-2xl font-bold text-slate-900 mb-1">{kpi.value}</div>
                  <div className="flex items-center text-sm">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                      {kpi.change}
                    </span>
                    <span className="text-slate-500 ml-1">vs last month</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue Trend - Area Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue progression over the year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" className="text-xs text-slate-600" />
                    <YAxis className="text-xs text-slate-600" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Category Performance - Bar Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Category Performance</CardTitle>
              <CardDescription>Sales and profit by product category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="category" className="text-xs text-slate-600" angle={-45} textAnchor="end" height={80} />
                    <YAxis className="text-xs text-slate-600" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Traffic Analytics - Line Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Traffic Analytics</CardTitle>
              <CardDescription>Hourly website traffic and page views</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="time" className="text-xs text-slate-600" />
                    <YAxis className="text-xs text-slate-600" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="visitors" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 6 }} />
                    <Line type="monotone" dataKey="pageViews" stroke="#06b6d4" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Device Distribution - Pie Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Device Distribution</CardTitle>
              <CardDescription>User traffic breakdown by device type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={marketShareData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      innerRadius={40}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {marketShareData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Skills Radar Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Technology Skills</CardTitle>
              <CardDescription>Current vs target proficiency levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillsData}>
                    <PolarGrid className="opacity-30" />
                    <PolarAngleAxis dataKey="skill" className="text-xs text-slate-600" />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      className="text-xs text-slate-600"
                      tickCount={6}
                    />
                    <Radar
                      name="Current"
                      dataKey="current"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Radar
                      name="Target"
                      dataKey="target"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.1}
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    <Legend />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Engagement Donut Chart */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">User Engagement</CardTitle>
              <CardDescription>Distribution of user engagement levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={engagementData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {engagementData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Conversion Funnel */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Conversion Funnel</CardTitle>
              <CardDescription>Customer journey through sales process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <FunnelChart>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Funnel
                      dataKey="value"
                      data={conversionData}
                      isAnimationActive
                    >
                      <LabelList position="center" fill="#fff" stroke="none" />
                    </Funnel>
                  </FunnelChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Department Budget Treemap */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Department Budgets</CardTitle>
              <CardDescription>Budget allocation across departments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <Treemap
                    data={hierarchicalData}
                    dataKey="size"
                    aspectRatio={4 / 3}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                  </Treemap>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Hours vs Satisfaction Scatter Plot */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Work-Life Balance</CardTitle>
              <CardDescription>Correlation between work hours and satisfaction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart data={correlationData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="hours"
                      type="number"
                      domain={['dataMin', 'dataMax']}
                      name="Work Hours"
                      className="text-xs text-slate-600"
                    />
                    <YAxis
                      dataKey="satisfaction"
                      type="number"
                      domain={['dataMin', 'dataMax']}
                      name="Satisfaction"
                      className="text-xs text-slate-600"
                    />
                    <Scatter
                      name="Satisfaction vs Hours"
                      dataKey="satisfaction"
                      fill="#3b82f6"
                    />
                    <Tooltip
                      cursor={{ strokeDasharray: '3 3' }}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Marketing Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
          {/* Channel Performance - Horizontal Bar */}
          {/* <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Marketing Channels</CardTitle>
              <CardDescription>Performance by traffic source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={channelData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis type="number" className="text-xs text-slate-600" />
                    <YAxis
                      dataKey="channel"
                      type="category"
                      className="text-xs text-slate-600"
                      width={100}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="sessions" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="conversions" fill="#10b981" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card> */}

          {/* Quarterly Growth - Stacked Area */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Quarterly Growth</CardTitle>
              <CardDescription>Customer acquisition trends by quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-72 lg:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={quarterlyData}>
                    <defs>
                      <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      </linearGradient>
                      <linearGradient id="colorReturning" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="quarter" className="text-xs text-slate-600" />
                    <YAxis className="text-xs text-slate-600" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="newCustomers"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="url(#colorNew)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="returning"
                      stackId="1"
                      stroke="#10b981"
                      fill="url(#colorReturning)"
                      strokeWidth={2}
                    />
                    <Legend />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Combined Chart */}
          <Card className="lg:col-span-2 shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Multi-Metric Overview</CardTitle>
              <CardDescription>Combined view of users, revenue, and orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72 sm:h-80 lg:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" className="text-xs text-slate-600" />
                    <YAxis yAxisId="left" className="text-xs text-slate-600" />
                    <YAxis yAxisId="right" orientation="right" className="text-xs text-slate-600" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar yAxisId="left" dataKey="users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} />
                    <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* System Performance - Radial Charts */}
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">System Performance</CardTitle>
              <CardDescription>Real-time system metrics overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {performanceData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{item.metric}</span>
                      <Badge variant="secondary" className="text-xs">
                        {item.value}%
                      </Badge>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ 
                          width: `${item.value}%`, 
                          backgroundColor: item.color 
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
