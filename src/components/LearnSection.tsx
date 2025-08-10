import React, { useState } from 'react';
import { Book, Search, Clock, Users, Star, ChevronRight, Play, Download, BookOpen, Award, Target, Brain, Eye, Microscope, Video, FileText, CheckCircle, Lock, Lightbulb, TestTube, Dna, Heart, Pill, Stethoscope, Calendar, TrendingUp, BarChart3, Globe, Filter, Bookmark, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LearnSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [activeLesson, setActiveLesson] = useState<number>(0);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set([0, 1]));
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', count: 68, icon: BookOpen, color: 'blue' },
    { id: 'retina', name: 'Retinal Diseases', count: 18, icon: Eye, color: 'green' },
    { id: 'glaucoma', name: 'Glaucoma', count: 12, icon: Target, color: 'purple' },
    { id: 'cataract', name: 'Cataract', count: 8, icon: Microscope, color: 'orange' },
    { id: 'cornea', name: 'Corneal Disorders', count: 10, icon: Eye, color: 'red' },
    { id: 'pediatric', name: 'Pediatric', count: 14, icon: Users, color: 'pink' },
    { id: 'ai-ml', name: 'AI & Machine Learning', count: 22, icon: Brain, color: 'indigo' },
    { id: 'surgery', name: 'Surgical Techniques', count: 16, icon: Stethoscope, color: 'teal' },
  ];

  const courses = [
    {
      id: 1,
      title: 'Advanced Diabetic Retinopathy: AI-Enhanced Diagnosis & Treatment',
      description: 'Comprehensive course on AI-powered detection, staging, and evidence-based treatment of diabetic retinopathy with real clinical cases.',
      category: 'retina',
      duration: '6h 45m',
      level: 'Advanced',
      rating: 4.9,
      students: 3240,
      price: 'Free',
      instructor: 'Dr. Sarah Chen, MD, PhD',
      institution: 'Harvard Medical School',
      image: 'https://images.pexels.com/photos/8845055/pexels-photo-8845055.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'Introduction to Diabetic Retinopathy Pathophysiology', type: 'video', duration: '18:30', completed: true },
        { id: 1, title: 'AI-Powered Staging and Classification', type: 'interactive', duration: '25:45', completed: true },
        { id: 2, title: 'Advanced Imaging Techniques and OCT Analysis', type: 'hands-on', duration: '35:20', completed: false },
        { id: 3, title: 'Anti-VEGF Therapy: Latest Protocols', type: 'video', duration: '28:15', completed: false },
        { id: 4, title: 'Laser Treatment Strategies', type: 'case-study', duration: '32:40', completed: false },
        { id: 5, title: 'Surgical Interventions: Vitrectomy', type: 'video', duration: '29:30', completed: false },
        { id: 6, title: 'AI Model Training Workshop', type: 'hands-on', duration: '45:30', completed: false },
        { id: 7, title: 'Clinical Case Analysis & Decision Making', type: 'case-study', duration: '38:15', completed: false },
        { id: 8, title: 'Patient Management & Follow-up Protocols', type: 'interactive', duration: '22:20', completed: false },
        { id: 9, title: 'Final Assessment & Certification', type: 'quiz', duration: '45:00', completed: false },
      ],
      skills: ['AI Diagnosis', 'Retinal Analysis', 'Clinical Decision Making', 'Image Interpretation', 'Treatment Planning'],
      certificate: true,
      prerequisites: ['Basic Ophthalmology', 'Fundus Photography', 'Clinical Experience'],
      learningOutcomes: [
        'Master AI-assisted diabetic retinopathy diagnosis',
        'Understand latest treatment protocols',
        'Develop clinical decision-making skills',
        'Learn advanced imaging interpretation'
      ],
      cme: 12,
      accreditation: 'AMA Category 1',
      featured: true
    },
    {
      id: 2,
      title: 'Glaucoma Detection & Management with AI',
      description: 'Advanced course on AI-powered glaucoma detection, progression monitoring, and personalized treatment strategies.',
      category: 'glaucoma',
      duration: '7h 20m',
      level: 'Expert',
      rating: 4.8,
      students: 2890,
      price: '$199',
      instructor: 'Prof. Michael Rodriguez, MD, PhD',
      institution: 'Johns Hopkins University',
      image: 'https://images.pexels.com/photos/7447003/pexels-photo-7447003.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'Glaucoma Pathophysiology & Risk Factors', type: 'video', duration: '22:20', completed: false },
        { id: 1, title: 'AI-Enhanced OCT Analysis', type: 'interactive', duration: '35:15', completed: false },
        { id: 2, title: 'Visual Field Testing & AI Interpretation', type: 'hands-on', duration: '42:45', completed: false },
        { id: 3, title: 'Machine Learning Models for Progression', type: 'video', duration: '38:30', completed: false },
        { id: 4, title: 'Personalized Treatment Algorithms', type: 'case-study', duration: '29:20', completed: false },
        { id: 5, title: 'Surgical Decision Making', type: 'interactive', duration: '31:10', completed: false },
        { id: 6, title: 'Research Applications & Future Trends', type: 'video', duration: '25:40', completed: false },
        { id: 7, title: 'Comprehensive Case Studies', type: 'case-study', duration: '48:15', completed: false },
        { id: 8, title: 'AI Model Development Workshop', type: 'hands-on', duration: '52:30', completed: false },
        { id: 9, title: 'Final Certification Exam', type: 'quiz', duration: '60:00', completed: false },
      ],
      skills: ['OCT Analysis', 'Visual Field Testing', 'AI Model Development', 'Research Methods', 'Surgical Planning'],
      certificate: true,
      prerequisites: ['Advanced Ophthalmology', 'Statistics', 'Research Experience'],
      learningOutcomes: [
        'Master AI-powered glaucoma detection',
        'Understand progression modeling',
        'Develop research skills',
        'Learn surgical decision-making'
      ],
      cme: 15,
      accreditation: 'AMA Category 1',
      featured: true
    },
    {
      id: 3,
      title: 'AI in Ophthalmology: Complete Masterclass',
      description: 'Comprehensive masterclass covering all aspects of AI implementation in modern ophthalmology practice.',
      category: 'ai-ml',
      duration: '12h 30m',
      level: 'Expert',
      rating: 4.9,
      students: 4200,
      price: '$299',
      instructor: 'Dr. Emily Watson, MD, PhD',
      institution: 'Stanford University',
      image: 'https://images.pexels.com/photos/8845055/pexels-photo-8845055.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'AI Fundamentals in Healthcare', type: 'video', duration: '35:30', completed: false },
        { id: 1, title: 'Deep Learning for Medical Imaging', type: 'interactive', duration: '48:20', completed: false },
        { id: 2, title: 'Convolutional Neural Networks', type: 'hands-on', duration: '65:15', completed: false },
        { id: 3, title: 'Model Training and Validation', type: 'hands-on', duration: '52:45', completed: false },
        { id: 4, title: 'Clinical Implementation Strategies', type: 'case-study', duration: '41:20', completed: false },
        { id: 5, title: 'Ethics and Regulations in AI', type: 'video', duration: '33:15', completed: false },
        { id: 6, title: 'Future Trends and Innovations', type: 'video', duration: '28:30', completed: false },
        { id: 7, title: 'Capstone Project Development', type: 'project', duration: '180:00', completed: false },
      ],
      skills: ['Machine Learning', 'Deep Learning', 'Medical AI', 'Clinical Integration', 'Research', 'Ethics'],
      certificate: true,
      prerequisites: ['Programming Knowledge', 'Advanced Ophthalmology', 'Statistics'],
      learningOutcomes: [
        'Master AI implementation in ophthalmology',
        'Develop deep learning models',
        'Understand ethical considerations',
        'Create AI-powered solutions'
      ],
      cme: 20,
      accreditation: 'AMA Category 1',
      featured: true
    },
    {
      id: 4,
      title: 'Pediatric Eye Diseases: AI-Assisted Diagnosis',
      description: 'Specialized training in pediatric ophthalmology with AI-enhanced diagnostic tools and treatment protocols.',
      category: 'pediatric',
      duration: '5h 40m',
      level: 'Intermediate',
      rating: 4.7,
      students: 1856,
      price: 'Free',
      instructor: 'Dr. James Park, MD',
      institution: 'Children\'s Hospital Boston',
      image: 'https://images.pexels.com/photos/7447003/pexels-photo-7447003.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'Pediatric Eye Development', type: 'video', duration: '25:15', completed: false },
        { id: 1, title: 'Common Pediatric Conditions', type: 'interactive', duration: '32:30', completed: false },
        { id: 2, title: 'AI Screening Tools for Children', type: 'hands-on', duration: '38:45', completed: false },
        { id: 3, title: 'Amblyopia Detection & Treatment', type: 'case-study', duration: '29:20', completed: false },
        { id: 4, title: 'Strabismus Management', type: 'video', duration: '22:40', completed: false },
        { id: 5, title: 'Parent Communication Strategies', type: 'interactive', duration: '18:30', completed: false },
        { id: 6, title: 'Comprehensive Case Studies', type: 'case-study', duration: '35:15', completed: false },
        { id: 7, title: 'Final Assessment', type: 'quiz', duration: '30:00', completed: false },
      ],
      skills: ['Pediatric Examination', 'AI Screening', 'Parent Communication', 'Early Detection', 'Treatment Planning'],
      certificate: true,
      prerequisites: ['Basic Ophthalmology', 'Pediatric Experience'],
      learningOutcomes: [
        'Master pediatric eye examination',
        'Understand AI screening tools',
        'Develop communication skills',
        'Learn treatment protocols'
      ],
      cme: 8,
      accreditation: 'AMA Category 1',
      featured: false
    },
    {
      id: 5,
      title: 'Retinal Surgery: Advanced Techniques',
      description: 'Advanced surgical techniques for retinal diseases with AI-guided planning and outcome prediction.',
      category: 'surgery',
      duration: '8h 15m',
      level: 'Expert',
      rating: 4.8,
      students: 1234,
      price: '$399',
      instructor: 'Dr. Lisa Thompson, MD',
      institution: 'Mayo Clinic',
      image: 'https://images.pexels.com/photos/8845055/pexels-photo-8845055.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'Surgical Anatomy & Planning', type: 'video', duration: '28:30', completed: false },
        { id: 1, title: 'AI-Guided Surgical Planning', type: 'interactive', duration: '35:20', completed: false },
        { id: 2, title: 'Vitrectomy Techniques', type: 'hands-on', duration: '45:15', completed: false },
        { id: 3, title: 'Retinal Detachment Repair', type: 'case-study', duration: '38:45', completed: false },
        { id: 4, title: 'Macular Surgery', type: 'video', duration: '32:20', completed: false },
        { id: 5, title: 'Complications & Management', type: 'interactive', duration: '25:40', completed: false },
        { id: 6, title: 'Outcome Prediction Models', type: 'hands-on', duration: '42:30', completed: false },
        { id: 7, title: 'Live Surgery Demonstrations', type: 'video', duration: '65:15', completed: false },
        { id: 8, title: 'Post-operative Care', type: 'case-study', duration: '22:30', completed: false },
        { id: 9, title: 'Surgical Skills Assessment', type: 'quiz', duration: '45:00', completed: false },
      ],
      skills: ['Surgical Techniques', 'AI Planning', 'Complication Management', 'Outcome Prediction'],
      certificate: true,
      prerequisites: ['Surgical Experience', 'Advanced Ophthalmology'],
      learningOutcomes: [
        'Master advanced surgical techniques',
        'Understand AI-guided planning',
        'Learn complication management',
        'Develop surgical skills'
      ],
      cme: 18,
      accreditation: 'AMA Category 1',
      featured: false
    },
    {
      id: 6,
      title: 'Corneal Diseases & AI Diagnostics',
      description: 'Comprehensive course on corneal pathology with AI-enhanced diagnostic capabilities.',
      category: 'cornea',
      duration: '4h 50m',
      level: 'Intermediate',
      rating: 4.6,
      students: 1567,
      price: '$149',
      instructor: 'Dr. Robert Kim, MD',
      institution: 'UCLA Medical Center',
      image: 'https://images.pexels.com/photos/7447003/pexels-photo-7447003.jpeg?auto=compress&cs=tinysrgb&w=400',
      lessons: [
        { id: 0, title: 'Corneal Anatomy & Physiology', type: 'video', duration: '20:15', completed: false },
        { id: 1, title: 'AI-Enhanced Topography', type: 'interactive', duration: '28:30', completed: false },
        { id: 2, title: 'Infectious Keratitis Detection', type: 'case-study', duration: '32:20', completed: false },
        { id: 3, title: 'Dystrophies & Degenerations', type: 'video', duration: '25:45', completed: false },
        { id: 4, title: 'Treatment Protocols', type: 'interactive', duration: '22:30', completed: false },
        { id: 5, title: 'Surgical Considerations', type: 'case-study', duration: '28:15', completed: false },
        { id: 6, title: 'Final Assessment', type: 'quiz', duration: '35:00', completed: false },
      ],
      skills: ['Corneal Examination', 'AI Diagnostics', 'Treatment Planning', 'Surgical Decision Making'],
      certificate: true,
      prerequisites: ['Basic Ophthalmology'],
      learningOutcomes: [
        'Master corneal examination',
        'Understand AI diagnostics',
        'Learn treatment protocols',
        'Develop surgical skills'
      ],
      cme: 6,
      accreditation: 'AMA Category 1',
      featured: false
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || course.level === selectedDifficulty;
    const matchesPrice = selectedPrice === 'all' || 
                        (selectedPrice === 'free' && course.price === 'Free') ||
                        (selectedPrice === 'paid' && course.price !== 'Free');
    return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Expert': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'interactive': return Brain;
      case 'hands-on': return Target;
      case 'case-study': return FileText;
      case 'quiz': return Award;
      case 'project': return BookOpen;
      default: return Play;
    }
  };

  const markLessonComplete = (lessonId: number) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]));
    if (lessonId === activeLesson && lessonId < (selectedCourse ? courses.find(c => c.id === selectedCourse)?.lessons.length || 0 : 0) - 1) {
      setActiveLesson(lessonId + 1);
    }
  };

  if (selectedCourse) {
    const course = courses.find(c => c.id === selectedCourse);
    if (!course) return null;

    const currentLesson = course.lessons[activeLesson];
    const progress = (completedLessons.size / course.lessons.length) * 100;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        {/* Enhanced Course Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <ChevronRight className="h-4 w-4 rotate-180" />
                  <span>Back to Courses</span>
                </button>
                <div className="h-6 w-px bg-gray-300"></div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                  <p className="text-sm text-gray-600">{course.instructor} • {course.institution}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-sm text-gray-600">Progress</div>
                  <div className="text-lg font-bold text-gray-900">{Math.round(progress)}%</div>
                </div>
                <div className="w-40 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-700">{course.cme} CME Credits</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Enhanced Course Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Video/Content Area */}
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center relative">
                  <div className="text-center text-white">
                    <Play className="h-20 w-20 mx-auto mb-6 opacity-80" />
                    <h3 className="text-2xl font-semibold mb-3">{currentLesson.title}</h3>
                    <p className="text-gray-300 mb-2">Duration: {currentLesson.duration}</p>
                    <div className="flex items-center justify-center space-x-2 mb-6">
                      {React.createElement(getLessonIcon(currentLesson.type), { 
                        className: "h-5 w-5 text-blue-400" 
                      })}
                      <span className="text-blue-400 capitalize">{currentLesson.type}</span>
                    </div>
                    <button 
                      onClick={() => markLessonComplete(activeLesson)}
                      className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                        completedLessons.has(activeLesson) 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {completedLessons.has(activeLesson) ? 'Completed ✓' : 'Mark Complete'}
                    </button>
                  </div>
                  {course.featured && (
                    <div className="absolute top-4 right-4 bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                      Featured Course
                    </div>
                  )}
                </div>

                {/* Enhanced Lesson Info */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold text-gray-900">{currentLesson.title}</h2>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {React.createElement(getLessonIcon(currentLesson.type), { 
                          className: "h-5 w-5 text-blue-600" 
                        })}
                        <span className="text-sm text-gray-600 capitalize font-medium">{currentLesson.type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-600">{currentLesson.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="prose max-w-none mb-8">
                    <p className="text-gray-700 leading-relaxed text-lg">
                      This lesson provides comprehensive coverage of essential concepts with interactive elements, 
                      real-world applications, and hands-on exercises designed to enhance your understanding and 
                      practical skills in modern ophthalmology practice.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <h4 className="font-semibold text-blue-900 mb-3 flex items-center space-x-2">
                        <Target className="h-5 w-5" />
                        <span>Learning Objectives</span>
                      </h4>
                      <ul className="text-sm text-blue-800 space-y-2">
                        <li>• Master key concepts and terminology</li>
                        <li>• Apply knowledge to clinical scenarios</li>
                        <li>• Develop practical diagnostic skills</li>
                        <li>• Understand latest research findings</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                      <h4 className="font-semibold text-green-900 mb-3 flex items-center space-x-2">
                        <Download className="h-5 w-5" />
                        <span>Resources</span>
                      </h4>
                      <div className="space-y-3">
                        <button className="flex items-center space-x-2 text-sm text-green-800 hover:text-green-900 w-full text-left">
                          <FileText className="h-4 w-4" />
                          <span>Lecture Slides (PDF)</span>
                        </button>
                        <button className="flex items-center space-x-2 text-sm text-green-800 hover:text-green-900 w-full text-left">
                          <BookOpen className="h-4 w-4" />
                          <span>Reading Materials</span>
                        </button>
                        <button className="flex items-center space-x-2 text-sm text-green-800 hover:text-green-900 w-full text-left">
                          <TestTube className="h-4 w-4" />
                          <span>Practice Exercises</span>
                        </button>
                      </div>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                      <h4 className="font-semibold text-purple-900 mb-3 flex items-center space-x-2">
                        <Brain className="h-5 w-5" />
                        <span>AI Integration</span>
                      </h4>
                      <ul className="text-sm text-purple-800 space-y-2">
                        <li>• Interactive AI demonstrations</li>
                        <li>• Hands-on model training</li>
                        <li>• Real-time analysis tools</li>
                        <li>• Performance evaluation</li>
                      </ul>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <button 
                      onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                      disabled={activeLesson === 0}
                      className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="h-4 w-4 rotate-180" />
                      <span>Previous Lesson</span>
                    </button>
                    <div className="text-sm text-gray-600">
                      Lesson {activeLesson + 1} of {course.lessons.length}
                    </div>
                    <button 
                      onClick={() => setActiveLesson(Math.min(course.lessons.length - 1, activeLesson + 1))}
                      disabled={activeLesson === course.lessons.length - 1}
                      className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <span>Next Lesson</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Course Sidebar */}
            <div className="space-y-6">
              {/* Course Info */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="text-center mb-6">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-bold text-gray-900 text-lg">{course.instructor}</h3>
                  <p className="text-sm text-gray-600">{course.institution}</p>
                  <div className="flex items-center justify-center space-x-1 mt-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-gray-900">{course.rating}</span>
                    <span className="text-sm text-gray-500">({course.students.toLocaleString()} students)</span>
                  </div>
                </div>
                
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Level:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(course.level)}`}>
                      {course.level}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">CME Credits:</span>
                    <span className="font-medium">{course.cme} Credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Accreditation:</span>
                    <span className="font-medium">{course.accreditation}</span>
                  </div>
                </div>

                {course.certificate && (
                  <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-800">Certificate of Completion</span>
                    </div>
                    <p className="text-xs text-yellow-700 mt-1">
                      Earn a verified certificate upon successful completion
                    </p>
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Skills You'll Gain</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced Lessons List */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Course Content</h3>
                  <p className="text-sm text-gray-600">{course.lessons.length} lessons • {course.duration}</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {course.lessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(index)}
                      className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        activeLesson === index ? 'bg-blue-50 border-blue-200' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            completedLessons.has(lesson.id) 
                              ? 'bg-green-500 text-white' 
                              : activeLesson === index
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {completedLessons.has(lesson.id) ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <span className="text-xs font-medium">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 text-sm">{lesson.title}</p>
                            <div className="flex items-center space-x-3 text-xs text-gray-500 mt-1">
                              <div className="flex items-center space-x-1">
                                {React.createElement(getLessonIcon(lesson.type), { 
                                  className: "h-3 w-3" 
                                })}
                                <span className="capitalize">{lesson.type}</span>
                              </div>
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </div>
                        {!completedLessons.has(lesson.id) && index > Math.max(...Array.from(completedLessons)) + 1 && (
                          <Lock className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span>Learning Outcomes</span>
                </h3>
                <ul className="space-y-2">
                  {course.learningOutcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-700">
                      <span className="mr-2 mt-1 w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6"
        >
          Advanced Ophthalmology Learning Platform
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 max-w-4xl mx-auto text-xl leading-relaxed"
        >
          Master cutting-edge AI-powered diagnostics, advanced imaging techniques, and evidence-based treatment protocols 
          through our comprehensive educational ecosystem designed for modern ophthalmology practice. Earn CME credits 
          while advancing your expertise with world-class instructors.
        </motion.p>
      </div>

      {/* Enhanced Search and Filter */}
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
              placeholder="Search courses, instructors, skills, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="all">All Prices</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                selectedCategory === category.id
                  ? `bg-${category.color}-600 text-white shadow-lg transform scale-105`
                  : `bg-${category.color}-100 text-${category.color}-700 hover:bg-${category.color}-200 hover:scale-105`
              }`}
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
              <span className="bg-white bg-opacity-20 px-2 py-0.5 rounded-full text-xs">
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Enhanced Featured Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-5 gap-6"
      >
        {[
          { label: 'Expert Instructors', value: '75+', icon: Users, color: 'blue', desc: 'World-class faculty' },
          { label: 'Hours of Content', value: '350+', icon: Clock, color: 'green', desc: 'Comprehensive curriculum' },
          { label: 'AI Models Covered', value: '40+', icon: Brain, color: 'purple', desc: 'Latest technology' },
          { label: 'Clinical Cases', value: '1,200+', icon: FileText, color: 'orange', desc: 'Real-world scenarios' },
          { label: 'CME Credits', value: '200+', icon: Award, color: 'red', desc: 'Accredited learning' },
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-lg transition-all duration-300 group">
            <div className={`w-14 h-14 mx-auto mb-4 rounded-full bg-${stat.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <stat.icon className={`h-7 w-7 text-${stat.color}-600`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-gray-700 mb-1">{stat.label}</div>
            <div className="text-xs text-gray-500">{stat.desc}</div>
          </div>
        ))}
      </motion.div>

      {/* Enhanced Course Grid */}
      <AnimatePresence>
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedCourse(course.id)}
            >
              <div className="aspect-video bg-gray-100 overflow-hidden relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Play className="h-16 w-16 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                  {course.featured && (
                    <span className="bg-yellow-500 text-yellow-900 px-2 py-1 rounded-full text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
                    {course.duration}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    course.price === 'Free' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
                  }`}>
                    {course.price}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-900">{course.rating}</span>
                    <span className="text-sm text-gray-500">({course.students.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-4 w-4 text-blue-500" />
                    <span className="text-xs text-gray-600">{course.cme} CME</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {course.description}
                </p>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Instructor</p>
                  <p className="text-sm font-medium text-gray-900">{course.instructor}</p>
                  <p className="text-xs text-gray-600">{course.institution}</p>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Skills you'll gain</p>
                  <div className="flex flex-wrap gap-1">
                    {course.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span key={skillIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-xs text-gray-500">+{course.skills.length - 3} more</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    {course.certificate && (
                      <div className="flex items-center space-x-1">
                        <Award className="h-4 w-4" />
                        <span>Certificate</span>
                      </div>
                    )}
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm">
                    <span>Start Learning</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredCourses.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Book className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-medium text-gray-900 mb-3">No courses found</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Try adjusting your search criteria or explore different categories to find the perfect course for your learning goals.
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
              setSelectedPrice('all');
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

export default LearnSection;