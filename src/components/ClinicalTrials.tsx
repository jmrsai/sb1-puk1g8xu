import React, { useState } from 'react';
import { Search, Filter, MapPin, Calendar, Users, Clock, CheckCircle, AlertCircle, ExternalLink, BookOpen, Award, Globe, Phone, Mail, Building, Microscope, Dna, Heart, Eye, Brain, Pill } from 'lucide-react';
import { motion } from 'framer-motion';

const ClinicalTrials: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');

  const clinicalTrials = [
    {
      id: 1,
      title: 'AI-Guided Anti-VEGF Therapy for Diabetic Macular Edema',
      nctId: 'NCT05234567',
      phase: 'Phase III',
      status: 'Recruiting',
      condition: 'Diabetic Retinopathy',
      sponsor: 'National Eye Institute',
      location: 'Multiple Centers (US)',
      participants: { enrolled: 245, target: 500 },
      startDate: '2024-01-15',
      estimatedCompletion: '2026-12-31',
      primaryEndpoint: 'Change in best-corrected visual acuity at 12 months',
      description: 'Randomized controlled trial comparing AI-guided personalized anti-VEGF therapy versus standard care for diabetic macular edema.',
      eligibility: {
        age: '18-80 years',
        criteria: ['Type 1 or 2 diabetes', 'Center-involved DME', 'BCVA 20/32 to 20/320'],
        exclusions: ['Previous anti-VEGF therapy', 'Proliferative diabetic retinopathy']
      },
      contacts: [
        { role: 'Principal Investigator', name: 'Dr. Sarah Chen, MD', phone: '(555) 123-4567', email: 'schen@nei.nih.gov' },
        { role: 'Study Coordinator', name: 'Jennifer Martinez, RN', phone: '(555) 123-4568', email: 'jmartinez@nei.nih.gov' }
      ],
      aiInvolvement: 'High',
      fundingAmount: '$2.5M',
      publications: 3,
      featured: true
    },
    {
      id: 2,
      title: 'Deep Learning for Early Glaucoma Detection in Primary Care',
      nctId: 'NCT05234568',
      phase: 'Phase II',
      status: 'Active',
      condition: 'Glaucoma',
      sponsor: 'Stanford University',
      location: 'California, USA',
      participants: { enrolled: 180, target: 300 },
      startDate: '2023-09-01',
      estimatedCompletion: '2025-08-31',
      primaryEndpoint: 'Sensitivity and specificity of AI screening versus standard care',
      description: 'Prospective study evaluating deep learning algorithms for glaucoma screening in primary care settings.',
      eligibility: {
        age: '40+ years',
        criteria: ['No known eye disease', 'Able to undergo fundus photography'],
        exclusions: ['Previous glaucoma diagnosis', 'Media opacity preventing imaging']
      },
      contacts: [
        { role: 'Principal Investigator', name: 'Dr. Michael Rodriguez, MD, PhD', phone: '(650) 723-6995', email: 'mrodriguez@stanford.edu' }
      ],
      aiInvolvement: 'High',
      fundingAmount: '$1.8M',
      publications: 5,
      featured: true
    },
    {
      id: 3,
      title: 'Gene Therapy for Leber Congenital Amaurosis with AI Monitoring',
      nctId: 'NCT05234569',
      phase: 'Phase I/II',
      status: 'Recruiting',
      condition: 'Inherited Retinal Disease',
      sponsor: 'University of Pennsylvania',
      location: 'Philadelphia, PA',
      participants: { enrolled: 12, target: 24 },
      startDate: '2024-03-01',
      estimatedCompletion: '2027-02-28',
      primaryEndpoint: 'Safety and tolerability of gene therapy with AI-guided monitoring',
      description: 'First-in-human study of novel gene therapy for LCA10 with AI-powered retinal function monitoring.',
      eligibility: {
        age: '3+ years',
        criteria: ['Confirmed LCA10 diagnosis', 'CEP290 mutation', 'Measurable retinal function'],
        exclusions: ['Previous gene therapy', 'Significant systemic disease']
      },
      contacts: [
        { role: 'Principal Investigator', name: 'Dr. Jean Bennett, MD, PhD', phone: '(215) 898-0915', email: 'jebennet@pennmedicine.upenn.edu' }
      ],
      aiInvolvement: 'Medium',
      fundingAmount: '$5.2M',
      publications: 8,
      featured: false
    },
    {
      id: 4,
      title: 'Machine Learning for AMD Progression Prediction',
      nctId: 'NCT05234570',
      phase: 'Observational',
      status: 'Recruiting',
      condition: 'Age-Related Macular Degeneration',
      sponsor: 'Johns Hopkins University',
      location: 'Baltimore, MD',
      participants: { enrolled: 890, target: 1500 },
      startDate: '2023-06-01',
      estimatedCompletion: '2028-05-31',
      primaryEndpoint: 'Accuracy of ML models in predicting AMD progression to advanced stages',
      description: 'Longitudinal observational study developing machine learning models to predict AMD progression using multimodal imaging.',
      eligibility: {
        age: '50+ years',
        criteria: ['Intermediate AMD', 'Willing to undergo regular imaging'],
        exclusions: ['Advanced AMD at baseline', 'Other retinal diseases']
      },
      contacts: [
        { role: 'Principal Investigator', name: 'Dr. Emily Chew, MD', phone: '(410) 955-5080', email: 'echew@jhmi.edu' }
      ],
      aiInvolvement: 'High',
      fundingAmount: '$3.1M',
      publications: 12,
      featured: true
    },
    {
      id: 5,
      title: 'AI-Assisted Cataract Surgery Outcomes Study',
      nctId: 'NCT05234571',
      phase: 'Phase IV',
      status: 'Completed',
      condition: 'Cataract',
      sponsor: 'American Academy of Ophthalmology',
      location: 'Multi-center (US, EU)',
      participants: { enrolled: 2500, target: 2500 },
      startDate: '2022-01-01',
      estimatedCompletion: '2023-12-31',
      primaryEndpoint: 'Visual outcomes and complications with AI-assisted versus conventional surgery',
      description: 'Large-scale RCT comparing AI-assisted cataract surgery planning and execution versus conventional techniques.',
      eligibility: {
        age: '18+ years',
        criteria: ['Visually significant cataract', 'Suitable for phacoemulsification'],
        exclusions: ['Previous intraocular surgery', 'Significant corneal disease']
      },
      contacts: [
        { role: 'Study Director', name: 'Dr. Lisa Thompson, MD', phone: '(415) 561-8500', email: 'lthompson@aao.org' }
      ],
      aiInvolvement: 'Medium',
      fundingAmount: '$4.7M',
      publications: 15,
      featured: false
    },
    {
      id: 6,
      title: 'Retinal Organoid Drug Screening with AI Analysis',
      nctId: 'NCT05234572',
      phase: 'Preclinical',
      status: 'Active',
      condition: 'Retinal Degeneration',
      sponsor: 'Harvard Medical School',
      location: 'Boston, MA',
      participants: { enrolled: 0, target: 0 },
      startDate: '2024-01-01',
      estimatedCompletion: '2025-12-31',
      primaryEndpoint: 'Identification of neuroprotective compounds using AI-analyzed retinal organoids',
      description: 'Preclinical study using AI to analyze drug effects on human retinal organoids for neuroprotection screening.',
      eligibility: {
        age: 'N/A',
        criteria: ['Laboratory study - no human participants'],
        exclusions: []
      },
      contacts: [
        { role: 'Principal Investigator', name: 'Dr. Robert Malenka, MD, PhD', phone: '(617) 432-1000', email: 'rmalenka@hms.harvard.edu' }
      ],
      aiInvolvement: 'High',
      fundingAmount: '$1.2M',
      publications: 2,
      featured: false
    }
  ];

  const conditions = [
    'Diabetic Retinopathy',
    'Glaucoma',
    'Age-Related Macular Degeneration',
    'Inherited Retinal Disease',
    'Cataract',
    'Retinal Degeneration'
  ];

  const filteredTrials = clinicalTrials.filter(trial => {
    const matchesSearch = trial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trial.nctId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPhase = selectedPhase === 'all' || trial.phase === selectedPhase;
    const matchesStatus = selectedStatus === 'all' || trial.status === selectedStatus;
    const matchesCondition = selectedCondition === 'all' || trial.condition === selectedCondition;
    
    return matchesSearch && matchesPhase && matchesStatus && matchesCondition;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Recruiting': return 'bg-green-100 text-green-800 border-green-200';
      case 'Active': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Suspended': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Terminated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'Preclinical': return 'bg-purple-100 text-purple-800';
      case 'Phase I': return 'bg-blue-100 text-blue-800';
      case 'Phase I/II': return 'bg-indigo-100 text-indigo-800';
      case 'Phase II': return 'bg-green-100 text-green-800';
      case 'Phase III': return 'bg-orange-100 text-orange-800';
      case 'Phase IV': return 'bg-red-100 text-red-800';
      case 'Observational': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAIInvolvementColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-purple-500';
      case 'Medium': return 'bg-blue-500';
      case 'Low': return 'bg-gray-500';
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
          className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent mb-4"
        >
          Clinical Trials Database
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 max-w-3xl mx-auto text-lg"
        >
          Explore cutting-edge clinical trials in ophthalmology with AI integration. Find opportunities for 
          participation, collaboration, and stay updated on the latest research developments.
        </motion.p>
      </div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search trials by title, description, or NCT ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedPhase}
              onChange={(e) => setSelectedPhase(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Phases</option>
              <option value="Preclinical">Preclinical</option>
              <option value="Phase I">Phase I</option>
              <option value="Phase I/II">Phase I/II</option>
              <option value="Phase II">Phase II</option>
              <option value="Phase III">Phase III</option>
              <option value="Phase IV">Phase IV</option>
              <option value="Observational">Observational</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Status</option>
              <option value="Recruiting">Recruiting</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Suspended">Suspended</option>
            </select>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Conditions</option>
              {conditions.map(condition => (
                <option key={condition} value={condition}>{condition}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Statistics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
            <Microscope className="h-6 w-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{clinicalTrials.length}</div>
          <div className="text-sm text-gray-600">Active Trials</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">4,827</div>
          <div className="text-sm text-gray-600">Participants</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
            <Brain className="h-6 w-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">85%</div>
          <div className="text-sm text-gray-600">AI Integration</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center">
            <Award className="h-6 w-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">$18.5M</div>
          <div className="text-sm text-gray-600">Total Funding</div>
        </div>
      </motion.div>

      {/* Trials List */}
      <div className="space-y-6">
        {filteredTrials.map((trial, index) => (
          <motion.div
            key={trial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{trial.title}</h3>
                    {trial.featured && (
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <span className="font-medium">{trial.nctId}</span>
                    <span>•</span>
                    <span>{trial.sponsor}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{trial.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(trial.status)}`}>
                    {trial.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPhaseColor(trial.phase)}`}>
                    {trial.phase}
                  </span>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{trial.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Study Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Condition:</span>
                      <span className="font-medium">{trial.condition}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Participants:</span>
                      <span className="font-medium">{trial.participants.enrolled}/{trial.participants.target}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">AI Involvement:</span>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getAIInvolvementColor(trial.aiInvolvement)}`}></div>
                        <span className="font-medium">{trial.aiInvolvement}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Funding:</span>
                      <span className="font-medium">{trial.fundingAmount}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">Started:</span>
                      <span className="font-medium">{trial.startDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">Completion:</span>
                      <span className="font-medium">{trial.estimatedCompletion}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Eligibility</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Age:</span>
                      <span className="font-medium ml-2">{trial.eligibility.age}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Key Criteria:</span>
                      <ul className="mt-1 space-y-1">
                        {trial.eligibility.criteria.slice(0, 2).map((criteria, idx) => (
                          <li key={idx} className="text-xs text-gray-600">• {criteria}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-900 mb-2">Primary Endpoint</h4>
                <p className="text-blue-800 text-sm">{trial.primaryEndpoint}</p>
              </div>

              {trial.contacts.length > 0 && (
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Study Contacts</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {trial.contacts.map((contact, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-3">
                        <div className="font-medium text-gray-900 text-sm">{contact.role}</div>
                        <div className="text-sm text-gray-700 mb-2">{contact.name}</div>
                        <div className="flex items-center space-x-4 text-xs">
                          <div className="flex items-center space-x-1">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span className="text-gray-600">{contact.phone}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Mail className="h-3 w-3 text-gray-400" />
                            <span className="text-gray-600">{contact.email}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{trial.publications} Publications</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{trial.participants.enrolled} Enrolled</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    <ExternalLink className="h-4 w-4" />
                    <span>View on ClinicalTrials.gov</span>
                  </button>
                  <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    <Mail className="h-4 w-4" />
                    <span>Contact Study</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredTrials.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Microscope className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-medium text-gray-900 mb-3">No trials found</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Try adjusting your search criteria or explore different conditions to find relevant clinical trials.
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedPhase('all');
              setSelectedStatus('all');
              setSelectedCondition('all');
            }}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Clear All Filters
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default ClinicalTrials;