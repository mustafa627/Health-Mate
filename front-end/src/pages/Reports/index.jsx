import React, { useState } from 'react';
import { FileText, Download, Eye, Trash2, Search, Filter, Calendar, Clock, ChevronRight, AlertCircle } from 'lucide-react';

export default function YourReports() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  
  const reports = [
    { 
      id: 1, 
      name: "Complete Blood Count (CBC)", 
      date: "2024-10-15",
      time: "09:30 AM",
      type: "Lab Test",
      doctor: "Dr. Sarah Ahmed",
      hospital: "Aga Khan Hospital",
      size: "2.4 MB",
      status: "completed",
      category: "blood"
    },
    { 
      id: 2, 
      name: "Chest X-Ray Report", 
      date: "2024-09-20",
      time: "02:15 PM",
      type: "Imaging",
      doctor: "Dr. Ali Raza",
      hospital: "Liaquat National Hospital",
      size: "5.8 MB",
      status: "completed",
      category: "imaging"
    },
    { 
      id: 3, 
      name: "Lipid Profile Test", 
      date: "2024-09-10",
      time: "11:00 AM",
      type: "Lab Test",
      doctor: "Dr. Fatima Khan",
      hospital: "South City Hospital",
      size: "1.9 MB",
      status: "completed",
      category: "blood"
    },
    { 
      id: 4, 
      name: "ECG Report", 
      date: "2024-08-25",
      time: "03:45 PM",
      type: "Cardiology",
      doctor: "Dr. Hassan Mehmood",
      hospital: "Tabba Heart Institute",
      size: "3.2 MB",
      status: "completed",
      category: "heart"
    },
  ];

  const stats = [
    { label: "Total Reports", value: reports.length, color: "bg-blue-500" },
    { label: "This Month", value: 2, color: "bg-green-500" },
    { label: "Lab Tests", value: 2, color: "bg-purple-500" },
    { label: "Imaging", value: 1, color: "bg-orange-500" },
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || report.category === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Medical Reports</h1>
              <p className="text-gray-500 mt-1">Access and manage all your health documents</p>
            </div>
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
              <Download className="w-5 h-5" />
              Download All
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                <FileText className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports, doctors, hospitals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  filterType === 'all' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('blood')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  filterType === 'blood' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Lab Tests
              </button>
              <button
                onClick={() => setFilterType('imaging')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  filterType === 'imaging' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Imaging
              </button>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            filteredReports.map((report) => (
              <div key={report.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Icon and Main Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-4 rounded-xl">
                        <FileText className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{report.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}>
                            {report.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>{report.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span>{report.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="font-semibold text-gray-900">Type:</span>
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">
                          {report.type}
                        </span>
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-900">Doctor:</span> {report.doctor}
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-900">Hospital:</span> {report.hospital}
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-900">Size:</span> {report.size}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2">
                      <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-all">
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">View</span>
                      </button>
                      <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                      </button>
                      <button className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Need to upload a new report?</h3>
              <p className="text-blue-100">Upload your latest medical reports and keep your health records organized.</p>
            </div>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg flex items-center gap-2 whitespace-nowrap">
              Upload Report
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}