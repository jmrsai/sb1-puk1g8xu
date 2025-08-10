import React, { useState } from 'react';
import { Video, Phone, MessageSquare, Calendar, Users, Clock, CheckCircle, AlertTriangle, Monitor, Wifi, Camera, Mic, Settings, Share2, FileText, Download, Upload, Eye, Stethoscope, Heart, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const TeleMedicine: React.FC = () => {
  const [activeConsultation, setActiveConsultation] = useState<number | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'connecting' | 'disconnected'>('connected');
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);

  const upcomingConsultations = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      age: 45,
      condition: 'Diabetic Retinopathy Follow-up',
      time: '2:00 PM',
      date: 'Today',
      priority: 'High',
      type: 'Video',
      duration: '30 min',
      status: 'Scheduled',
      lastVisit: '2 weeks ago',
      aiAnalysis: 'Moderate NPDR detected'
    },
    {
      id: 2,
      patient: 'Michael Chen',
      age: 62,
      condition: 'Glaucoma Screening',
      time: '3:30 PM',
      date: 'Today',
      priority: 'Medium',
      type: 'Video',
      duration: '20 min',
      status: 'Scheduled',
      lastVisit: '3 months ago',
      aiAnalysis: 'Elevated IOP risk'
    },
    {
      id: 3,
      patient: 'Emma Rodriguez',
      age: 38,
      condition: 'AMD Consultation',
      time: '10:00 AM',
      date: 'Tomorrow',
      priority: 'Medium',
      type: 'Phone',
      duration: '15 min',
      status: 'Confirmed',
      lastVisit: '1 month ago',
      aiAnalysis: 'Early drusen detected'
    }
  ];

  const activePatients = [
    {
      id: 1,
      name: 'Dr. Smith - General Practice',
      location: 'Rural Clinic, Montana',
      caseType: 'Emergency Consultation',
      condition: 'Sudden Vision Loss',
      duration: '12:34',
      status: 'Active',
      priority: 'Critical'
    },
    {
      id: 2,
      name: 'Nurse Johnson - Community Health',
      location: 'Mobile Unit, Arizona',
      caseType: 'Screening Program',
      condition: 'Diabetic Eye Screening',
      duration: '08:15',
      status: 'Active',
      priority: 'Routine'
    }
  ];

  const consultationHistory = [
    {
      id: 1,
      patient: 'John Davis',
      date: '2024-01-15',
      condition: 'Retinal Detachment',
      outcome: 'Emergency referral completed',
      satisfaction: 5,
      followUp: 'Scheduled surgery'
    },
    {
      id: 2,
      patient: 'Lisa Wang',
      date: '2024-01-14',
      condition: 'Cataract Evaluation',
      outcome: 'Surgery recommended',
      satisfaction: 4,
      followUp: 'Pre-op scheduled'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Routine': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500';
      case 'Connecting': return 'bg-yellow-500';
      case 'Scheduled': return 'bg-blue-500';
      case 'Completed': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent mb-4"
        >
          TeleMedicine Platform
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 max-w-3xl mx-auto text-lg"
        >
          Connect with patients remotely, provide expert consultations, and deliver AI-powered eye care 
          to underserved communities worldwide through our advanced telemedicine platform.
        </motion.p>
      </div>

      {/* Connection Status & Quick Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Connection Status</p>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`w-3 h-3 rounded-full ${connectionStatus === 'connected' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                <span className="font-medium text-gray-900 capitalize">{connectionStatus}</span>
              </div>
            </div>
            <Wifi className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Consultations</p>
              <p className="text-2xl font-bold text-gray-900">{activePatients.length}</p>
            </div>
            <Video className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingConsultations.filter(c => c.date === 'Today').length}</p>
            </div>
            <Calendar className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Patients Served</p>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
            </div>
            <Users className="h-8 w-8 text-teal-500" />
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Consultations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Monitor className="h-5 w-5 text-blue-600" />
                <span>Active Consultations</span>
              </h3>
            </div>
            <div className="p-6">
              {activePatients.length > 0 ? (
                <div className="space-y-4">
                  {activePatients.map((patient) => (
                    <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(patient.status)}`}></div>
                          <h4 className="font-medium text-gray-900">{patient.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(patient.priority)}`}>
                            {patient.priority}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>{patient.duration}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Location:</p>
                          <p className="font-medium">{patient.location}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Case Type:</p>
                          <p className="font-medium">{patient.caseType}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-gray-600">Condition:</p>
                          <p className="font-medium">{patient.condition}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-4">
                        <button className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          <Video className="h-4 w-4" />
                          <span>Join Call</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                          <MessageSquare className="h-4 w-4" />
                          <span>Chat</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                          <FileText className="h-4 w-4" />
                          <span>Notes</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Monitor className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No active consultations</p>
                  <p className="text-sm text-gray-500 mt-1">Consultations will appear here when patients connect</p>
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-purple-600" />
                <span>Upcoming Appointments</span>
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingConsultations.map((consultation) => (
                  <div key={consultation.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Eye className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{consultation.patient}</h4>
                          <p className="text-sm text-gray-600">Age {consultation.age} • {consultation.condition}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">{consultation.time}</p>
                        <p className="text-sm text-gray-600">{consultation.date}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                      <div>
                        <p className="text-gray-600">Type:</p>
                        <div className="flex items-center space-x-1">
                          {consultation.type === 'Video' ? <Video className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                          <span className="font-medium">{consultation.type}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-600">Duration:</p>
                        <p className="font-medium">{consultation.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Priority:</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(consultation.priority)}`}>
                          {consultation.priority}
                        </span>
                      </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-blue-800">
                        <strong>AI Analysis:</strong> {consultation.aiAnalysis}
                      </p>
                      <p className="text-xs text-blue-600 mt-1">Last visit: {consultation.lastVisit}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                        <Video className="h-4 w-4" />
                        <span>Start Early</span>
                      </button>
                      <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>Reschedule</span>
                      </button>
                      <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                        <FileText className="h-4 w-4" />
                        <span>Review</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                <Video className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-700">Start Emergency Consultation</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                <Calendar className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-700">Schedule Appointment</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                <Users className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-700">Patient Management</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-4 py-3 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors">
                <Settings className="h-5 w-5 text-orange-600" />
                <span className="font-medium text-orange-700">Platform Settings</span>
              </button>
            </div>
          </div>

          {/* Recent Consultations */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Consultations</h3>
            <div className="space-y-3">
              {consultationHistory.map((consultation) => (
                <div key={consultation.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">{consultation.patient}</h4>
                    <span className="text-xs text-gray-500">{consultation.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{consultation.condition}</p>
                  <p className="text-xs text-gray-500 mb-2">{consultation.outcome}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < consultation.satisfaction ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-blue-600">{consultation.followUp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Consultations</span>
                <span className="font-medium text-gray-900">2,847</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Success Rate</span>
                <span className="font-medium text-green-600">96.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg Response Time</span>
                <span className="font-medium text-blue-600">2.3 min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Patient Satisfaction</span>
                <span className="font-medium text-purple-600">4.9/5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeleMedicine;