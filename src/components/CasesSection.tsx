import React, { useState } from 'react';
import { FileText, User, Calendar, Clock, Eye, AlertTriangle, CheckCircle } from 'lucide-react';

const CasesSection: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const cases = [
    {
      id: 1,
      title: 'Proliferative Diabetic Retinopathy',
      patient: 'Patient A, 58M',
      date: '2024-01-15',
      difficulty: 'Advanced',
      diagnosis: 'Severe NPDR with neovascularization',
      symptoms: ['Blurred vision', 'Floaters', 'Night blindness'],
      findings: [
        'Microaneurysms and dot hemorrhages',
        'Cotton wool spots',
        'Neovascularization at disc',
        'Vitreous hemorrhage'
      ],
      treatment: 'Pan-retinal photocoagulation + Anti-VEGF injections',
      outcome: 'Stable with improved vision',
      images: [
        'https://images.pexels.com/photos/8845055/pexels-photo-8845055.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/7447003/pexels-photo-7447003.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      learningPoints: [
        'Early detection prevents vision loss',
        'Combination therapy shows better outcomes',
        'Regular monitoring is essential'
      ]
    },
    {
      id: 2,
      title: 'Primary Open-Angle Glaucoma',
      patient: 'Patient B, 45F',
      date: '2024-01-20',
      difficulty: 'Intermediate',
      diagnosis: 'Moderate POAG with visual field defects',
      symptoms: ['Gradual vision loss', 'Peripheral vision changes'],
      findings: [
        'Cup-to-disc ratio 0.7',
        'Nerve fiber layer thinning',
        'Elevated IOP (28 mmHg)',
        'Arcuate scotoma'
      ],
      treatment: 'Topical prostaglandin analogs + Trabeculectomy',
      outcome: 'IOP controlled, VF stable',
      images: [
        'https://images.pexels.com/photos/8845055/pexels-photo-8845055.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      learningPoints: [
        'IOP reduction is key to treatment',
        'Visual field testing crucial for monitoring',
        'Surgical intervention when medical therapy fails'
      ]
    },
    {
      id: 3,
      title: 'Age-Related Macular Degeneration',
      patient: 'Patient C, 72M',
      date: '2024-01-25',
      difficulty: 'Advanced',
      diagnosis: 'Wet AMD with choroidal neovascularization',
      symptoms: ['Central vision loss', 'Distorted vision', 'Difficulty reading'],
      findings: [
        'Drusen accumulation',
        'Subretinal fluid',
        'Choroidal neovascularization',
        'Retinal pigment epithelium changes'
      ],
      treatment: 'Intravitreal Anti-VEGF injections',
      outcome: 'Visual acuity improved, fluid resolved',
      images: [
        'https://images.pexels.com/photos/7447003/pexels-photo-7447003.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      learningPoints: [
        'Early treatment prevents severe vision loss',
        'OCT imaging essential for monitoring',
        'Regular injections maintain vision'
      ]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Clinical Cases</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore real clinical cases to enhance your diagnostic skills and learn from expert analysis. 
          Each case includes detailed patient history, imaging, and treatment outcomes.
        </p>
      </div>

      {selectedCase === null ? (
        /* Cases List */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((case_) => (
            <div
              key={case_.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedCase(case_.id)}
            >
              <div className="aspect-video bg-gray-100 overflow-hidden">
                <img
                  src={case_.images[0]}
                  alt={case_.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(case_.difficulty)}`}>
                    {case_.difficulty}
                  </span>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(case_.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                  {case_.title}
                </h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                  <User className="h-4 w-4" />
                  <span>{case_.patient}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {case_.diagnosis}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>15 min read</span>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View Case →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Case Detail */
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setSelectedCase(null)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Back to Cases
              </button>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(cases.find(c => c.id === selectedCase)?.difficulty || '')}`}>
                {cases.find(c => c.id === selectedCase)?.difficulty}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {cases.find(c => c.id === selectedCase)?.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <User className="h-4 w-4" />
                <span>{cases.find(c => c.id === selectedCase)?.patient}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{cases.find(c => c.id === selectedCase)?.date}</span>
              </div>
            </div>
          </div>

          <div className="p-6">
            {(() => {
              const currentCase = cases.find(c => c.id === selectedCase);
              if (!currentCase) return null;

              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    {/* Clinical Images */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Clinical Images</h3>
                      <div className="grid grid-cols-1 gap-4">
                        {currentCase.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Case image ${index + 1}`}
                            className="w-full rounded-lg shadow-sm"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Symptoms */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Presenting Symptoms</h3>
                      <ul className="space-y-2">
                        {currentCase.symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Diagnosis */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-blue-900 mb-2">Diagnosis</h3>
                      <p className="text-blue-800">{currentCase.diagnosis}</p>
                    </div>

                    {/* Clinical Findings */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Clinical Findings</h3>
                      <ul className="space-y-2">
                        {currentCase.findings.map((finding, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Eye className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Treatment */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-green-900 mb-2">Treatment</h3>
                      <p className="text-green-800">{currentCase.treatment}</p>
                    </div>

                    {/* Outcome */}
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5" />
                        <div>
                          <h3 className="text-lg font-semibold text-emerald-900 mb-1">Outcome</h3>
                          <p className="text-emerald-800">{currentCase.outcome}</p>
                        </div>
                      </div>
                    </div>

                    {/* Learning Points */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Learning Points</h3>
                      <ul className="space-y-2">
                        {currentCase.learningPoints.map((point, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <FileText className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default CasesSection;