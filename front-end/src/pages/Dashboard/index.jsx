import React from 'react';
import { Activity, FileText, Heart, TrendingUp, Calendar, Clock } from 'lucide-react';

export default function Dashboard() {
  const reports = [
    { id: 1, name: "Blood Test Report", date: "Oct 17, 2025", type: "Lab" },
    { id: 2, name: "X-Ray Chest", date: "Oct 15, 2025", type: "Imaging" },
  ];
  
  const vitals = [
    { id: 1, bp: "130/80", sugar: "95", date: "Oct 18, 2025", time: "09:30 AM" },
    { id: 2, bp: "125/78", sugar: "92", date: "Oct 16, 2025", time: "10:15 AM" },
  ];

  const stats = [
    {
      title: "Total Reports",
      value: reports.length,
      icon: FileText,
      color: "bg-blue-500",
      trend: "+2 this month"
    },
    {
      title: "Vitals Entries",
      value: vitals.length,
      icon: Activity,
      color: "bg-green-500",
      trend: "Updated 2 days ago"
    },
    {
      title: "Health Score",
      value: "85%",
      icon: Heart,
      color: "bg-red-500",
      trend: "+5% improvement"
    },
    {
      title: "Next Checkup",
      value: "7 days",
      icon: Calendar,
      color: "bg-purple-500",
      trend: "Oct 27, 2025"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, Ahmed!</h1>
              <p className="text-gray-500 mt-1 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Aaj ki date: October 20, 2025
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg shadow-lg">
              <Heart className="w-5 h-5" />
              <span className="font-semibold">Health Status: Good</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <p className="text-xs text-gray-400">{stat.trend}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Reports */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Recent Reports
              </h2>
              <button className="text-blue-500 hover:text-blue-600 text-sm font-semibold">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{report.name}</p>
                      <p className="text-sm text-gray-500">{report.type} • {report.date}</p>
                    </div>
                  </div>
                  <button className="text-blue-500 hover:text-blue-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Vitals */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-500" />
                Latest Vitals
              </h2>
              <button className="text-green-500 hover:text-green-600 text-sm font-semibold">
                Add New
              </button>
            </div>
            <div className="space-y-4">
              {vitals.map((vital) => (
                <div key={vital.id} className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {vital.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {vital.time}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <p className="text-xs text-gray-500 mb-1">Blood Pressure</p>
                      <p className="text-lg font-bold text-gray-900">{vital.bp}</p>
                      <p className="text-xs text-green-600 mt-1">Normal</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <p className="text-xs text-gray-500 mb-1">Blood Sugar</p>
                      <p className="text-lg font-bold text-gray-900">{vital.sugar}</p>
                      <p className="text-xs text-green-600 mt-1">Optimal</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-all text-center">
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-semibold">Upload Report</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-all text-center">
              <Activity className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-semibold">Log Vitals</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-all text-center">
              <Calendar className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-semibold">Schedule Visit</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm p-4 rounded-lg transition-all text-center">
              <Heart className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-semibold">Health Tips</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 bg-white rounded-xl shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
            {/* Brand Section */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">HealthTrack</span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Your trusted companion for managing health records, tracking vitals, and staying on top of your wellness journey.
              </p>
              <div className="flex gap-3">
                <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0C18.718 7.264 18.982 8.378 19 12c-.018 3.629-.285 4.736-2.559 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Dashboard</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">My Reports</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Vitals History</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Appointments</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-600 text-sm">
                © 2025 HealthTrack. All rights reserved.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Heart className="w-4 h-4 text-red-500" />
                <span>Made with care for your health</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}