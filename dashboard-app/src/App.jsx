import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import KpiCard from './components/kpi/KpiCard';
import SalesLineChart from './components/charts/SalesLineChart';
import CategoryBarChart from './components/charts/CategoryBarChart';
import StatusPieChart from './components/charts/StatusPieChart';
import TransactionTable from './components/table/TransactionTable';
import InsightSection from './components/InsightSection';
import { DollarSign, ShoppingBag, CreditCard, Users, FileText } from 'lucide-react';
import { kpiData } from './data/mockData';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderDashboard = () => (
    <div className="max-w-7xl mx-auto space-y-6 fade-in">
      <div className="mb-8 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm">Welcome back, Admin. Here's what's happening with your store today.</p>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        <KpiCard 
          title="Total Revenue" 
          value={`$${kpiData.totalRevenue.toLocaleString()}`} 
          subtitle={
            <span className="flex items-center text-green-600">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
              12.5% from last month
            </span>
          }
          icon={DollarSign}
          colorClass="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <KpiCard 
          title="Total Transactions" 
          value={kpiData.totalTransactions.toLocaleString()} 
          subtitle={
            <span className="flex items-center text-green-600">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
              5.2% from last month
            </span>
          }
          icon={ShoppingBag}
          colorClass="bg-gradient-to-br from-emerald-400 to-emerald-500"
        />
        <KpiCard 
          title="Avg. Transaction" 
          value={`$${kpiData.avgTransaction}`} 
          subtitle={
            <span className="flex items-center text-red-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
              1.1% from last month
            </span>
          }
          icon={CreditCard}
          colorClass="bg-gradient-to-br from-purple-500 to-purple-600"
        />
      </div>

      {/* Charts Section Abstract Styling */}
      <div className="flex flex-col lg:flex-row justify-center items-center gap-12 my-12 bg-white/40 p-8 pt-10 pb-12 rounded-3xl border border-white backdrop-blur-sm shadow-sm relative overflow-visible">
        <div className="flex-1 w-full max-w-xs flex flex-col justify-end h-72 border-b border-gray-200/50 pb-4">
          <CategoryBarChart />
        </div>
        <div className="flex-1 w-full max-w-xs flex justify-center items-center">
          <StatusPieChart />
        </div>
        <div className="flex-1 w-full max-w-xs flex flex-col justify-end h-72 border-b border-gray-200/50 pb-4">
          <SalesLineChart />
        </div>
      </div>

      {/* Table Section */}
      <div className="mt-12">
        <TransactionTable />
      </div>

      {/* Insights Section */}
      <InsightSection />
      
      <div className="h-4"></div>
    </div>
  );

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return renderDashboard();
      case 'transactions':
        return (
          <div className="max-w-7xl mx-auto space-y-6 fade-in">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Transactions History</h1>
            <p className="text-gray-500 text-sm mb-6">Manage and search your store's entire transaction record.</p>
            <TransactionTable />
          </div>
        );
      case 'customers':
        return (
          <div className="max-w-7xl mx-auto space-y-6 fade-in">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Customer Database</h1>
            <div className="bg-white/50 backdrop-blur border border-white p-12 rounded-xl shadow-sm flex flex-col items-center justify-center text-center mt-10">
              <Users size={64} className="text-gray-400 mb-6" />
              <h2 className="text-xl font-bold text-gray-800 mb-2">Customers Module</h2>
              <p className="text-gray-500 max-w-md">The CRM (Customer Relationship Management) module is currently under development. Soon you'll be able to manage client profiles here.</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="max-w-7xl mx-auto space-y-6 fade-in">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Analytics & Reports</h1>
            <div className="bg-white/50 backdrop-blur border border-white p-12 rounded-xl shadow-sm flex flex-col items-center justify-center text-center mt-10">
              <FileText size={64} className="text-gray-400 mb-6" />
              <h2 className="text-xl font-bold text-gray-800 mb-2">Reports Generator</h2>
              <p className="text-gray-500 max-w-md">Automated PDF and Excel export generation is currently under development. Analytics summaries will be available here.</p>
            </div>
          </div>
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-[#fbf5eb] overflow-hidden font-sans selection:bg-[#2cb7a4] selection:text-white">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 scroll-smooth">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
