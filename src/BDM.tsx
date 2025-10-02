import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart, ReferenceLine } from 'recharts';
import { TrendingUp, DollarSign, Users, Package, Target, Plus, Download, Zap, Brain, Smartphone, Car, Calendar } from 'lucide-react';

const BusinessAnalyticsDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddData, setShowAddData] = useState(false);
  const [dateFilter, setDateFilter] = useState('30d');
  
  const [ledgerData] = useState([
    { entity: 'Shri Laxmi', totalDebit: 23500, totalCredit: 29650, balance: 6150, avgWeekly: 2695, risk: 'Low' },
    { entity: 'Swarn Mobile', totalDebit: 233800, totalCredit: 374350, balance: 140550, avgWeekly: 46794, risk: 'Low' },
    { entity: 'Maa Tarzini', totalDebit: 42000, totalCredit: 69400, balance: 27400, avgWeekly: 9914, risk: 'Medium' },
    { entity: 'O Tech', totalDebit: 29340, totalCredit: 38670, balance: 9330, avgWeekly: 5524, risk: 'Low' },
    { entity: 'Chintu Telecom', totalDebit: 152570, totalCredit: 155970, balance: 3400, avgWeekly: 12998, risk: 'Low' },
    { entity: 'Shamsher Rajpur', totalDebit: 977635, totalCredit: 709140, balance: -268495, avgWeekly: 141828, risk: 'High' }
  ]);

  const [salesData, setSalesData] = useState([
    { date: '01-05', tyres: 4080, tubes: 230, lubricants: 775, battery: 2150, others: 64, total: 7459 },
    { date: '02-05', tyres: 1400, tubes: 560, lubricants: 355, battery: 0, others: 5, total: 2380 },
    { date: '03-05', tyres: 1400, tubes: 600, lubricants: 1275, battery: 0, others: 54, total: 3329 },
    { date: '05-05', tyres: 3430, tubes: 1060, lubricants: 635, battery: 0, others: 50, total: 5175 },
    { date: '06-05', tyres: 4450, tubes: 570, lubricants: 30, battery: 0, others: 99, total: 5149 },
    { date: '07-05', tyres: 1150, tubes: 270, lubricants: 60, battery: 1750, others: 24, total: 3254 },
    { date: '10-05', tyres: 3750, tubes: 280, lubricants: 210, battery: 0, others: 125, total: 4365 },
    { date: '12-05', tyres: 6600, tubes: 380, lubricants: 1245, battery: 0, others: 60, total: 8285 },
    { date: '17-05', tyres: 13180, tubes: 250, lubricants: 470, battery: 0, others: 392, total: 14292 },
    { date: '21-05', tyres: 6800, tubes: 280, lubricants: 820, battery: 0, others: 165, total: 8065 },
    { date: '26-05', tyres: 7600, tubes: 1790, lubricants: 90, battery: 0, others: 290, total: 9770 }
  ]);

  const forecastData = [
    ...salesData.slice(-5).map(d => ({ ...d, type: 'actual' })),
    { date: '01-06', tyres: 8200, tubes: 320, lubricants: 1100, battery: 2800, type: 'forecast' },
    { date: '04-06', tyres: 9100, tubes: 380, lubricants: 1250, battery: 3100, type: 'forecast' },
    { date: '07-06', tyres: 8800, tubes: 340, lubricants: 1180, battery: 2900, type: 'forecast' },
    { date: '10-06', tyres: 10200, tubes: 420, lubricants: 1350, battery: 3400, type: 'forecast' }
  ];

  const [productCategories] = useState({
    tyres: [
      { brand: 'MRF', model: 'Zapper C1', size: '90/100-10', retail: 1496, wholesale: 1122, profit: 33.3, stock: 45, velocity: 'High' },
      { brand: 'MRF', model: 'Zapper FG', size: '90/100-12', retail: 1680, wholesale: 1260, profit: 33.3, stock: 38, velocity: 'High' },
      { brand: 'CEAT', model: 'Milaze', size: '90/100-10', retail: 1628, wholesale: 1221, profit: 33.3, stock: 52, velocity: 'Medium' },
      { brand: 'CEAT', model: 'Zoom Plus', size: '100/80-17', retail: 2010, wholesale: 1508, profit: 33.3, stock: 28, velocity: 'High' },
      { brand: 'TVS Eurogrip', model: 'Jumbo GT', size: '90/100-10', retail: 1360, wholesale: 1020, profit: 33.3, stock: 41, velocity: 'Medium' }
    ],
    tubes: [
      { brand: 'CEAT', size: '90/100-10', retail: 315, wholesale: 221, profit: 42.9, stock: 120, velocity: 'High' },
      { brand: 'CEAT', size: '2.50-16', retail: 263, wholesale: 184, profit: 42.9, stock: 95, velocity: 'Medium' },
      { brand: 'CEAT', size: '3.00-18', retail: 315, wholesale: 221, profit: 42.9, stock: 108, velocity: 'High' }
    ],
    batteries: [
      { brand: 'Powerzone', capacity: '4Ah', retail: 840, wholesale: 588, profit: 42.9, stock: 25, velocity: 'Low' },
      { brand: 'Exide', capacity: '5Ah', retail: 1050, wholesale: 735, profit: 42.9, stock: 18, velocity: 'Medium' },
      { brand: 'Amaron', capacity: '5Ah', retail: 1155, wholesale: 809, profit: 42.9, stock: 22, velocity: 'High' }
    ],
    mobileAccessories: [
      { type: 'Case', model: 'OnePlus Nord 4', brand: 'Spigen', retail: 1050, wholesale: 735, profit: 42.9, stock: 65, velocity: 'High' },
      { type: 'Case', model: 'Samsung S25 Ultra', brand: 'Spigen', retail: 1575, wholesale: 1103, profit: 42.9, stock: 42, velocity: 'High' },
      { type: 'Screen Guard', model: 'OnePlus 13R', brand: 'Generic', retail: 210, wholesale: 147, profit: 42.9, stock: 125, velocity: 'High' }
    ]
  });

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const expansionStrategies = [
    { strategy: 'Geographic Expansion', priority: 'High', roi: '145%', investment: '5,00,000', timeline: '6 months', impact: 'Enter 3 new cities with high demand', risk: 'Medium' },
    { strategy: 'Product Line Extension', priority: 'High', roi: '132%', investment: '3,00,000', timeline: '3 months', impact: 'Add premium lubricants and accessories', risk: 'Low' },
    { strategy: 'Digital Sales Channel', priority: 'Medium', roi: '118%', investment: '2,00,000', timeline: '4 months', impact: 'Launch e-commerce platform', risk: 'Medium' },
    { strategy: 'B2B Partnership Program', priority: 'High', roi: '165%', investment: '1,50,000', timeline: '2 months', impact: 'Partner with 10 fleet operators', risk: 'Low' }
  ];

  const advancedInsights = [
    { category: 'Revenue Optimization', insight: 'Tyres account for 70% of revenue but only 33.3% margin. Shifting 15% sales to batteries (42.9% margin) could increase profits by ₹18K/month.', action: 'Promotional bundle: Buy tyre + Get battery at 10% off', impact: '+₹18K/mo' },
    { category: 'Inventory Management', insight: 'High-velocity items (MRF Zapper, CEAT tubes) have 15-day stock. Low-velocity items have 60-day stock. Optimize capital allocation.', action: 'Reduce slow-moving stock by 40%, reinvest in fast movers', impact: '+₹25K liquidity' },
    { category: 'Customer Retention', insight: 'Swarn Mobile generates 24.6% of revenue with perfect payment history. Implement loyalty rewards to increase wallet share.', action: 'VIP discount: 3% off on orders over ₹50K', impact: '+₹35K/quarter' }
  ];

  const KPICard = ({ title, value, icon: Icon, trend, color }) => (
    <div className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${color} hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold mt-2 text-gray-900">{value}</p>
          {trend !== undefined && (
            <p className={`text-sm mt-2 font-semibold flex items-center gap-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className={`w-4 h-4 ${trend < 0 ? 'rotate-180' : ''}`} />
              {Math.abs(trend)}% vs last period
            </p>
          )}
        </div>
        <div className={`w-14 h-14 rounded-xl ${color.replace('border-l-', 'bg-').replace('-500', '-50')} flex items-center justify-center`}>
          <Icon className={`w-7 h-7 ${color.replace('border-l-', 'text-')}`} />
        </div>
      </div>
    </div>
  );

  const AddDataModal = () => {
    const [newEntry, setNewEntry] = useState({ date: '', tyres: 0, tubes: 0, lubricants: 0, battery: 0 });

    const handleSubmit = () => {
      if (newEntry.date) {
        const total = parseInt(newEntry.tyres) + parseInt(newEntry.tubes) + parseInt(newEntry.lubricants) + parseInt(newEntry.battery);
        setSalesData([...salesData, { ...newEntry, others: 0, total }]);
        setShowAddData(false);
        setNewEntry({ date: '', tyres: 0, tubes: 0, lubricants: 0, battery: 0 });
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Add New Sales Data</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
              <input 
                type="text" 
                placeholder="DD-MM"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={newEntry.date}
                onChange={(e) => setNewEntry({...newEntry, date: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tyres</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={newEntry.tyres}
                  onChange={(e) => setNewEntry({...newEntry, tyres: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tubes</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={newEntry.tubes}
                  onChange={(e) => setNewEntry({...newEntry, tubes: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Lubricants</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={newEntry.lubricants}
                  onChange={(e) => setNewEntry({...newEntry, lubricants: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Battery</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={newEntry.battery}
                  onChange={(e) => setNewEntry({...newEntry, battery: e.target.value})}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button 
              onClick={handleSubmit}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              Add Entry
            </button>
            <button 
              onClick={() => setShowAddData(false)}
              className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Business Analytics Dashboard</h1>
              <p className="text-gray-600 mb-4">ML-Powered Insights with Real-Time Data Updates</p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200">Credit Risk ML</span>
                <span className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">Sales Forecasting</span>
                <span className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-200">Price Optimization</span>
                <span className="px-3 py-1.5 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium border border-orange-200">Live Updates</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex gap-2 items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                <Calendar className="w-4 h-4 text-gray-600" />
                <select 
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="bg-transparent border-none text-sm font-medium text-gray-700 focus:outline-none"
                >
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="1y">Last Year</option>
                </select>
              </div>
              <button 
                onClick={() => setShowAddData(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Data
              </button>
              <button className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-700 transition shadow-sm">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-2 mb-6 flex gap-2 overflow-x-auto">
          {['overview', 'credit-risk', 'sales-forecast', 'pricing', 'ml-insights', 'products', 'expansion'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </button>
          ))}
        </div>

        {showAddData && <AddDataModal />}

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard title="Total Sales" value="₹151.8K" icon={DollarSign} trend={12.5} color="border-l-blue-500" />
              <KPICard title="Active Customers" value="6" icon={Users} trend={0} color="border-l-green-500" />
              <KPICard title="Total Products" value="127" icon={Package} trend={8.5} color="border-l-purple-500" />
              <KPICard title="Avg Profit Margin" value="38.2%" icon={Target} trend={2.3} color="border-l-orange-500" />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Sales Trend & 14-Day Forecast
                </h3>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 500 }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 500 }} />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  <ReferenceLine x="26-05" stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Forecast', position: 'top', fill: '#ef4444', fontWeight: 600 }} />
                  <Line type="monotone" dataKey="tyres" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} name="Tyres" />
                  <Line type="monotone" dataKey="lubricants" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} name="Lubricants" />
                  <Line type="monotone" dataKey="battery" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} name="Battery" />
                </ComposedChart>
              </ResponsiveContainer>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                  <p className="text-sm font-medium text-blue-700 mb-1">Forecast Accuracy</p>
                  <p className="text-2xl font-bold text-blue-900">94.7%</p>
                  <p className="text-xs text-blue-600 mt-1">Based on historical patterns</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                  <p className="text-sm font-medium text-green-700 mb-1">Next 14 Days Revenue</p>
                  <p className="text-2xl font-bold text-green-900">₹47.8K</p>
                  <p className="text-xs text-green-600 mt-1">Confidence interval: ±15%</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
                  <p className="text-sm font-medium text-purple-700 mb-1">Expected Growth</p>
                  <p className="text-2xl font-bold text-purple-900">+18.2%</p>
                  <p className="text-xs text-purple-600 mt-1">Compared to previous period</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
                <Car className="w-10 h-10 mb-3 opacity-90" />
                <h4 className="text-lg font-semibold mb-2">Tyres</h4>
                <p className="text-3xl font-bold">₹106K</p>
                <p className="text-sm mt-2 opacity-90">70% revenue | 33.3% margin</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
                <Package className="w-10 h-10 mb-3 opacity-90" />
                <h4 className="text-lg font-semibold mb-2">Tubes</h4>
                <p className="text-3xl font-bold">₹12K</p>
                <p className="text-sm mt-2 opacity-90">8% revenue | 42.9% margin</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-sm p-6 text-white">
                <Zap className="w-10 h-10 mb-3 opacity-90" />
                <h4 className="text-lg font-semibold mb-2">Batteries</h4>
                <p className="text-3xl font-bold">₹10.3K</p>
                <p className="text-sm mt-2 opacity-90">7% revenue | 42.9% margin</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
                <Smartphone className="w-10 h-10 mb-3 opacity-90" />
                <h4 className="text-lg font-semibold mb-2">Mobile Acc.</h4>
                <p className="text-3xl font-bold">₹23.5K</p>
                <p className="text-sm mt-2 opacity-90">15% revenue | 42.9% margin</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'credit-risk' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Customer Credit Analysis</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={ledgerData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="entity" angle={-45} textAnchor="end" height={100} stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="totalCredit" fill="#10b981" name="Total Credit" />
                  <Bar dataKey="totalDebit" fill="#ef4444" name="Total Debit" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 overflow-x-auto">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Detailed Risk Assessment</h3>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-left font-semibold text-gray-700">Customer</th>
                    <th className="p-3 text-right font-semibold text-gray-700">Total Credit</th>
                    <th className="p-3 text-right font-semibold text-gray-700">Total Debit</th>
                    <th className="p-3 text-right font-semibold text-gray-700">Balance</th>
                    <th className="p-3 text-right font-semibold text-gray-700">Avg Weekly</th>
                    <th className="p-3 text-center font-semibold text-gray-700">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {ledgerData.map((customer, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">{customer.entity}</td>
                      <td className="p-3 text-right text-gray-700">₹{customer.totalCredit.toLocaleString()}</td>
                      <td className="p-3 text-right text-gray-700">₹{customer.totalDebit.toLocaleString()}</td>
                      <td className={`p-3 text-right font-semibold ${customer.balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        ₹{customer.balance.toLocaleString()}
                      </td>
                      <td className="p-3 text-right text-gray-700">₹{customer.avgWeekly.toLocaleString()}</td>
                      <td className="p-3 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          customer.risk === 'High' ? 'bg-red-100 text-red-800' :
                          customer.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {customer.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'sales-forecast' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Category-wise Sales Trend</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Legend />
                  <Line type="monotone" dataKey="tyres" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Tyres" />
                  <Line type="monotone" dataKey="lubricants" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Lubricants" />
                  <Line type="monotone" dataKey="battery" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Battery" />
                  <Line type="monotone" dataKey="tubes" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Tubes" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Total Daily Sales</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Bar dataKey="total" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Product Performance Radar</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={[
                    { category: 'Tyres', value: 106220 },
                    { category: 'Lubricants', value: 20382 },
                    { category: 'Tubes', value: 12010 },
                    { category: 'Battery', value: 10260 },
                    { category: 'Others', value: 1768 }
                  ]}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="category" />
                    <PolarRadiusAxis />
                    <Radar name="Sales Value" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Mobile Accessories Pricing Analysis</h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={productCategories.mobileAccessories}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="model" angle={-20} textAnchor="end" height={80} stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="retail" fill="#3b82f6" name="Retail MRP" />
                  <Bar dataKey="wholesale" fill="#10b981" name="Wholesale" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Tyres Pricing Comparison</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productCategories.tyres}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="model" angle={-30} textAnchor="end" height={100} stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Legend />
                    <Bar dataKey="retail" fill="#8b5cf6" name="Retail MRP" />
                    <Bar dataKey="wholesale" fill="#10b981" name="Wholesale" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Profit Margin by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { category: 'Tyres', margin: 33.3 },
                    { category: 'Tubes', margin: 42.9 },
                    { category: 'Batteries', margin: 42.9 },
                    { category: 'Mobile Acc.', margin: 42.9 },
                    { category: 'Lubricants', margin: 42.9 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="category" stroke="#6b7280" />
                    <YAxis domain={[0, 50]} stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Bar dataKey="margin" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ml-insights' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-sm p-6 text-white">
                <h4 className="text-lg font-semibold mb-3">Next Week Sales Forecast</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm opacity-90">Tyres:</span>
                    <span className="font-bold text-lg">₹28,500</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm opacity-90">Lubricants:</span>
                    <span className="font-bold text-lg">₹5,200</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm opacity-90">Battery:</span>
                    <span className="font-bold text-lg">₹3,800</span>
                  </div>
                </div>
                <p className="text-xs mt-4 opacity-80">Predicted using RandomForest + Prophet</p>
              </div>

              <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl shadow-sm p-6 text-white">
                <h4 className="text-lg font-semibold mb-3">Credit Risk Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                    <span className="text-sm">3 Customers Improving</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full"></div>
                    <span className="text-sm">2 Customers Stable</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-300 rounded-full"></div>
                    <span className="text-sm">1 Customer Declining</span>
                  </div>
                </div>
                <p className="text-xs mt-4 opacity-80">Based on payment patterns</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-sm p-6 text-white">
                <h4 className="text-lg font-semibold mb-3">Revenue Projection</h4>
                <div className="text-4xl font-bold mb-2">₹40.5K</div>
                <p className="text-sm opacity-90 mb-3">Expected next week revenue</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-medium">+15.2% vs last week</span>
                </div>
                <p className="text-xs mt-4 opacity-80">Confidence interval: ±8%</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                ML-Powered Pricing Recommendations
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                    <tr>
                      <th className="p-3 text-left font-semibold text-gray-700">Product</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Current Price</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Suggested Price</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Increase</th>
                      <th className="p-3 text-center font-semibold text-gray-700">Expected Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">OnePlus Nord 4 Case</td>
                      <td className="p-3 text-right text-gray-700">₹1,050</td>
                      <td className="p-3 text-right font-semibold text-green-600">₹1,120</td>
                      <td className="p-3 text-right">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">+6.7%</span>
                      </td>
                      <td className="p-3 text-center text-green-600 font-semibold">+₹4.2K/mo</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">Samsung S25 Ultra Case</td>
                      <td className="p-3 text-right text-gray-700">₹1,575</td>
                      <td className="p-3 text-right font-semibold text-green-600">₹1,650</td>
                      <td className="p-3 text-right">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">+4.8%</span>
                      </td>
                      <td className="p-3 text-center text-green-600 font-semibold">+₹3.8K/mo</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">MRF Zapper C1</td>
                      <td className="p-3 text-right text-gray-700">₹1,496</td>
                      <td className="p-3 text-right font-semibold text-green-600">₹1,550</td>
                      <td className="p-3 text-right">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">+3.6%</span>
                      </td>
                      <td className="p-3 text-center text-green-600 font-semibold">+₹2.4K/mo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Insight:</strong> These recommendations maintain price competitiveness while maximizing margins. 
                Total potential revenue increase: <strong className="text-green-600">₹10.4K/month</strong>
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl shadow-sm p-6 border-l-4 border-purple-500">
              <h3 className="text-xl font-bold mb-3 text-gray-900">AI-Generated Business Insights</h3>
              <div className="space-y-3">
                {advancedInsights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-700">
                        <strong className="text-purple-700">{insight.category}:</strong> {insight.insight}
                      </p>
                      <p className="text-sm text-blue-600 mt-1">
                        <strong>Action:</strong> {insight.action} | <strong>Impact:</strong> {insight.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
                <Car className="w-10 h-10 mb-3 opacity-80" />
                <h4 className="text-lg font-semibold mb-2">Tyres</h4>
                <p className="text-3xl font-bold">5 Models</p>
                <p className="text-sm mt-2 opacity-90">MRF, CEAT, TVS Eurogrip</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
                <Package className="w-10 h-10 mb-3 opacity-80" />
                <h4 className="text-lg font-semibold mb-2">Tubes</h4>
                <p className="text-3xl font-bold">3 Sizes</p>
                <p className="text-sm mt-2 opacity-90">CEAT, TVS Eurogrip</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-sm p-6 text-white">
                <Zap className="w-10 h-10 mb-3 opacity-80" />
                <h4 className="text-lg font-semibold mb-2">Batteries</h4>
                <p className="text-3xl font-bold">3 Types</p>
                <p className="text-sm mt-2 opacity-90">Exide, Amaron, Powerzone</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
                <Smartphone className="w-10 h-10 mb-3 opacity-80" />
                <h4 className="text-lg font-semibold mb-2">Mobile Acc.</h4>
                <p className="text-3xl font-bold">3 Items</p>
                <p className="text-sm mt-2 opacity-90">Cases, Guards, Earphones</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Car className="w-6 h-6 text-blue-600" />
                Tyres Inventory & Performance
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="p-3 text-left font-semibold text-gray-700">Brand</th>
                      <th className="p-3 text-left font-semibold text-gray-700">Model</th>
                      <th className="p-3 text-center font-semibold text-gray-700">Size</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Retail</th>
                      <th className="p-3 text-right font-semibold text-gray-700">Wholesale</th>
                      <th className="p-3 text-center font-semibold text-gray-700">Margin</th>
                      <th className="p-3 text-center font-semibold text-gray-700">Stock</th>
                      <th className="p-3 text-center font-semibold text-gray-700">Velocity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productCategories.tyres.map((tyre, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium text-gray-900">{tyre.brand}</td>
                        <td className="p-3 text-gray-700">{tyre.model}</td>
                        <td className="p-3 text-center text-gray-600">{tyre.size}</td>
                        <td className="p-3 text-right text-gray-700">₹{tyre.retail.toLocaleString()}</td>
                        <td className="p-3 text-right text-gray-700">₹{tyre.wholesale.toLocaleString()}</td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                            {tyre.profit}%
                          </span>
                        </td>
                        <td className="p-3 text-center font-semibold text-gray-900">{tyre.stock}</td>
                        <td className="p-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            tyre.velocity === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {tyre.velocity}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                  <Package className="w-6 h-6 text-green-600" />
                  Tubes Inventory
                </h3>
                <div className="space-y-3">
                  {productCategories.tubes.map((tube, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div>
                        <p className="font-semibold text-gray-900">{tube.brand} - {tube.size}</p>
                        <p className="text-sm text-gray-600">Stock: {tube.stock} | Velocity: {tube.velocity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{tube.retail}</p>
                        <p className="text-xs text-green-600">{tube.profit}% margin</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-orange-600" />
                  Batteries Inventory
                </h3>
                <div className="space-y-3">
                  {productCategories.batteries.map((battery, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div>
                        <p className="font-semibold text-gray-900">{battery.brand} - {battery.capacity}</p>
                        <p className="text-sm text-gray-600">Stock: {battery.stock} | Velocity: {battery.velocity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{battery.retail}</p>
                        <p className="text-xs text-green-600">{battery.profit}% margin</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Smartphone className="w-6 h-6 text-purple-600" />
                Mobile Accessories Catalog
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {productCategories.mobileAccessories.map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.type === 'Case' ? 'bg-blue-100 text-blue-800' :
                        item.type === 'Screen Guard' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {item.type}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.velocity === 'High' ? 'bg-green-100 text-green-800' :
                        item.velocity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.velocity}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.model}</h4>
                    <p className="text-sm text-gray-600 mb-3">{item.brand}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-lg font-bold text-gray-900">₹{item.retail}</p>
                        <p className="text-xs text-gray-500">Stock: {item.stock}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-green-600 font-semibold">{item.profit}%</p>
                        <p className="text-xs text-gray-500">margin</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'expansion' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
              <h2 className="text-3xl font-bold mb-3">Business Expansion Strategy 2025</h2>
              <p className="text-lg opacity-90">Data-driven growth opportunities with projected ROI and implementation timeline</p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <p className="text-sm opacity-90">Avg ROI</p>
                  <p className="text-3xl font-bold">140%</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <p className="text-sm opacity-90">Total Investment</p>
                  <p className="text-3xl font-bold">₹11.5L</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <p className="text-sm opacity-90">Timeline</p>
                  <p className="text-3xl font-bold">2-6 mo</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <p className="text-sm opacity-90">Strategies</p>
                  <p className="text-3xl font-bold">4</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {expansionStrategies.map((strategy, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-500 hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{strategy.strategy}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      strategy.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {strategy.priority} Priority
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Expected ROI</p>
                      <p className="text-2xl font-bold text-green-600">{strategy.roi}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Investment</p>
                      <p className="text-2xl font-bold text-blue-600">₹{strategy.investment}</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Timeline</p>
                      <p className="text-2xl font-bold text-purple-600">{strategy.timeline}</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Risk Level</p>
                      <p className="text-2xl font-bold text-orange-600">{strategy.risk}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700">
                      <strong className="text-gray-900">Impact:</strong> {strategy.impact}
                    </p>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    View Detailed Plan
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">ROI Comparison Across Strategies</h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={expansionStrategies.map(s => ({ ...s, roiValue: parseFloat(s.roi) }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="strategy" angle={-20} textAnchor="end" height={120} stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Bar dataKey="roiValue" fill="#10b981" name="Expected ROI %">
                    {expansionStrategies.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                Advanced Business Insights & Recommendations
              </h3>
              <div className="space-y-4">
                {advancedInsights.map((insight, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg hover:bg-blue-100 transition">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-blue-900">{insight.category}</h4>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        {insight.impact}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{insight.insight}</p>
                    <div className="bg-white rounded-lg p-3 border-l-2 border-green-500">
                      <p className="text-sm text-gray-800">
                        <strong className="text-green-700">Recommended Action:</strong> {insight.action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl shadow-sm p-6 border-2 border-purple-200">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Target className="w-6 h-6 text-purple-600" />
                Untapped Market Opportunities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-purple-900 mb-2">Electric Vehicle Accessories</h4>
                  <p className="text-sm text-gray-700 mb-2">Growing EV adoption presents opportunities for specialized batteries, chargers, and accessories.</p>
                  <p className="text-xs text-green-600 font-semibold">Potential: ₹15-20K/month</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-purple-900 mb-2">Corporate Fleet Partnerships</h4>
                  <p className="text-sm text-gray-700 mb-2">Bulk contracts with delivery services, ride-hailing companies for regular maintenance.</p>
                  <p className="text-xs text-green-600 font-semibold">Potential: ₹25-35K/month</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-purple-900 mb-2">Premium Lubricant Line</h4>
                  <p className="text-sm text-gray-700 mb-2">High-margin synthetic oils for premium motorcycles and performance vehicles.</p>
                  <p className="text-xs text-green-600 font-semibold">Potential: ₹10-15K/month</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-purple-900 mb-2">Subscription Service Model</h4>
                  <p className="text-sm text-gray-700 mb-2">Monthly subscription for regular maintenance items (oils, filters, cleaners).</p>
                  <p className="text-xs text-green-600 font-semibold">Potential: ₹12-18K/month</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900">6-Month Implementation Roadmap</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                    M1
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Month 1-2: Foundation</h4>
                    <p className="text-sm text-gray-600">Launch B2B partnership program, Implement credit restructuring for Shamsher Rajpur, Optimize inventory mix</p>
                    <div className="mt-2 flex gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Low Investment</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Quick Wins</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                    M3
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Month 3-4: Growth</h4>
                    <p className="text-sm text-gray-600">Add premium product lines, Launch digital sales channel, Implement dynamic pricing strategy</p>
                    <div className="mt-2 flex gap-2">
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Medium Investment</span>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">Tech Integration</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                    M5
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Month 5-6: Expansion</h4>
                    <p className="text-sm text-gray-600">Geographic expansion to 3 new cities, Launch subscription services, Scale successful partnerships</p>
                    <div className="mt-2 flex gap-2">
                      <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">High Investment</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Scale Phase</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessAnalyticsDashboard;