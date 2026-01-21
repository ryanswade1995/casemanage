import React, { useState, useEffect } from 'react';
import { Calendar, FileText, Users, DollarSign, Clock, Search, Plus, MoreVertical, Filter, Bell, Settings, Home, Briefcase, CheckSquare, Mail, Phone, MapPin, Download, Upload, Edit2, Trash2, Eye, X, Check, ChevronRight, AlertCircle, TrendingUp, MessageSquare } from 'lucide-react';

export default function CaseManagementSystem() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedCase, setSelectedCase] = useState(null);
  const [selectedPotentialCase, setSelectedPotentialCase] = useState(null);
  const [showModal, setShowModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [caseViewTab, setCaseViewTab] = useState('active'); // 'active' or 'potential'
  const [showNewContactForm, setShowNewContactForm] = useState(false);
  const [showEditContactForm, setShowEditContactForm] = useState(false);
  const [showEditCaseForm, setShowEditCaseForm] = useState(false);
  const [showNewPNCForm, setShowNewPNCForm] = useState(false);
  const [showEditPNCForm, setShowEditPNCForm] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [newContactData, setNewContactData] = useState({
    firstName: '',
    lastName: '',
    suffix: '',
    phoneNumber: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    dateOfBirth: '',
    ssn: '',
    barNumber: '',
    dateOfDeath: '',
    company: ''
  });
  const [cases, setCases] = useState([
    { 
      id: 1, 
      title: 'Smith v. Johnson Corp', 
      client: 'John Smith',
      coClient: null,
      contacts: ['John Smith'],
      relatedContacts: [],
      opposingParty: null,
      opposingCounsel: null,
      type: 'Personal Injury', 
      status: 'Active', 
      priority: 'High', 
      dateOpened: '2024-11-15', 
      nextAction: 'Deposition scheduled', 
      dueDate: '2024-12-28', 
      value: 125000, 
      hours: 47.5,
      isPotential: false
    },
    { 
      id: 2, 
      title: 'Estate of Williams', 
      client: 'Sarah Williams',
      coClient: null,
      contacts: ['Sarah Williams'],
      relatedContacts: [],
      opposingParty: null,
      opposingCounsel: null,
      type: 'Estate Planning', 
      status: 'Active', 
      priority: 'Medium', 
      dateOpened: '2024-12-01', 
      nextAction: 'Document review', 
      dueDate: '2025-01-10', 
      value: 15000, 
      hours: 12.0,
      isPotential: false
    },
    { 
      id: 3, 
      title: 'Davis Contract Dispute', 
      client: 'Davis LLC',
      coClient: null,
      contacts: ['Davis LLC'],
      relatedContacts: [],
      opposingParty: 'Ana Martinez',
      opposingCounsel: null,
      type: 'Business Law', 
      status: 'Pending', 
      priority: 'High', 
      dateOpened: '2024-10-20', 
      nextAction: 'Client response needed', 
      dueDate: '2024-12-30', 
      value: 85000, 
      hours: 31.5,
      isPotential: false
    },
    { 
      id: 4, 
      title: 'Martinez Family Law', 
      client: 'Ana Martinez',
      coClient: null,
      contacts: ['Ana Martinez'],
      relatedContacts: [],
      opposingParty: null,
      opposingCounsel: null,
      type: 'Family Law', 
      status: 'Active', 
      priority: 'Low', 
      dateOpened: '2024-11-28', 
      nextAction: 'Mediation prep', 
      dueDate: '2025-01-15', 
      value: 22000, 
      hours: 18.0,
      isPotential: false
    },
    { 
      id: 5, 
      title: 'Thompson Real Estate', 
      client: 'Thompson Holdings',
      coClient: 'Davis LLC',
      contacts: ['Thompson Holdings', 'Davis LLC'],
      relatedContacts: ['John Smith'],
      opposingParty: 'Sarah Williams',
      opposingCounsel: 'Ana Martinez',
      type: 'Real Estate', 
      status: 'Closed', 
      priority: 'Medium', 
      dateOpened: '2024-09-10', 
      nextAction: 'Completed', 
      dueDate: '2024-12-15', 
      value: 45000, 
      hours: 23.5,
      isPotential: false
    }
  ]);
  
  const [potentialCases, setPotentialCases] = useState([
    {
      id: 101,
      title: 'Potential PI Case - Rodriguez',
      contact: 'John Smith',
      type: 'Personal Injury',
      intakeDate: '2024-12-20',
      status: 'Initial Consultation',
      priority: 'High',
      estimatedValue: 150000,
      nextStep: 'Schedule consultation',
      consultationDate: '2024-12-26',
      referralSource: 'Website',
      notes: 'Rear-end collision, clear liability. Medical treatment ongoing.',
      opposingParty: null,
      opposingCounsel: null,
      isPotential: true
    },
    {
      id: 102,
      title: 'Business Dispute - Tech Startup',
      contact: 'Davis LLC',
      type: 'Business Law',
      intakeDate: '2024-12-18',
      status: 'Under Review',
      priority: 'Medium',
      estimatedValue: 75000,
      nextStep: 'Conflict check',
      consultationDate: '2024-12-28',
      referralSource: 'Referral',
      notes: 'Partnership dispute. Needs document review before consultation.',
      opposingParty: 'Ana Martinez',
      opposingCounsel: null,
      isPotential: true
    },
    {
      id: 103,
      title: 'Estate Planning - Johnson Family',
      contact: 'Sarah Williams',
      type: 'Estate Planning',
      intakeDate: '2024-12-22',
      status: 'Consultation Scheduled',
      priority: 'Low',
      estimatedValue: 8000,
      nextStep: 'Initial consultation',
      consultationDate: '2025-01-03',
      referralSource: 'Previous Client',
      notes: 'Straightforward estate planning. Multiple beneficiaries.',
      opposingParty: null,
      opposingCounsel: null,
      isPotential: true
    }
  ]);
  
  const [clients, setClients] = useState([
    { 
      id: 1, 
      name: 'John Smith', 
      email: 'john.smith@email.com', 
      phone: '(555) 123-4567', 
      address: '123 Main Street, Apt 4B, Springfield, IL 62701',
      cases: 1, 
      status: 'Active', 
      lastContact: '2024-12-20',
      dateAdded: '2024-11-10',
      company: 'Self-employed',
      totalBilled: 18750,
      totalPaid: 12500,
      outstandingBalance: 6250,
      preferredContact: 'Email',
      notes: 'Prefers morning appointments. Responded well to settlement discussions.'
    },
    { 
      id: 2, 
      name: 'Sarah Williams', 
      email: 'sarah.w@email.com', 
      phone: '(555) 234-5678', 
      address: '456 Oak Avenue, Springfield, IL 62702',
      cases: 1, 
      status: 'Active', 
      lastContact: '2024-12-18',
      dateAdded: '2024-11-28',
      company: 'Williams Consulting',
      totalBilled: 7500,
      totalPaid: 5000,
      outstandingBalance: 2500,
      preferredContact: 'Phone',
      notes: 'Referred by previous client. Very detail-oriented.'
    },
    { 
      id: 3, 
      name: 'Davis LLC', 
      email: 'contact@davisllc.com', 
      phone: '(555) 345-6789', 
      address: '789 Business Park Drive, Suite 200, Springfield, IL 62703',
      cases: 2, 
      status: 'Active', 
      lastContact: '2024-12-22',
      dateAdded: '2024-10-15',
      company: 'Davis LLC',
      totalBilled: 42000,
      totalPaid: 42000,
      outstandingBalance: 0,
      preferredContact: 'Email',
      notes: 'Corporate client. Primary contact: Michael Davis, CFO. Net 30 payment terms.'
    },
    { 
      id: 4, 
      name: 'Ana Martinez', 
      email: 'ana.martinez@email.com', 
      phone: '(555) 456-7890', 
      address: '321 Elm Street, Springfield, IL 62704',
      cases: 1, 
      status: 'Active', 
      lastContact: '2024-12-19',
      dateAdded: '2024-11-20',
      company: 'Martinez & Associates',
      totalBilled: 11000,
      totalPaid: 11000,
      outstandingBalance: 0,
      preferredContact: 'Text',
      notes: 'Bilingual (English/Spanish). Prefers text message updates.'
    }
  ]);
  
  const [selectedClient, setSelectedClient] = useState(null);
  
  const [communications, setCommunications] = useState([
    { id: 1, clientId: 1, type: 'email', subject: 'Case update - Deposition scheduled', date: '2024-12-20', time: '10:30 AM', content: 'Deposition has been scheduled for December 28th at 10:00 AM.' },
    { id: 2, clientId: 1, type: 'call', subject: 'Phone consultation', date: '2024-12-15', time: '2:00 PM', content: 'Discussed settlement options and next steps. Duration: 45 minutes.' },
    { id: 3, clientId: 1, type: 'meeting', subject: 'In-person consultation', date: '2024-11-18', time: '9:00 AM', content: 'Initial consultation regarding personal injury case. Reviewed medical records.' },
    { id: 4, clientId: 2, type: 'email', subject: 'Estate planning documents', date: '2024-12-18', time: '3:15 PM', content: 'Sent draft estate planning documents for review.' },
    { id: 5, clientId: 3, type: 'meeting', subject: 'Contract negotiation', date: '2024-12-22', time: '11:00 AM', content: 'Discussed terms of vendor contract. Agreed on key amendments.' },
    { id: 6, clientId: 4, type: 'text', subject: 'Mediation reminder', date: '2024-12-19', time: '4:30 PM', content: 'Reminder: Mediation session scheduled for January 15th.' }
  ]);
  
  const [invoices, setInvoices] = useState([
    { id: 1, clientId: 1, number: 'INV-2024-001', date: '2024-11-30', amount: 6250, status: 'Paid', dueDate: '2024-12-30' },
    { id: 2, clientId: 1, number: 'INV-2024-015', date: '2024-12-15', amount: 6250, status: 'Pending', dueDate: '2025-01-15' },
    { id: 3, clientId: 1, number: 'INV-2024-020', date: '2024-12-20', amount: 6250, status: 'Overdue', dueDate: '2024-12-23' },
    { id: 4, clientId: 2, number: 'INV-2024-010', date: '2024-12-10', amount: 2500, status: 'Pending', dueDate: '2025-01-10' },
    { id: 5, clientId: 3, number: 'INV-2024-005', date: '2024-11-20', amount: 21000, status: 'Paid', dueDate: '2024-12-20' },
    { id: 6, clientId: 3, number: 'INV-2024-018', date: '2024-12-18', amount: 21000, status: 'Paid', dueDate: '2025-01-18' }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'File motion to dismiss', caseId: 1, priority: 'High', dueDate: '2024-12-28', completed: false },
    { id: 2, title: 'Review estate documents', caseId: 2, priority: 'Medium', dueDate: '2025-01-10', completed: false },
    { id: 3, title: 'Prepare deposition questions', caseId: 1, priority: 'High', dueDate: '2024-12-26', completed: false },
    { id: 4, title: 'Client follow-up call', caseId: 3, priority: 'Low', dueDate: '2024-12-25', completed: true }
  ]);

  const [documents, setDocuments] = useState([
    { id: 1, name: 'Complaint.pdf', caseId: 1, type: 'Pleading', uploadDate: '2024-11-15', size: '2.4 MB' },
    { id: 2, name: 'Medical_Records.pdf', caseId: 1, type: 'Evidence', uploadDate: '2024-11-20', size: '5.1 MB' },
    { id: 3, name: 'Will_Draft.docx', caseId: 2, type: 'Document', uploadDate: '2024-12-01', size: '156 KB' },
    { id: 4, name: 'Contract_Review.pdf', caseId: 3, type: 'Analysis', uploadDate: '2024-10-22', size: '890 KB' }
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Deposition - Smith Case', date: '2024-12-28', time: '10:00 AM', type: 'Deposition', caseId: 1 },
    { id: 2, title: 'Client Meeting - Williams', date: '2025-01-05', time: '2:00 PM', type: 'Meeting', caseId: 2 },
    { id: 3, title: 'Court Hearing - Davis', date: '2025-01-12', time: '9:00 AM', type: 'Hearing', caseId: 3 },
    { id: 4, title: 'Mediation Session', date: '2025-01-15', time: '1:00 PM', type: 'Mediation', caseId: 4 }
  ]);

  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'bg-red-50 text-red-700 border-red-200',
      'Medium': 'bg-amber-50 text-amber-700 border-amber-200',
      'Low': 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return colors[priority] || colors['Low'];
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-blue-50 text-blue-700 border-blue-200',
      'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
      'Closed': 'bg-gray-50 text-gray-700 border-gray-200'
    };
    return colors[status] || colors['Active'];
  };
  
  const getInvoiceStatusColor = (status) => {
    const colors = {
      'Paid': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
      'Overdue': 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[status] || colors['Pending'];
  };

  const DashboardView = () => {
    const totalValue = cases.filter(c => c.status !== 'Closed').reduce((sum, c) => sum + c.value, 0);
    const activeCases = cases.filter(c => c.status === 'Active').length;
    const upcomingTasks = tasks.filter(t => !t.completed).length;
    const totalHours = cases.reduce((sum, c) => sum + c.hours, 0);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-5">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-semibold text-slate-900 mb-1">{activeCases}</div>
            <div className="text-sm text-slate-600">Active Cases</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="p-3 bg-emerald-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="text-3xl font-semibold text-slate-900 mb-1">${(totalValue / 1000).toFixed(0)}K</div>
            <div className="text-sm text-slate-600">Total Case Value</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="p-3 bg-amber-50 rounded-lg">
                <CheckSquare className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="text-3xl font-semibold text-slate-900 mb-1">{upcomingTasks}</div>
            <div className="text-sm text-slate-600">Pending Tasks</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-semibold text-slate-900 mb-1">{totalHours.toFixed(1)}</div>
            <div className="text-sm text-slate-600">Billable Hours</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Recent Cases</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
            </div>
            <div className="space-y-3">
              {cases.slice(0, 4).map(c => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => { setSelectedCase(c); setActiveView('cases'); }}>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900 mb-1">{c.title}</div>
                    <div className="text-sm text-slate-600">{c.client} • {c.type}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(c.status)}`}>
                      {c.status}
                    </span>
                    <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(c.priority)}`}>
                      {c.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Upcoming Events</h3>
              <Calendar className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-3">
              {events.slice(0, 4).map(e => (
                <div key={e.id} className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="text-sm font-medium text-slate-900 mb-1">{e.title}</div>
                  <div className="text-xs text-slate-600">{e.date} • {e.time}</div>
                  <div className="text-xs text-blue-600 mt-1">{e.type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-slate-900">Priority Tasks</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <div className="space-y-2">
            {tasks.filter(t => !t.completed).slice(0, 5).map(task => {
              const taskCase = cases.find(c => c.id === task.caseId);
              return (
                <div key={task.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <button 
                    onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                    className="w-5 h-5 rounded border-2 border-slate-300 hover:border-blue-500 flex items-center justify-center transition-colors"
                  >
                    {task.completed && <Check className="w-3 h-3 text-blue-600" />}
                  </button>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">{task.title}</div>
                    <div className="text-sm text-slate-600">{taskCase?.title} • Due {task.dueDate}</div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
  
  const EditCaseForm = () => {
    const caseData = selectedCase;
    const [formData, setFormData] = useState({
      title: caseData.title || '',
      type: caseData.type || '',
      status: caseData.status || 'Active',
      priority: caseData.priority || 'Medium',
      dateOpened: caseData.dateOpened || '',
      dueDate: caseData.dueDate || '',
      value: caseData.value || 0,
      nextAction: caseData.nextAction || ''
    });
    
    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSaveCase = () => {
      // Update existing case
      const updatedCase = {
        ...caseData,
        title: formData.title,
        type: formData.type,
        status: formData.status,
        priority: formData.priority,
        dateOpened: formData.dateOpened,
        dueDate: formData.dueDate,
        value: parseFloat(formData.value) || 0,
        nextAction: formData.nextAction
      };
      
      setCases(cases.map(c => c.id === caseData.id ? updatedCase : c));
      setSelectedCase(updatedCase);
      setShowEditCaseForm(false);
    };
    
    const handleCancel = () => {
      setShowEditCaseForm(false);
    };
    
    return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Edit Case</h2>
            <p className="text-slate-600 mt-1">Update case information</p>
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Basic Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Case Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    placeholder="Smith v. Johnson Corp"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Personal Injury">Personal Injury</option>
                    <option value="Business Law">Business Law</option>
                    <option value="Family Law">Family Law</option>
                    <option value="Estate Planning">Estate Planning</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Criminal Defense">Criminal Defense</option>
                    <option value="Employment Law">Employment Law</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    required
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Priority <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    required
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Value <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) => handleInputChange('value', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    placeholder="125000"
                    required
                  />
                </div>
              </div>
            </div>
            
            {/* Dates Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Important Dates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Date Opened <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dateOpened}
                    onChange={(e) => handleInputChange('dateOpened', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Due Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    required
                  />
                </div>
              </div>
            </div>
            
            {/* Next Action Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Next Steps
              </h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Next Action <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nextAction}
                  onChange={(e) => handleInputChange('nextAction', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                  placeholder="Deposition scheduled"
                  required
                />
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveCase}
              disabled={!formData.title || !formData.type || !formData.dateOpened || !formData.dueDate || !formData.nextAction}
              className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const NewPNCForm = () => {
    const [formData, setFormData] = useState({
      title: '',
      contactType: 'existing', // 'existing' or 'new'
      existingContact: '',
      newContactFirstName: '',
      newContactLastName: '',
      newContactPhone: '',
      newContactEmail: '',
      type: '',
      intakeDate: new Date().toISOString().split('T')[0],
      status: 'Initial Consultation',
      priority: 'Medium',
      estimatedValue: 0,
      consultationDate: '',
      referralSource: '',
      notes: ''
    });
    
    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSavePNC = () => {
      let contactName = '';
      
      // Handle contact creation if new contact selected
      if (formData.contactType === 'new') {
        const newContact = {
          id: clients.length + 1,
          name: `${formData.newContactFirstName} ${formData.newContactLastName}`,
          email: formData.newContactEmail,
          phone: formData.newContactPhone,
          address: '',
          city: '',
          state: '',
          zipCode: '',
          cases: 0,
          status: 'Active',
          lastContact: new Date().toISOString().split('T')[0],
          dateAdded: new Date().toISOString().split('T')[0],
          company: 'Individual',
          totalBilled: 0,
          totalPaid: 0,
          outstandingBalance: 0,
          preferredContact: 'Email',
          notes: '',
          firstName: formData.newContactFirstName,
          lastName: formData.newContactLastName,
          suffix: '',
          dateOfBirth: '',
          ssn: '',
          barNumber: '',
          dateOfDeath: ''
        };
        setClients([...clients, newContact]);
        contactName = newContact.name;
      } else {
        contactName = formData.existingContact;
      }
      
      // Create new PNC
      const newPNC = {
        id: potentialCases.length + 101,
        title: formData.title || `Potential Case - ${contactName}`,
        contact: contactName,
        type: formData.type,
        intakeDate: formData.intakeDate,
        status: formData.status,
        priority: formData.priority,
        estimatedValue: parseFloat(formData.estimatedValue) || 0,
        nextStep: 'Schedule consultation',
        consultationDate: formData.consultationDate,
        referralSource: formData.referralSource,
        notes: formData.notes,
        opposingParty: null,
        opposingCounsel: null,
        isPotential: true
      };
      
      setPotentialCases([...potentialCases, newPNC]);
      setShowNewPNCForm(false);
      setSelectedPotentialCase(newPNC);
    };
    
    const handleCancel = () => {
      setShowNewPNCForm(false);
    };
    
    return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">New Potential Case</h2>
            <p className="text-slate-600 mt-1">Create a new potential case for intake and consultation</p>
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Contact Selection */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Contact Information
              </h3>
              
              {/* Contact Type Toggle */}
              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={() => handleInputChange('contactType', 'existing')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors font-medium ${
                    formData.contactType === 'existing'
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Select Existing Contact
                </button>
                <button
                  onClick={() => handleInputChange('contactType', 'new')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors font-medium ${
                    formData.contactType === 'new'
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Create New Contact
                </button>
              </div>
              
              {/* Existing Contact Selector */}
              {formData.contactType === 'existing' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Select Contact <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.existingContact}
                    onChange={(e) => handleInputChange('existingContact', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  >
                    <option value="">Choose a contact...</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.name}>
                        {client.name} - {client.email}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              {/* New Contact Fields */}
              {formData.contactType === 'new' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.newContactFirstName}
                      onChange={(e) => handleInputChange('newContactFirstName', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.newContactLastName}
                      onChange={(e) => handleInputChange('newContactLastName', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      placeholder="Smith"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.newContactPhone}
                      onChange={(e) => handleInputChange('newContactPhone', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.newContactEmail}
                      onChange={(e) => handleInputChange('newContactEmail', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      placeholder="john.smith@email.com"
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* PNC Details */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Case Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    placeholder="Auto-generated from contact name if left blank"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Personal Injury">Personal Injury</option>
                    <option value="Business Law">Business Law</option>
                    <option value="Family Law">Family Law</option>
                    <option value="Estate Planning">Estate Planning</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Criminal Defense">Criminal Defense</option>
                    <option value="Employment Law">Employment Law</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Intake Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  >
                    <option value="Initial Consultation">Initial Consultation</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Consultation Scheduled">Consultation Scheduled</option>
                    <option value="Awaiting Decision">Awaiting Decision</option>
                    <option value="Declined">Declined</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Intake Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.intakeDate}
                    onChange={(e) => handleInputChange('intakeDate', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Estimated Value
                  </label>
                  <input
                    type="number"
                    value={formData.estimatedValue}
                    onChange={(e) => handleInputChange('estimatedValue', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Consultation Date
                  </label>
                  <input
                    type="date"
                    value={formData.consultationDate}
                    onChange={(e) => handleInputChange('consultationDate', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Referral Source
                  </label>
                  <select
                    value={formData.referralSource}
                    onChange={(e) => handleInputChange('referralSource', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  >
                    <option value="">Select Source</option>
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Previous Client">Previous Client</option>
                    <option value="Advertisement">Advertisement</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none"
                    rows="3"
                    placeholder="Add preliminary notes about the potential case..."
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePNC}
              disabled={
                (formData.contactType === 'existing' && !formData.existingContact) ||
                (formData.contactType === 'new' && (!formData.newContactFirstName || !formData.newContactLastName)) ||
                !formData.type ||
                !formData.intakeDate
              }
              className="px-6 py-2.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Create PNC
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  const EditPNCForm = () => {
    const pncData = selectedPotentialCase;
    const [formData, setFormData] = useState({
      title: pncData.title || '',
      type: pncData.type || '',
      intakeDate: pncData.intakeDate || '',
      status: pncData.status || 'Initial Consultation',
      priority: pncData.priority || 'Medium',
      estimatedValue: pncData.estimatedValue || 0,
      consultationDate: pncData.consultationDate || '',
      referralSource: pncData.referralSource || '',
      notes: pncData.notes || ''
    });
    
    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSavePNC = () => {
      // Update existing PNC
      const updatedPNC = {
        ...pncData,
        title: formData.title,
        type: formData.type,
        intakeDate: formData.intakeDate,
        status: formData.status,
        priority: formData.priority,
        estimatedValue: parseFloat(formData.estimatedValue) || 0,
        consultationDate: formData.consultationDate,
        referralSource: formData.referralSource,
        notes: formData.notes
      };
      
      setPotentialCases(potentialCases.map(pc => pc.id === pncData.id ? updatedPNC : pc));
      setSelectedPotentialCase(updatedPNC);
      setShowEditPNCForm(false);
    };
    
    const handleCancel = () => {
      setShowEditPNCForm(false);
    };
    
    return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Edit Potential Case</h2>
            <p className="text-slate-600 mt-1">Update PNC information</p>
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Contact Information (Read-only) */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Contact Information
              </h3>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="text-sm text-slate-600 mb-1">Contact</div>
                <div className="text-lg font-semibold text-slate-900">{pncData.contact}</div>
                <div className="text-xs text-slate-500 mt-2">
                  Contact cannot be changed. Create a new PNC to use a different contact.
                </div>
              </div>
            </div>
            
            {/* PNC Details */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Case Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    placeholder="Potential Case Title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Case Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Personal Injury">Personal Injury</option>
                    <option value="Business Law">Business Law</option>
                    <option value="Family Law">Family Law</option>
                    <option value="Estate Planning">Estate Planning</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Criminal Defense">Criminal Defense</option>
                    <option value="Employment Law">Employment Law</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Intake Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  >
                    <option value="Initial Consultation">Initial Consultation</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Consultation Scheduled">Consultation Scheduled</option>
                    <option value="Awaiting Decision">Awaiting Decision</option>
                    <option value="Declined">Declined</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Intake Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.intakeDate}
                    onChange={(e) => handleInputChange('intakeDate', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Estimated Value
                  </label>
                  <input
                    type="number"
                    value={formData.estimatedValue}
                    onChange={(e) => handleInputChange('estimatedValue', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Consultation Date
                  </label>
                  <input
                    type="date"
                    value={formData.consultationDate}
                    onChange={(e) => handleInputChange('consultationDate', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Referral Source
                  </label>
                  <select
                    value={formData.referralSource}
                    onChange={(e) => handleInputChange('referralSource', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  >
                    <option value="">Select Source</option>
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Previous Client">Previous Client</option>
                    <option value="Advertisement">Advertisement</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none"
                    rows="3"
                    placeholder="Add preliminary notes about the potential case..."
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePNC}
              disabled={!formData.title || !formData.type || !formData.intakeDate}
              className="px-6 py-2.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  const CasesView = () => {
    // If showing new PNC form, show the form
    if (showNewPNCForm) {
      return <NewPNCForm />;
    }
    
    // If showing edit PNC form, show the form
    if (showEditPNCForm && selectedPotentialCase) {
      return <EditPNCForm />;
    }
    
    // If showing edit case form, show the form
    if (showEditCaseForm && selectedCase) {
      return <EditCaseForm />;
    }
    
    // If a case is selected, show the full case dashboard
    if (selectedCase) {
      return <CaseDashboard />;
    }
    
    // If a potential case is selected, show the potential case dashboard
    if (selectedPotentialCase) {
      return <PotentialCaseDashboard />;
    }
    
    const filteredCases = cases.filter(c => 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    const filteredPotentialCases = potentialCases.filter(c =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Cases</h2>
            <p className="text-slate-600 mt-1">Manage active cases and potential new cases</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                if (caseViewTab === 'active') {
                  setShowModal('newCase');
                } else {
                  setShowNewPNCForm(true);
                }
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              {caseViewTab === 'active' ? 'New Case' : 'New PNC'}
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-6">
            <div className="flex gap-1">
              <button
                onClick={() => setCaseViewTab('active')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                  caseViewTab === 'active'
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Active Cases
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  caseViewTab === 'active' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {cases.length}
                </span>
              </button>
              <button
                onClick={() => setCaseViewTab('potential')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                  caseViewTab === 'potential'
                    ? 'text-amber-600 border-amber-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <FileText className="w-4 h-4" />
                Potential New Cases
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  caseViewTab === 'potential' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {potentialCases.length}
                </span>
              </button>
            </div>
          </div>

          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={caseViewTab === 'active' ? 'Search cases...' : 'Search potential cases...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          {caseViewTab === 'active' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Case Name</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Client</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Type</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Priority</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Next Action</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Value</th>
                    <th className="text-right px-6 py-3 text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredCases.map(c => (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelectedCase(c)}>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{c.title}</div>
                        <div className="text-sm text-slate-600">Opened {c.dateOpened}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{c.client}</td>
                      <td className="px-6 py-4 text-slate-700">{c.type}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(c.status)}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(c.priority)}`}>
                          {c.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{c.nextAction}</div>
                        <div className="text-xs text-slate-500">Due {c.dueDate}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">${c.value.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                          <MoreVertical className="w-4 h-4 text-slate-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-amber-50 border-b border-amber-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">PNC Title</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Contact</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Type</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Priority</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Next Step</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Est. Value</th>
                    <th className="text-right px-6 py-3 text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredPotentialCases.map(c => (
                    <tr key={c.id} className="hover:bg-amber-50 transition-colors cursor-pointer" onClick={() => setSelectedPotentialCase(c)}>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{c.title}</div>
                        <div className="text-sm text-slate-600">Intake {c.intakeDate}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{c.contact}</td>
                      <td className="px-6 py-4 text-slate-700">{c.type}</td>
                      <td className="px-6 py-4">
                        <span className="text-xs px-3 py-1 rounded-full border font-medium bg-amber-50 text-amber-700 border-amber-200">
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(c.priority)}`}>
                          {c.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{c.nextStep}</div>
                        {c.consultationDate && (
                          <div className="text-xs text-slate-500">Consult: {c.consultationDate}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-700">${c.estimatedValue.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                          <MoreVertical className="w-4 h-4 text-slate-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };
  
  const CaseDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showContactsModal, setShowContactsModal] = useState(false);
    const [contactType, setContactType] = useState('related'); // 'client', 'related', 'opposing', 'counsel'
    const caseData = selectedCase;
    const caseClient = clients.find(c => c.name === caseData.client);
    const caseCoClient = caseData.coClient ? clients.find(c => c.name === caseData.coClient) : null;
    const clientContacts = [caseClient, caseCoClient].filter(Boolean);
    const relatedContactsList = clients.filter(c => caseData.relatedContacts.includes(c.name));
    const opposingPartyContact = caseData.opposingParty ? clients.find(c => c.name === caseData.opposingParty) : null;
    const opposingCounselContact = caseData.opposingCounsel ? clients.find(c => c.name === caseData.opposingCounsel) : null;
    const opposingPartyContacts = [opposingPartyContact, opposingCounselContact].filter(Boolean);
    const caseContacts = [...clientContacts, ...relatedContactsList, ...opposingPartyContacts];
    const caseTasks = tasks.filter(t => t.caseId === caseData.id);
    const caseDocuments = documents.filter(d => d.caseId === caseData.id);
    const caseEvents = events.filter(e => e.caseId === caseData.id);
    
    const handleClientClick = (clientName) => {
      const client = clients.find(c => c.name === clientName);
      if (client) {
        setSelectedCase(null);
        setActiveView('clients');
        setSelectedClient(client);
      }
    };
    
    const handleAddContact = (contactName, type) => {
      if (type === 'client') {
        // Set as co-client
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                coClient: contactName,
                contacts: [...new Set([...c.contacts, contactName])]
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else if (type === 'opposing') {
        // Set as opposing party
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                opposingParty: contactName
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else if (type === 'counsel') {
        // Set as opposing counsel
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                opposingCounsel: contactName
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else {
        // Add as related contact
        if (!caseData.relatedContacts.includes(contactName)) {
          const updatedCases = cases.map(c => 
            c.id === caseData.id 
              ? { 
                  ...c, 
                  relatedContacts: [...c.relatedContacts, contactName],
                  contacts: [...new Set([...c.contacts, contactName])]
                }
              : c
          );
          setCases(updatedCases);
          setSelectedCase(updatedCases.find(c => c.id === caseData.id));
        }
      }
    };
    
    const handleRemoveContact = (contactName, type) => {
      if (type === 'client') {
        // Remove co-client
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                coClient: null,
                contacts: c.contacts.filter(name => name !== contactName)
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else if (type === 'opposing') {
        // Remove opposing party
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                opposingParty: null
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else if (type === 'counsel') {
        // Remove opposing counsel
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                opposingCounsel: null
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      } else {
        // Remove related contact
        const updatedCases = cases.map(c => 
          c.id === caseData.id 
            ? { 
                ...c, 
                relatedContacts: c.relatedContacts.filter(name => name !== contactName),
                contacts: c.contacts.filter(name => name !== contactName)
              }
            : c
        );
        setCases(updatedCases);
        setSelectedCase(updatedCases.find(c => c.id === caseData.id));
      }
    };
    
    return (
      <div className="space-y-5">
        {/* Back Button and Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedCase(null)}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Case Dashboard</h2>
            <p className="text-slate-600 mt-1">Complete case details and management</p>
          </div>
        </div>

        {/* Case Header Card */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl shadow-lg p-8">
          <div className="flex items-start justify-between text-white">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-3">{caseData.title}</h2>
              <div className="flex items-center gap-6 text-purple-100 flex-wrap">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <div className="flex items-center gap-2 flex-wrap">
                    {caseData.contacts.map((contactName, index) => (
                      <span key={contactName}>
                        <button 
                          onClick={() => handleClientClick(contactName)}
                          className="text-sm hover:text-white underline decoration-dotted hover:decoration-solid transition-all"
                        >
                          {contactName}
                        </button>
                        {index < caseData.contacts.length - 1 && <span className="mx-1">•</span>}
                      </span>
                    ))}
                    <button
                      onClick={() => setShowContactsModal(true)}
                      className="ml-2 text-xs px-2 py-1 bg-white/20 hover:bg-white/30 rounded transition-colors"
                    >
                      + Add Contact
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-sm">{caseData.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Opened {caseData.dateOpened}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className={`text-xs px-3 py-1.5 rounded-full border-2 font-semibold ${
                  caseData.status === 'Active' ? 'bg-white/20 border-white/40 text-white' :
                  caseData.status === 'Pending' ? 'bg-amber-400/20 border-amber-300/40 text-amber-100' :
                  'bg-slate-400/20 border-slate-300/40 text-slate-100'
                }`}>
                  {caseData.status}
                </span>
                <span className={`text-xs px-3 py-1.5 rounded-full border-2 font-semibold ${
                  caseData.priority === 'High' ? 'bg-red-400/20 border-red-300/40 text-red-100' :
                  caseData.priority === 'Medium' ? 'bg-amber-400/20 border-amber-300/40 text-amber-100' :
                  'bg-emerald-400/20 border-emerald-300/40 text-emerald-100'
                }`}>
                  {caseData.priority} Priority
                </span>
              </div>
            </div>
            <button 
              onClick={() => setShowEditCaseForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors font-medium backdrop-blur-sm"
            >
              <Edit2 className="w-4 h-4" />
              Edit Case
            </button>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-5">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-emerald-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">${caseData.value.toLocaleString()}</div>
            <div className="text-sm text-slate-600 mt-1">Case Value</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-blue-600">{caseData.hours}</div>
            <div className="text-sm text-slate-600 mt-1">Hours Billed</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">{caseDocuments.length}</div>
            <div className="text-sm text-slate-600 mt-1">Documents</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-amber-50 rounded-lg">
                <CheckSquare className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">{caseTasks.filter(t => !t.completed).length}</div>
            <div className="text-sm text-slate-600 mt-1">Pending Tasks</div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-6">
            <div className="flex gap-1">
              {[
                { id: 'overview', label: 'Overview', icon: Home },
                { id: 'contacts', label: 'Contacts', icon: Users },
                { id: 'tasks', label: 'Tasks', icon: CheckSquare },
                { id: 'documents', label: 'Documents', icon: FileText },
                { id: 'events', label: 'Events', icon: Calendar },
                { id: 'notes', label: 'Notes', icon: Edit2 },
                { id: 'activity', label: 'Activity', icon: Clock }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-purple-600 border-purple-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  {/* Case Details */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Case Details</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Client</label>
                        <div className="mt-1">
                          <button 
                            onClick={handleClientClick}
                            className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                          >
                            {caseData.client}
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Case Type</label>
                          <div className="text-slate-900 mt-1">{caseData.type}</div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Date Opened</label>
                          <div className="text-slate-900 mt-1">{caseData.dateOpened}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Status</label>
                          <div className="mt-1">
                            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(caseData.status)}`}>
                              {caseData.status}
                            </span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Priority</label>
                          <div className="mt-1">
                            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(caseData.priority)}`}>
                              {caseData.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Case Value</label>
                        <div className="text-slate-900 mt-1 text-lg font-semibold">${caseData.value.toLocaleString()}</div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Billable Hours</label>
                        <div className="text-slate-900 mt-1">{caseData.hours} hours</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Client Contacts */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-900">Client Contacts</h3>
                      <button 
                        onClick={() => setActiveTab('contacts')}
                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        Manage →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {clientContacts.map((contact, index) => (
                        <div key={contact.id} className="bg-white rounded-lg p-4 border border-slate-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {contact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <button
                                onClick={() => handleClientClick(contact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {contact.name}
                              </button>
                              <div className="text-xs text-slate-600">{contact.company}</div>
                            </div>
                            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded font-medium">
                              {contact.name === caseData.client ? 'Client' : 'Co-Client'}
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Mail className="w-3 h-3" />
                              {contact.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3 h-3" />
                              {contact.phone}
                            </div>
                          </div>
                        </div>
                      ))}
                      {!caseData.coClient && (
                        <button 
                          onClick={() => {
                            setContactType('client');
                            setShowContactsModal(true);
                          }}
                          className="w-full py-3 text-sm text-purple-600 hover:text-purple-700 font-medium border-2 border-dashed border-purple-200 hover:border-purple-300 rounded-lg hover:bg-purple-50 transition-all"
                        >
                          + Add Co-Client
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Related Contacts */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-900">Related Contacts</h3>
                      <button 
                        onClick={() => setActiveTab('contacts')}
                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {relatedContactsList.length > 0 ? (
                        <>
                          {relatedContactsList.slice(0, 2).map(contact => (
                            <div key={contact.id} className="bg-white rounded-lg p-4 border border-slate-200">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-slate-500 to-slate-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                  {contact.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1">
                                  <button
                                    onClick={() => handleClientClick(contact.name)}
                                    className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                                  >
                                    {contact.name}
                                  </button>
                                  <div className="text-xs text-slate-600">{contact.company}</div>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs text-slate-600">
                                  <Mail className="w-3 h-3" />
                                  {contact.email}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-600">
                                  <Phone className="w-3 h-3" />
                                  {contact.phone}
                                </div>
                              </div>
                            </div>
                          ))}
                          {relatedContactsList.length > 2 && (
                            <button 
                              onClick={() => setActiveTab('contacts')}
                              className="w-full py-2 text-sm text-purple-600 hover:text-purple-700 font-medium"
                            >
                              + {relatedContactsList.length - 2} more contact{relatedContactsList.length - 2 !== 1 ? 's' : ''}
                            </button>
                          )}
                        </>
                      ) : (
                        <div className="text-center py-6 text-slate-500 text-sm">
                          No related contacts yet
                        </div>
                      )}
                      <button 
                        onClick={() => {
                          setContactType('related');
                          setShowContactsModal(true);
                        }}
                        className="w-full py-3 text-sm text-slate-600 hover:text-slate-700 font-medium border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-lg hover:bg-slate-100 transition-all"
                      >
                        + Add Related Contact
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Opposing Party Section */}
                <div className="col-span-2 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Opposing Party</h3>
                    <button 
                      onClick={() => setActiveTab('contacts')}
                      className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Manage →
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* Opposing Party */}
                    <div>
                      <div className="text-sm font-medium text-slate-600 mb-2">Opposing Party</div>
                      {opposingPartyContact ? (
                        <div className="bg-white rounded-lg p-4 border border-red-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {opposingPartyContact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <button
                                onClick={() => handleClientClick(opposingPartyContact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {opposingPartyContact.name}
                              </button>
                              <div className="text-xs text-slate-600">{opposingPartyContact.company}</div>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Mail className="w-3 h-3" />
                              {opposingPartyContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3 h-3" />
                              {opposingPartyContact.phone}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            setContactType('opposing');
                            setShowContactsModal(true);
                          }}
                          className="w-full py-8 text-sm text-slate-600 hover:text-slate-700 font-medium border-2 border-dashed border-slate-300 hover:border-red-300 rounded-lg hover:bg-red-50 transition-all"
                        >
                          + Add Opposing Party
                        </button>
                      )}
                    </div>
                    
                    {/* Opposing Counsel */}
                    <div>
                      <div className="text-sm font-medium text-slate-600 mb-2">Opposing Counsel</div>
                      {opposingCounselContact ? (
                        <div className="bg-white rounded-lg p-4 border border-orange-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {opposingCounselContact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <button
                                onClick={() => handleClientClick(opposingCounselContact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {opposingCounselContact.name}
                              </button>
                              <div className="text-xs text-slate-600">{opposingCounselContact.company}</div>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Mail className="w-3 h-3" />
                              {opposingCounselContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3 h-3" />
                              {opposingCounselContact.phone}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            setContactType('counsel');
                            setShowContactsModal(true);
                          }}
                          className="w-full py-8 text-sm text-slate-600 hover:text-slate-700 font-medium border-2 border-dashed border-slate-300 hover:border-orange-300 rounded-lg hover:bg-orange-50 transition-all"
                        >
                          + Add Opposing Counsel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Next Action */}
                <div className="col-span-2 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-purple-900 mb-2">Next Action Required</h3>
                      <div className="text-purple-800 font-medium mb-1">{caseData.nextAction}</div>
                      <div className="text-sm text-purple-700">Due: {caseData.dueDate}</div>
                    </div>
                  </div>
                </div>
                
                {/* Recent Documents */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Recent Documents</h3>
                    <button 
                      onClick={() => setActiveTab('documents')}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {caseDocuments.slice(0, 3).map(doc => (
                      <div key={doc.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200">
                        <FileText className="w-5 h-5 text-slate-600" />
                        <div className="flex-1">
                          <div className="font-medium text-slate-900">{doc.name}</div>
                          <div className="text-xs text-slate-500">{doc.type} • {doc.size}</div>
                        </div>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                          <Download className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Upcoming Tasks */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Upcoming Tasks</h3>
                    <button 
                      onClick={() => setActiveTab('tasks')}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {caseTasks.filter(t => !t.completed).slice(0, 3).map(task => (
                      <div key={task.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200">
                        <button 
                          onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                          className="w-5 h-5 rounded border-2 border-slate-300 hover:border-purple-500 flex items-center justify-center transition-colors flex-shrink-0"
                        >
                          {task.completed && <Check className="w-3 h-3 text-purple-600" />}
                        </button>
                        <div className="flex-1">
                          <div className="font-medium text-slate-900">{task.title}</div>
                          <div className="text-xs text-slate-500">Due {task.dueDate}</div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'contacts' && (
              <div className="space-y-6">
                {/* Client Contacts Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Client Contacts</h3>
                      <p className="text-sm text-slate-600 mt-1">Primary client and co-client for this case</p>
                    </div>
                    {!caseData.coClient && (
                      <button 
                        onClick={() => {
                          setContactType('client');
                          setShowContactsModal(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                      >
                        <Plus className="w-4 h-4" />
                        Add Co-Client
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clientContacts.map(contact => (
                      <div key={contact.id} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-white shadow-md">
                              {contact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <button
                                onClick={() => handleClientClick(contact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {contact.name}
                              </button>
                              <div className="text-sm text-slate-600">{contact.company}</div>
                            </div>
                          </div>
                          {contact.name === caseData.coClient && (
                            <button
                              onClick={() => handleRemoveContact(contact.name, 'client')}
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                              title="Remove co-client"
                            >
                              <X className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                            </button>
                          )}
                        </div>
                        
                        <div className="mb-3">
                          <span className="text-xs px-2.5 py-1 bg-purple-600 text-white rounded-full font-semibold">
                            {contact.name === caseData.client ? 'Primary Client' : 'Co-Client'}
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Mail className="w-4 h-4 text-slate-500" />
                            {contact.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Phone className="w-4 h-4 text-slate-500" />
                            {contact.phone}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <MapPin className="w-4 h-4 flex-shrink-0 text-slate-500" />
                            <span className="line-clamp-2">{contact.address}</span>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-purple-200">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-xs text-slate-600">Active Cases</div>
                              <div className="font-semibold text-slate-900">{contact.cases}</div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-600">Last Contact</div>
                              <div className="font-medium text-slate-900">{contact.lastContact}</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <button
                            onClick={() => handleClientClick(contact.name)}
                            className="w-full py-2 text-sm text-purple-700 hover:text-purple-800 font-semibold hover:bg-white/50 rounded-lg transition-colors"
                          >
                            View Full Profile →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Related Contacts Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Related Contacts</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {relatedContactsList.length} related contact{relatedContactsList.length !== 1 ? 's' : ''} 
                        {relatedContactsList.length > 0 && ' (witnesses, opposing counsel, etc.)'}
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setContactType('related');
                        setShowContactsModal(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
                    >
                      <Plus className="w-4 h-4" />
                      Add Related Contact
                    </button>
                  </div>
                  
                  {relatedContactsList.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {relatedContactsList.map(contact => (
                        <div key={contact.id} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-slate-500 to-slate-600 rounded-full flex items-center justify-center text-white font-semibold">
                                {contact.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <button
                                  onClick={() => handleClientClick(contact.name)}
                                  className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                                >
                                  {contact.name}
                                </button>
                                <div className="text-sm text-slate-600">{contact.company}</div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveContact(contact.name, 'related')}
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                              title="Remove contact"
                            >
                              <X className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                            </button>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <Mail className="w-4 h-4" />
                              {contact.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <Phone className="w-4 h-4" />
                              {contact.phone}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <MapPin className="w-4 h-4 flex-shrink-0" />
                              <span className="line-clamp-2">{contact.address}</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-slate-300">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <div className="text-xs text-slate-600">Active Cases</div>
                                <div className="font-semibold text-slate-900">{contact.cases}</div>
                              </div>
                              <div>
                                <div className="text-xs text-slate-600">Last Contact</div>
                                <div className="font-medium text-slate-900">{contact.lastContact}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <button
                              onClick={() => handleClientClick(contact.name)}
                              className="w-full py-2 text-sm text-slate-600 hover:text-slate-700 font-medium hover:bg-slate-100 rounded-lg transition-colors"
                            >
                              View Full Profile →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-xl p-12 border-2 border-dashed border-slate-300 text-center">
                      <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-600 mb-4">No related contacts added yet</p>
                      <button 
                        onClick={() => {
                          setContactType('related');
                          setShowContactsModal(true);
                        }}
                        className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
                      >
                        Add First Related Contact
                      </button>
                    </div>
                  )}
                </div>
                
                {/* Opposing Party Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Opposing Party</h3>
                      <p className="text-sm text-slate-600 mt-1">Opposing party and their legal counsel</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Opposing Party Card */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-slate-900">Opposing Party</h4>
                        {!opposingPartyContact && (
                          <button 
                            onClick={() => {
                              setContactType('opposing');
                              setShowContactsModal(true);
                            }}
                            className="text-xs px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                      {opposingPartyContact ? (
                        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border-2 border-red-200 hover:shadow-lg transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-white shadow-md">
                                {opposingPartyContact.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <button
                                  onClick={() => handleClientClick(opposingPartyContact.name)}
                                  className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                                >
                                  {opposingPartyContact.name}
                                </button>
                                <div className="text-sm text-slate-600">{opposingPartyContact.company}</div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveContact(opposingPartyContact.name, 'opposing')}
                              className="p-2 hover:bg-red-200 rounded-lg transition-colors group"
                              title="Remove opposing party"
                            >
                              <X className="w-4 h-4 text-slate-500 group-hover:text-red-700" />
                            </button>
                          </div>
                          
                          <div className="mb-3">
                            <span className="text-xs px-2.5 py-1 bg-red-600 text-white rounded-full font-semibold">
                              Opposing Party
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <Mail className="w-4 h-4 text-slate-500" />
                              {opposingPartyContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <Phone className="w-4 h-4 text-slate-500" />
                              {opposingPartyContact.phone}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <MapPin className="w-4 h-4 flex-shrink-0 text-slate-500" />
                              <span className="line-clamp-2">{opposingPartyContact.address}</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-red-200">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <div className="text-xs text-slate-600">Active Cases</div>
                                <div className="font-semibold text-slate-900">{opposingPartyContact.cases}</div>
                              </div>
                              <div>
                                <div className="text-xs text-slate-600">Last Contact</div>
                                <div className="font-medium text-slate-900">{opposingPartyContact.lastContact}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <button
                              onClick={() => handleClientClick(opposingPartyContact.name)}
                              className="w-full py-2 text-sm text-red-700 hover:text-red-800 font-semibold hover:bg-white/50 rounded-lg transition-colors"
                            >
                              View Full Profile →
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-red-50 rounded-xl p-8 border-2 border-dashed border-red-300 text-center">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Users className="w-6 h-6 text-red-600" />
                          </div>
                          <p className="text-slate-600 text-sm mb-3">No opposing party added</p>
                          <button 
                            onClick={() => {
                              setContactType('opposing');
                              setShowContactsModal(true);
                            }}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                          >
                            Add Opposing Party
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {/* Opposing Counsel Card */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-slate-900">Opposing Counsel</h4>
                        {!opposingCounselContact && (
                          <button 
                            onClick={() => {
                              setContactType('counsel');
                              setShowContactsModal(true);
                            }}
                            className="text-xs px-3 py-1 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                      {opposingCounselContact ? (
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200 hover:shadow-lg transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold ring-2 ring-white shadow-md">
                                {opposingCounselContact.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <button
                                  onClick={() => handleClientClick(opposingCounselContact.name)}
                                  className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                                >
                                  {opposingCounselContact.name}
                                </button>
                                <div className="text-sm text-slate-600">{opposingCounselContact.company}</div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemoveContact(opposingCounselContact.name, 'counsel')}
                              className="p-2 hover:bg-orange-200 rounded-lg transition-colors group"
                              title="Remove opposing counsel"
                            >
                              <X className="w-4 h-4 text-slate-500 group-hover:text-orange-700" />
                            </button>
                          </div>
                          
                          <div className="mb-3">
                            <span className="text-xs px-2.5 py-1 bg-orange-600 text-white rounded-full font-semibold">
                              Opposing Counsel
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <Mail className="w-4 h-4 text-slate-500" />
                              {opposingCounselContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <Phone className="w-4 h-4 text-slate-500" />
                              {opposingCounselContact.phone}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-700">
                              <MapPin className="w-4 h-4 flex-shrink-0 text-slate-500" />
                              <span className="line-clamp-2">{opposingCounselContact.address}</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-orange-200">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <div className="text-xs text-slate-600">Active Cases</div>
                                <div className="font-semibold text-slate-900">{opposingCounselContact.cases}</div>
                              </div>
                              <div>
                                <div className="text-xs text-slate-600">Last Contact</div>
                                <div className="font-medium text-slate-900">{opposingCounselContact.lastContact}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <button
                              onClick={() => handleClientClick(opposingCounselContact.name)}
                              className="w-full py-2 text-sm text-orange-700 hover:text-orange-800 font-semibold hover:bg-white/50 rounded-lg transition-colors"
                            >
                              View Full Profile →
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-orange-50 rounded-xl p-8 border-2 border-dashed border-orange-300 text-center">
                          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Briefcase className="w-6 h-6 text-orange-600" />
                          </div>
                          <p className="text-slate-600 text-sm mb-3">No opposing counsel added</p>
                          <button 
                            onClick={() => {
                              setContactType('counsel');
                              setShowContactsModal(true);
                            }}
                            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
                          >
                            Add Opposing Counsel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'tasks' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">All Tasks</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    <Plus className="w-4 h-4" />
                    New Task
                  </button>
                </div>
                {caseTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-4 p-5 bg-slate-50 rounded-xl border border-slate-200 hover:shadow-md transition-all">
                    <button 
                      onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                      className="w-6 h-6 rounded border-2 border-slate-300 hover:border-purple-500 flex items-center justify-center transition-colors flex-shrink-0"
                    >
                      {task.completed && <Check className="w-4 h-4 text-purple-600" />}
                    </button>
                    <div className="flex-1">
                      <div className={`font-semibold text-lg ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>{task.title}</div>
                      <div className="text-sm text-slate-600 mt-1">Due {task.dueDate}</div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">Case Documents</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    <Upload className="w-4 h-4" />
                    Upload Document
                  </button>
                </div>
                {caseDocuments.length > 0 ? (
                  caseDocuments.map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-xl border border-slate-200 hover:shadow-md transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center">
                          <FileText className="w-7 h-7 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 text-lg">{doc.name}</div>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-xs px-2 py-1 bg-slate-200 text-slate-700 rounded font-medium">{doc.type}</span>
                            <span className="text-xs text-slate-500">{doc.size}</span>
                            <span className="text-xs text-slate-500">Uploaded {doc.uploadDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                          <Eye className="w-5 h-5 text-slate-600" />
                        </button>
                        <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                          <Download className="w-5 h-5 text-slate-600" />
                        </button>
                        <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                          <MoreVertical className="w-5 h-5 text-slate-600" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No documents uploaded yet</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'events' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">Case Events</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
                    <Plus className="w-4 h-4" />
                    New Event
                  </button>
                </div>
                {caseEvents.length > 0 ? (
                  caseEvents.map(event => (
                    <div key={event.id} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-slate-900 text-lg">{event.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded font-medium">{event.type}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-slate-600 mt-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {event.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              {event.time}
                            </div>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No events scheduled</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Case Notes</h3>
                    <button className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1">
                      <Edit2 className="w-4 h-4" />
                      Edit Notes
                    </button>
                  </div>
                  <textarea 
                    className="w-full h-64 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none resize-none"
                    placeholder="Add case notes, observations, or important information..."
                    defaultValue="Initial consultation completed. Client is seeking representation for personal injury case following car accident on November 10th. Medical records requested and being reviewed. Liability appears clear based on police report."
                  />
                </div>
              </div>
            )}
            
            {activeTab === 'activity' && (
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                <div className="space-y-6">
                  {[
                    { date: '2024-12-20', time: '10:30 AM', type: 'email', title: 'Deposition scheduled', description: 'Sent notification about upcoming deposition on December 28th', icon: Mail, color: 'blue' },
                    { date: '2024-12-15', time: '2:00 PM', type: 'call', title: 'Client consultation', description: '45-minute call discussing settlement options and strategy', icon: Phone, color: 'emerald' },
                    { date: '2024-11-20', time: '3:15 PM', type: 'document', title: 'Medical records received', description: 'Complete medical records uploaded and filed', icon: FileText, color: 'purple' },
                    { date: '2024-11-18', time: '9:00 AM', type: 'meeting', title: 'Initial consultation', description: 'First meeting with client to discuss case details', icon: Users, color: 'purple' },
                    { date: '2024-11-15', time: '11:30 AM', type: 'case', title: 'Case opened', description: 'New case file created in system', icon: Briefcase, color: 'blue' }
                  ].map((activity, index) => (
                    <div key={index} className="relative pl-16">
                      <div className={`absolute left-3 w-6 h-6 rounded-full flex items-center justify-center bg-${activity.color}-100 border-4 border-white`}>
                        <activity.icon className={`w-3 h-3 text-${activity.color}-600`} />
                      </div>
                      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                            <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 bg-${activity.color}-100 text-${activity.color}-700 rounded font-medium capitalize`}>
                            {activity.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
                          <Clock className="w-3 h-3" />
                          {activity.date} at {activity.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Add Contact Modal */}
        {showContactsModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={() => setShowContactsModal(false)}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {contactType === 'client' && 'Add Co-Client'}
                    {contactType === 'related' && 'Add Related Contact'}
                    {contactType === 'opposing' && 'Add Opposing Party'}
                    {contactType === 'counsel' && 'Add Opposing Counsel'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {contactType === 'client' && 'Select a contact to add as co-client for this case'}
                    {contactType === 'related' && 'Select related contacts (witnesses, opposing counsel, etc.)'}
                    {contactType === 'opposing' && 'Select the opposing party in this case'}
                    {contactType === 'counsel' && 'Select the legal counsel representing the opposing party'}
                  </p>
                </div>
                <button onClick={() => setShowContactsModal(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {clients
                  .filter(c => {
                    // For client type, exclude primary client, existing co-client
                    if (contactType === 'client') {
                      return c.name !== caseData.client && c.name !== caseData.coClient;
                    }
                    // For opposing type, exclude client, co-client, and related contacts
                    if (contactType === 'opposing') {
                      return c.name !== caseData.client && 
                             c.name !== caseData.coClient &&
                             c.name !== caseData.opposingCounsel;
                    }
                    // For counsel type, exclude client, co-client, and related contacts
                    if (contactType === 'counsel') {
                      return c.name !== caseData.client && 
                             c.name !== caseData.coClient &&
                             c.name !== caseData.opposingParty;
                    }
                    // For related type, exclude client, co-client, opposing party, opposing counsel, and existing related contacts
                    return c.name !== caseData.client && 
                           c.name !== caseData.coClient && 
                           c.name !== caseData.opposingParty &&
                           c.name !== caseData.opposingCounsel &&
                           !caseData.relatedContacts.includes(c.name);
                  })
                  .map(contact => (
                    <button
                      key={contact.id}
                      onClick={() => {
                        handleAddContact(contact.name, contactType);
                        setShowContactsModal(false);
                      }}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all border ${
                        contactType === 'client' ? 'bg-purple-50 hover:bg-purple-100 border-purple-200 hover:border-purple-300' :
                        contactType === 'opposing' ? 'bg-red-50 hover:bg-red-100 border-red-200 hover:border-red-300' :
                        contactType === 'counsel' ? 'bg-orange-50 hover:bg-orange-100 border-orange-200 hover:border-orange-300' :
                        'bg-slate-50 hover:bg-slate-100 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                        contactType === 'client' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                        contactType === 'opposing' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                        contactType === 'counsel' ? 'bg-gradient-to-br from-orange-500 to-orange-600' :
                        'bg-gradient-to-br from-slate-500 to-slate-600'
                      }`}>
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-slate-900">{contact.name}</div>
                        <div className="text-sm text-slate-600">{contact.company}</div>
                        <div className="text-xs text-slate-500 mt-1">{contact.email}</div>
                      </div>
                      <Plus className={`w-5 h-5 ${
                        contactType === 'client' ? 'text-purple-600' :
                        contactType === 'opposing' ? 'text-red-600' :
                        contactType === 'counsel' ? 'text-orange-600' :
                        'text-slate-600'
                      }`} />
                    </button>
                  ))}
                {clients.filter(c => {
                  if (contactType === 'client') {
                    return c.name !== caseData.client && c.name !== caseData.coClient;
                  }
                  if (contactType === 'opposing') {
                    return c.name !== caseData.client && 
                           c.name !== caseData.coClient &&
                           c.name !== caseData.opposingCounsel;
                  }
                  if (contactType === 'counsel') {
                    return c.name !== caseData.client && 
                           c.name !== caseData.coClient &&
                           c.name !== caseData.opposingParty;
                  }
                  return c.name !== caseData.client && 
                         c.name !== caseData.coClient && 
                         c.name !== caseData.opposingParty &&
                         c.name !== caseData.opposingCounsel &&
                         !caseData.relatedContacts.includes(c.name);
                }).length === 0 && (
                  <div className="text-center py-8 text-slate-600">
                    {contactType === 'client' && 'No available contacts to add as co-client.'}
                    {contactType === 'opposing' && 'No available contacts to add as opposing party.'}
                    {contactType === 'counsel' && 'No available contacts to add as opposing counsel.'}
                    {contactType === 'related' && 'All available contacts have been added.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  
  const PotentialCaseDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showContactsModal, setShowContactsModal] = useState(false);
    const [contactType, setContactType] = useState('opposing'); // 'opposing' or 'counsel'
    const pncData = selectedPotentialCase;
    const pncContact = clients.find(c => c.name === pncData.contact);
    const opposingPartyContact = pncData.opposingParty ? clients.find(c => c.name === pncData.opposingParty) : null;
    const opposingCounselContact = pncData.opposingCounsel ? clients.find(c => c.name === pncData.opposingCounsel) : null;
    
    const handleContactClick = () => {
      if (pncContact) {
        setSelectedPotentialCase(null);
        setActiveView('clients');
        setSelectedClient(pncContact);
      }
    };
    
    const handleOpposingContactClick = (contactName) => {
      const contact = clients.find(c => c.name === contactName);
      if (contact) {
        setSelectedPotentialCase(null);
        setActiveView('clients');
        setSelectedClient(contact);
      }
    };
    
    const handleAddContact = (contactName, type) => {
      if (type === 'opposing') {
        const updatedPotentialCases = potentialCases.map(pc => 
          pc.id === pncData.id 
            ? { ...pc, opposingParty: contactName }
            : pc
        );
        setPotentialCases(updatedPotentialCases);
        setSelectedPotentialCase(updatedPotentialCases.find(pc => pc.id === pncData.id));
      } else if (type === 'counsel') {
        const updatedPotentialCases = potentialCases.map(pc => 
          pc.id === pncData.id 
            ? { ...pc, opposingCounsel: contactName }
            : pc
        );
        setPotentialCases(updatedPotentialCases);
        setSelectedPotentialCase(updatedPotentialCases.find(pc => pc.id === pncData.id));
      }
    };
    
    const handleRemoveContact = (type) => {
      if (type === 'opposing') {
        const updatedPotentialCases = potentialCases.map(pc => 
          pc.id === pncData.id 
            ? { ...pc, opposingParty: null }
            : pc
        );
        setPotentialCases(updatedPotentialCases);
        setSelectedPotentialCase(updatedPotentialCases.find(pc => pc.id === pncData.id));
      } else if (type === 'counsel') {
        const updatedPotentialCases = potentialCases.map(pc => 
          pc.id === pncData.id 
            ? { ...pc, opposingCounsel: null }
            : pc
        );
        setPotentialCases(updatedPotentialCases);
        setSelectedPotentialCase(updatedPotentialCases.find(pc => pc.id === pncData.id));
      }
    };
    
    const handleConvertToCase = () => {
      // Convert PNC to active case
      const newCase = {
        id: cases.length + 1,
        title: pncData.title,
        client: pncData.contact,
        coClient: null,
        contacts: [pncData.contact],
        relatedContacts: [],
        opposingParty: pncData.opposingParty,
        opposingCounsel: pncData.opposingCounsel,
        type: pncData.type,
        status: 'Active',
        priority: pncData.priority,
        dateOpened: new Date().toISOString().split('T')[0],
        nextAction: 'Initial case setup',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        value: pncData.estimatedValue,
        hours: 0,
        isPotential: false
      };
      
      setCases([...cases, newCase]);
      setPotentialCases(potentialCases.filter(pc => pc.id !== pncData.id));
      setSelectedPotentialCase(null);
      setCaseViewTab('active');
    };
    
    const getIntakeStatusColor = (status) => {
      const colors = {
        'Initial Consultation': 'bg-blue-50 text-blue-700 border-blue-200',
        'Under Review': 'bg-amber-50 text-amber-700 border-amber-200',
        'Consultation Scheduled': 'bg-emerald-50 text-emerald-700 border-emerald-200',
        'Awaiting Decision': 'bg-purple-50 text-purple-700 border-purple-200',
        'Declined': 'bg-red-50 text-red-700 border-red-200'
      };
      return colors[status] || colors['Under Review'];
    };
    
    return (
      <div className="space-y-5">
        {/* Back Button and Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedPotentialCase(null)}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Potential New Case</h2>
            <p className="text-slate-600 mt-1">Intake and consultation management</p>
          </div>
        </div>

        {/* PNC Header Card */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl shadow-lg p-8">
          <div className="flex items-start justify-between text-white">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-xs font-semibold">
                  PNC
                </span>
                <h2 className="text-3xl font-bold">{pncData.title}</h2>
              </div>
              <div className="flex items-center gap-6 text-amber-100 flex-wrap">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {pncContact ? (
                    <button 
                      onClick={handleContactClick}
                      className="text-sm hover:text-white underline decoration-dotted hover:decoration-solid transition-all"
                    >
                      {pncData.contact}
                    </button>
                  ) : (
                    <span className="text-sm">{pncData.contact}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-sm">{pncData.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Intake {pncData.intakeDate}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className={`text-xs px-3 py-1.5 rounded-full border-2 font-semibold ${
                  pncData.status === 'Initial Consultation' ? 'bg-white/20 border-white/40 text-white' :
                  pncData.status === 'Consultation Scheduled' ? 'bg-emerald-400/20 border-emerald-300/40 text-emerald-100' :
                  'bg-amber-400/20 border-amber-300/40 text-amber-100'
                }`}>
                  {pncData.status}
                </span>
                <span className={`text-xs px-3 py-1.5 rounded-full border-2 font-semibold ${
                  pncData.priority === 'High' ? 'bg-red-400/20 border-red-300/40 text-red-100' :
                  pncData.priority === 'Medium' ? 'bg-amber-400/20 border-amber-300/40 text-amber-100' :
                  'bg-emerald-400/20 border-emerald-300/40 text-emerald-100'
                }`}>
                  {pncData.priority} Priority
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setShowEditPNCForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors font-medium backdrop-blur-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit PNC
              </button>
              <button 
                onClick={handleConvertToCase}
                className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-white/90 text-amber-600 rounded-lg transition-colors font-medium shadow-sm"
              >
                <Check className="w-4 h-4" />
                Convert to Case
              </button>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-5">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-emerald-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">${pncData.estimatedValue.toLocaleString()}</div>
            <div className="text-sm text-slate-600 mt-1">Estimated Value</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-blue-600">{pncData.consultationDate || 'TBD'}</div>
            <div className="text-sm text-slate-600 mt-1">Consultation Date</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900">{pncData.referralSource}</div>
            <div className="text-sm text-slate-600 mt-1">Referral Source</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-amber-50 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {Math.ceil((new Date() - new Date(pncData.intakeDate)) / (1000 * 60 * 60 * 24))} days
            </div>
            <div className="text-sm text-slate-600 mt-1">Since Intake</div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-6">
            <div className="flex gap-1">
              {[
                { id: 'overview', label: 'Overview', icon: Home },
                { id: 'intake', label: 'Intake Info', icon: FileText },
                { id: 'notes', label: 'Notes', icon: Edit2 },
                { id: 'timeline', label: 'Timeline', icon: Clock }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-amber-600 border-amber-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  {/* Case Details */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">PNC Details</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Potential Client</label>
                        <div className="mt-1">
                          {pncContact ? (
                            <button 
                              onClick={handleContactClick}
                              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                            >
                              {pncData.contact}
                            </button>
                          ) : (
                            <div className="text-slate-900">{pncData.contact}</div>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Case Type</label>
                          <div className="text-slate-900 mt-1">{pncData.type}</div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Intake Date</label>
                          <div className="text-slate-900 mt-1">{pncData.intakeDate}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Status</label>
                          <div className="mt-1">
                            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getIntakeStatusColor(pncData.status)}`}>
                              {pncData.status}
                            </span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Priority</label>
                          <div className="mt-1">
                            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(pncData.priority)}`}>
                              {pncData.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Estimated Value</label>
                        <div className="text-slate-900 mt-1 text-lg font-semibold">${pncData.estimatedValue.toLocaleString()}</div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Referral Source</label>
                        <div className="text-slate-900 mt-1">{pncData.referralSource}</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Contact Information */}
                  {pncContact && (
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-900">Contact Information</h3>
                        <button 
                          onClick={handleContactClick}
                          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          View Full Profile →
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {pncContact.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{pncContact.name}</div>
                            <div className="text-sm text-slate-600">{pncContact.company}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail className="w-4 h-4" />
                          {pncContact.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Phone className="w-4 h-4" />
                          {pncContact.phone}
                        </div>
                        <div className="pt-3 border-t border-slate-300">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-xs text-slate-600">Active Cases</div>
                              <div className="text-lg font-semibold text-slate-900">{pncContact.cases}</div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-600">Last Contact</div>
                              <div className="text-sm font-medium text-slate-900">{pncContact.lastContact}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Opposing Party Section */}
                <div className="col-span-2 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Opposing Party</h3>
                    <span className="text-xs text-slate-500 italic">Optional - Add during intake</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* Opposing Party */}
                    <div>
                      <div className="text-sm font-medium text-slate-600 mb-2">Opposing Party</div>
                      {opposingPartyContact ? (
                        <div className="bg-white rounded-lg p-4 border border-red-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {opposingPartyContact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <button
                                onClick={() => handleOpposingContactClick(opposingPartyContact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {opposingPartyContact.name}
                              </button>
                              <div className="text-xs text-slate-600">{opposingPartyContact.company}</div>
                            </div>
                            <button
                              onClick={() => handleRemoveContact('opposing')}
                              className="p-1 hover:bg-red-100 rounded transition-colors"
                              title="Remove"
                            >
                              <X className="w-4 h-4 text-slate-400 hover:text-red-600" />
                            </button>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Mail className="w-3 h-3" />
                              {opposingPartyContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3 h-3" />
                              {opposingPartyContact.phone}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            setContactType('opposing');
                            setShowContactsModal(true);
                          }}
                          className="w-full py-8 text-sm text-slate-600 hover:text-slate-700 font-medium border-2 border-dashed border-slate-300 hover:border-red-300 rounded-lg hover:bg-red-50 transition-all"
                        >
                          + Add Opposing Party
                        </button>
                      )}
                    </div>
                    
                    {/* Opposing Counsel */}
                    <div>
                      <div className="text-sm font-medium text-slate-600 mb-2">Opposing Counsel</div>
                      {opposingCounselContact ? (
                        <div className="bg-white rounded-lg p-4 border border-orange-200">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {opposingCounselContact.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <button
                                onClick={() => handleOpposingContactClick(opposingCounselContact.name)}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left"
                              >
                                {opposingCounselContact.name}
                              </button>
                              <div className="text-xs text-slate-600">{opposingCounselContact.company}</div>
                            </div>
                            <button
                              onClick={() => handleRemoveContact('counsel')}
                              className="p-1 hover:bg-orange-100 rounded transition-colors"
                              title="Remove"
                            >
                              <X className="w-4 h-4 text-slate-400 hover:text-orange-600" />
                            </button>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Mail className="w-3 h-3" />
                              {opposingCounselContact.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-600">
                              <Phone className="w-3 h-3" />
                              {opposingCounselContact.phone}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            setContactType('counsel');
                            setShowContactsModal(true);
                          }}
                          className="w-full py-8 text-sm text-slate-600 hover:text-slate-700 font-medium border-2 border-dashed border-slate-300 hover:border-orange-300 rounded-lg hover:bg-orange-50 transition-all"
                        >
                          + Add Opposing Counsel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Next Step */}
                <div className="col-span-2 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-amber-900 mb-2">Next Step Required</h3>
                      <div className="text-amber-800 font-medium mb-1">{pncData.nextStep}</div>
                      {pncData.consultationDate && (
                        <div className="text-sm text-amber-700">Consultation scheduled: {pncData.consultationDate}</div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Preliminary Notes */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Preliminary Notes</h3>
                    <button 
                      onClick={() => setActiveTab('notes')}
                      className="text-sm text-amber-600 hover:text-amber-700 font-medium"
                    >
                      Edit Notes →
                    </button>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{pncData.notes}</p>
                </div>
              </div>
            )}
            
            {activeTab === 'intake' && (
              <div className="space-y-6">
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Intake Information</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Intake Date</label>
                      <input 
                        type="date" 
                        defaultValue={pncData.intakeDate}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Consultation Date</label>
                      <input 
                        type="date" 
                        defaultValue={pncData.consultationDate}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Referral Source</label>
                      <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
                        <option>{pncData.referralSource}</option>
                        <option>Website</option>
                        <option>Referral</option>
                        <option>Previous Client</option>
                        <option>Advertisement</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Estimated Value</label>
                      <input 
                        type="text" 
                        defaultValue={`$${pncData.estimatedValue.toLocaleString()}`}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Intake Status</label>
                      <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
                        <option>{pncData.status}</option>
                        <option>Initial Consultation</option>
                        <option>Under Review</option>
                        <option>Consultation Scheduled</option>
                        <option>Awaiting Decision</option>
                        <option>Declined</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <button className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium">
                      Save Changes
                    </button>
                    <button className="px-6 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Case Notes</h3>
                  <textarea 
                    className="w-full h-64 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none"
                    placeholder="Add intake notes, case summary, and preliminary assessment..."
                    defaultValue={pncData.notes}
                  />
                  <div className="mt-4 flex items-center gap-3">
                    <button className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium">
                      Save Notes
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'timeline' && (
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                <div className="space-y-6">
                  {[
                    { date: pncData.intakeDate, time: '10:00 AM', type: 'intake', title: 'Initial intake received', description: `Contact from ${pncData.referralSource}. ${pncData.type} matter.`, icon: FileText, color: 'amber' },
                    { date: pncData.intakeDate, time: '2:30 PM', type: 'review', title: 'Intake review completed', description: 'Preliminary case assessment and conflict check initiated.', icon: CheckSquare, color: 'blue' },
                    { date: pncData.consultationDate, time: 'TBD', title: 'Consultation scheduled', description: `Initial consultation set for ${pncData.consultationDate}`, icon: Calendar, color: 'emerald' }
                  ].map((activity, index) => (
                    <div key={index} className="relative pl-16">
                      <div className={`absolute left-3 w-6 h-6 rounded-full flex items-center justify-center bg-${activity.color}-100 border-4 border-white`}>
                        <activity.icon className={`w-3 h-3 text-${activity.color}-600`} />
                      </div>
                      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                            <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 bg-${activity.color}-100 text-${activity.color}-700 rounded font-medium capitalize`}>
                            {activity.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
                          <Clock className="w-3 h-3" />
                          {activity.date} {activity.time && `at ${activity.time}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Add Contact Modal */}
        {showContactsModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={() => setShowContactsModal(false)}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {contactType === 'opposing' ? 'Add Opposing Party' : 'Add Opposing Counsel'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {contactType === 'opposing' 
                      ? 'Select the opposing party for this potential case' 
                      : 'Select the legal counsel representing the opposing party'}
                  </p>
                </div>
                <button onClick={() => setShowContactsModal(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {clients
                  .filter(c => {
                    // For opposing type, exclude primary contact and opposing counsel
                    if (contactType === 'opposing') {
                      return c.name !== pncData.contact && c.name !== pncData.opposingCounsel;
                    }
                    // For counsel type, exclude primary contact and opposing party
                    return c.name !== pncData.contact && c.name !== pncData.opposingParty;
                  })
                  .map(contact => (
                    <button
                      key={contact.id}
                      onClick={() => {
                        handleAddContact(contact.name, contactType);
                        setShowContactsModal(false);
                      }}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all border ${
                        contactType === 'opposing' 
                          ? 'bg-red-50 hover:bg-red-100 border-red-200 hover:border-red-300'
                          : 'bg-orange-50 hover:bg-orange-100 border-orange-200 hover:border-orange-300'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                        contactType === 'opposing'
                          ? 'bg-gradient-to-br from-red-500 to-red-600'
                          : 'bg-gradient-to-br from-orange-500 to-orange-600'
                      }`}>
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-slate-900">{contact.name}</div>
                        <div className="text-sm text-slate-600">{contact.company}</div>
                        <div className="text-xs text-slate-500 mt-1">{contact.email}</div>
                      </div>
                      <Plus className={`w-5 h-5 ${contactType === 'opposing' ? 'text-red-600' : 'text-orange-600'}`} />
                    </button>
                  ))}
                {clients.filter(c => {
                  if (contactType === 'opposing') {
                    return c.name !== pncData.contact && c.name !== pncData.opposingCounsel;
                  }
                  return c.name !== pncData.contact && c.name !== pncData.opposingParty;
                }).length === 0 && (
                  <div className="text-center py-8 text-slate-600">
                    {contactType === 'opposing' 
                      ? 'No available contacts to add as opposing party.'
                      : 'No available contacts to add as opposing counsel.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  
  const NewContactForm = () => {
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      suffix: '',
      phoneNumber: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      dateOfBirth: '',
      ssn: '',
      barNumber: '',
      dateOfDeath: '',
      company: ''
    });
    
    const [showOptionalFields, setShowOptionalFields] = useState({
      barNumber: false,
      dateOfDeath: false,
      company: false
    });
    
    const [localCreateAfter, setLocalCreateAfter] = useState(null); // Local state for this form
    
    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSaveContact = () => {
      // Create new contact
      const newContact = {
        id: clients.length + 1,
        name: `${formData.firstName} ${formData.lastName}${formData.suffix ? ' ' + formData.suffix : ''}`,
        email: formData.email,
        phone: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        cases: 0,
        status: 'Active',
        lastContact: new Date().toISOString().split('T')[0],
        dateAdded: new Date().toISOString().split('T')[0],
        company: formData.company || 'Individual',
        totalBilled: 0,
        totalPaid: 0,
        outstandingBalance: 0,
        preferredContact: 'Email',
        notes: '',
        // Additional fields
        firstName: formData.firstName,
        lastName: formData.lastName,
        suffix: formData.suffix,
        dateOfBirth: formData.dateOfBirth,
        ssn: formData.ssn,
        barNumber: formData.barNumber,
        dateOfDeath: formData.dateOfDeath
      };
      
      setClients([...clients, newContact]);
      setShowNewContactForm(false);
      
      // Handle post-save action
      if (localCreateAfter === 'case') {
        // Create new case with this contact
        const newCase = {
          id: cases.length + 1,
          title: `New Case - ${newContact.name}`,
          client: newContact.name,
          coClient: null,
          contacts: [newContact.name],
          relatedContacts: [],
          opposingParty: null,
          opposingCounsel: null,
          type: '',
          status: 'Active',
          priority: 'Medium',
          dateOpened: new Date().toISOString().split('T')[0],
          nextAction: 'Initial case setup',
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          value: 0,
          hours: 0,
          isPotential: false
        };
        setCases([...cases, newCase]);
        setActiveView('cases');
        setSelectedCase(newCase);
        setShowEditCaseForm(true);
      } else if (localCreateAfter === 'pnc') {
        // Create new PNC with this contact
        const newPNC = {
          id: potentialCases.length + 101,
          title: `Potential Case - ${newContact.name}`,
          contact: newContact.name,
          type: '',
          intakeDate: new Date().toISOString().split('T')[0],
          status: 'Initial Consultation',
          priority: 'Medium',
          estimatedValue: 0,
          nextStep: 'Schedule consultation',
          consultationDate: '',
          referralSource: '',
          notes: '',
          opposingParty: null,
          opposingCounsel: null,
          isPotential: true
        };
        setPotentialCases([...potentialCases, newPNC]);
        setActiveView('cases');
        setCaseViewTab('potential');
        setSelectedPotentialCase(newPNC);
      }
      
      setNewContactData({
        firstName: '',
        lastName: '',
        suffix: '',
        phoneNumber: '',
        email: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        dateOfBirth: '',
        ssn: '',
        barNumber: '',
        dateOfDeath: '',
        company: ''
      });
    };
    
    const handleCancel = () => {
      setShowNewContactForm(false);
      setFormData({
        firstName: '',
        lastName: '',
        suffix: '',
        phoneNumber: '',
        email: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        dateOfBirth: '',
        ssn: '',
        barNumber: '',
        dateOfDeath: '',
        company: ''
      });
    };
    
    return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">New Contact</h2>
            <p className="text-slate-600 mt-1">Add a new contact to your system</p>
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Basic Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Smith"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Suffix
                  </label>
                  <select
                    value={formData.suffix}
                    onChange={(e) => handleInputChange('suffix', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="">None</option>
                    <option value="Jr.">Jr.</option>
                    <option value="Sr.">Sr.</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                    <option value="Esq.">Esq.</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Contact Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="(555) 123-4567"
                    
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="john.smith@email.com"
                    
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="123 Main Street, Apt 4B"
                    
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Springfield"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="">Select State</option>
                    <option value="AL">Alabama</option>
                    <option value="AK">Alaska</option>
                    <option value="AZ">Arizona</option>
                    <option value="AR">Arkansas</option>
                    <option value="CA">California</option>
                    <option value="CO">Colorado</option>
                    <option value="CT">Connecticut</option>
                    <option value="DE">Delaware</option>
                    <option value="FL">Florida</option>
                    <option value="GA">Georgia</option>
                    <option value="HI">Hawaii</option>
                    <option value="ID">Idaho</option>
                    <option value="IL">Illinois</option>
                    <option value="IN">Indiana</option>
                    <option value="IA">Iowa</option>
                    <option value="KS">Kansas</option>
                    <option value="KY">Kentucky</option>
                    <option value="LA">Louisiana</option>
                    <option value="ME">Maine</option>
                    <option value="MD">Maryland</option>
                    <option value="MA">Massachusetts</option>
                    <option value="MI">Michigan</option>
                    <option value="MN">Minnesota</option>
                    <option value="MS">Mississippi</option>
                    <option value="MO">Missouri</option>
                    <option value="MT">Montana</option>
                    <option value="NE">Nebraska</option>
                    <option value="NV">Nevada</option>
                    <option value="NH">New Hampshire</option>
                    <option value="NJ">New Jersey</option>
                    <option value="NM">New Mexico</option>
                    <option value="NY">New York</option>
                    <option value="NC">North Carolina</option>
                    <option value="ND">North Dakota</option>
                    <option value="OH">Ohio</option>
                    <option value="OK">Oklahoma</option>
                    <option value="OR">Oregon</option>
                    <option value="PA">Pennsylvania</option>
                    <option value="RI">Rhode Island</option>
                    <option value="SC">South Carolina</option>
                    <option value="SD">South Dakota</option>
                    <option value="TN">Tennessee</option>
                    <option value="TX">Texas</option>
                    <option value="UT">Utah</option>
                    <option value="VT">Vermont</option>
                    <option value="VA">Virginia</option>
                    <option value="WA">Washington</option>
                    <option value="WV">West Virginia</option>
                    <option value="WI">Wisconsin</option>
                    <option value="WY">Wyoming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="62701"
                    maxLength="10"
                  />
                </div>
              </div>
            </div>
            
            {/* Personal Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Social Security Number
                  </label>
                  <input
                    type="text"
                    value={formData.ssn}
                    onChange={(e) => handleInputChange('ssn', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="XXX-XX-XXXX"
                    maxLength="11"
                  />
                </div>
              </div>
            </div>
            
            {/* Additional Fields Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Additional Information
              </h3>
              <div className="space-y-3 mb-4">
                <p className="text-sm text-slate-600">Add optional fields as needed:</p>
                <div className="flex flex-wrap gap-2">
                  {!showOptionalFields.barNumber && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, barNumber: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Bar Number
                    </button>
                  )}
                  {!showOptionalFields.dateOfDeath && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, dateOfDeath: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Date of Death
                    </button>
                  )}
                  {!showOptionalFields.company && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, company: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Company
                    </button>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {showOptionalFields.barNumber && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Bar Number
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, barNumber: false }));
                          handleInputChange('barNumber', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={formData.barNumber}
                      onChange={(e) => handleInputChange('barNumber', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="12345678"
                    />
                  </div>
                )}
                
                {showOptionalFields.dateOfDeath && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Date of Death
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, dateOfDeath: false }));
                          handleInputChange('dateOfDeath', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="date"
                      value={formData.dateOfDeath}
                      onChange={(e) => handleInputChange('dateOfDeath', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                )}
                
                {showOptionalFields.company && (
                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Company
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, company: false }));
                          handleInputChange('company', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="ABC Corporation"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-700">After saving:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLocalCreateAfter(null)}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      localCreateAfter === null
                        ? 'bg-slate-100 text-slate-900 border-2 border-slate-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Just Save
                  </button>
                  <button
                    onClick={() => setLocalCreateAfter('case')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      localCreateAfter === 'case'
                        ? 'bg-purple-100 text-purple-900 border-2 border-purple-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    + Create Case
                  </button>
                  <button
                    onClick={() => setLocalCreateAfter('pnc')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      localCreateAfter === 'pnc'
                        ? 'bg-amber-100 text-amber-900 border-2 border-amber-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    + Create PNC
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCancel}
                  className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveContact}
                  disabled={!formData.firstName || !formData.lastName}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  {localCreateAfter === 'case' ? 'Save & Create Case' : 
                   localCreateAfter === 'pnc' ? 'Save & Create PNC' : 
                   'Save Contact'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const EditContactForm = () => {
    const client = selectedClient;
    const [formData, setFormData] = useState({
      firstName: client.firstName || client.name.split(' ')[0] || '',
      lastName: client.lastName || client.name.split(' ').slice(1).join(' ') || '',
      suffix: client.suffix || '',
      phoneNumber: client.phone || '',
      email: client.email || '',
      address: client.address || '',
      city: client.city || '',
      state: client.state || '',
      zipCode: client.zipCode || '',
      dateOfBirth: client.dateOfBirth || '',
      ssn: client.ssn || '',
      barNumber: client.barNumber || '',
      dateOfDeath: client.dateOfDeath || '',
      company: client.company === 'Individual' ? '' : client.company || ''
    });
    
    const [showOptionalFields, setShowOptionalFields] = useState({
      barNumber: !!client.barNumber,
      dateOfDeath: !!client.dateOfDeath,
      company: !!(client.company && client.company !== 'Individual')
    });
    
    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const handleSaveContact = () => {
      // Update existing contact
      const updatedContact = {
        ...client,
        name: `${formData.firstName} ${formData.lastName}${formData.suffix ? ' ' + formData.suffix : ''}`,
        email: formData.email,
        phone: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        company: formData.company || 'Individual',
        firstName: formData.firstName,
        lastName: formData.lastName,
        suffix: formData.suffix,
        dateOfBirth: formData.dateOfBirth,
        ssn: formData.ssn,
        barNumber: formData.barNumber,
        dateOfDeath: formData.dateOfDeath
      };
      
      setClients(clients.map(c => c.id === client.id ? updatedContact : c));
      setSelectedClient(updatedContact);
      setShowEditContactForm(false);
    };
    
    const handleCancel = () => {
      setShowEditContactForm(false);
    };
    
    return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleCancel}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Edit Contact</h2>
            <p className="text-slate-600 mt-1">Update contact information</p>
          </div>
        </div>
        
        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <div className="space-y-6">
            {/* Basic Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Smith"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Suffix
                  </label>
                  <select
                    value={formData.suffix}
                    onChange={(e) => handleInputChange('suffix', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="">None</option>
                    <option value="Jr.">Jr.</option>
                    <option value="Sr.">Sr.</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                    <option value="Esq.">Esq.</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Contact Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="john.smith@email.com"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="123 Main Street, Apt 4B"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Springfield"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="">Select State</option>
                    <option value="AL">Alabama</option>
                    <option value="AK">Alaska</option>
                    <option value="AZ">Arizona</option>
                    <option value="AR">Arkansas</option>
                    <option value="CA">California</option>
                    <option value="CO">Colorado</option>
                    <option value="CT">Connecticut</option>
                    <option value="DE">Delaware</option>
                    <option value="FL">Florida</option>
                    <option value="GA">Georgia</option>
                    <option value="HI">Hawaii</option>
                    <option value="ID">Idaho</option>
                    <option value="IL">Illinois</option>
                    <option value="IN">Indiana</option>
                    <option value="IA">Iowa</option>
                    <option value="KS">Kansas</option>
                    <option value="KY">Kentucky</option>
                    <option value="LA">Louisiana</option>
                    <option value="ME">Maine</option>
                    <option value="MD">Maryland</option>
                    <option value="MA">Massachusetts</option>
                    <option value="MI">Michigan</option>
                    <option value="MN">Minnesota</option>
                    <option value="MS">Mississippi</option>
                    <option value="MO">Missouri</option>
                    <option value="MT">Montana</option>
                    <option value="NE">Nebraska</option>
                    <option value="NV">Nevada</option>
                    <option value="NH">New Hampshire</option>
                    <option value="NJ">New Jersey</option>
                    <option value="NM">New Mexico</option>
                    <option value="NY">New York</option>
                    <option value="NC">North Carolina</option>
                    <option value="ND">North Dakota</option>
                    <option value="OH">Ohio</option>
                    <option value="OK">Oklahoma</option>
                    <option value="OR">Oregon</option>
                    <option value="PA">Pennsylvania</option>
                    <option value="RI">Rhode Island</option>
                    <option value="SC">South Carolina</option>
                    <option value="SD">South Dakota</option>
                    <option value="TN">Tennessee</option>
                    <option value="TX">Texas</option>
                    <option value="UT">Utah</option>
                    <option value="VT">Vermont</option>
                    <option value="VA">Virginia</option>
                    <option value="WA">Washington</option>
                    <option value="WV">West Virginia</option>
                    <option value="WI">Wisconsin</option>
                    <option value="WY">Wyoming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="62701"
                    maxLength="10"
                  />
                </div>
              </div>
            </div>
            
            {/* Personal Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Social Security Number
                  </label>
                  <input
                    type="text"
                    value={formData.ssn}
                    onChange={(e) => handleInputChange('ssn', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="XXX-XX-XXXX"
                    maxLength="11"
                  />
                </div>
              </div>
            </div>
            
            {/* Additional Fields Section */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                Additional Information
              </h3>
              <div className="space-y-3 mb-4">
                <p className="text-sm text-slate-600">Add optional fields as needed:</p>
                <div className="flex flex-wrap gap-2">
                  {!showOptionalFields.barNumber && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, barNumber: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Bar Number
                    </button>
                  )}
                  {!showOptionalFields.dateOfDeath && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, dateOfDeath: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Date of Death
                    </button>
                  )}
                  {!showOptionalFields.company && (
                    <button
                      onClick={() => setShowOptionalFields(prev => ({ ...prev, company: true }))}
                      className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                    >
                      + Company
                    </button>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {showOptionalFields.barNumber && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Bar Number
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, barNumber: false }));
                          handleInputChange('barNumber', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={formData.barNumber}
                      onChange={(e) => handleInputChange('barNumber', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="12345678"
                    />
                  </div>
                )}
                
                {showOptionalFields.dateOfDeath && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Date of Death
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, dateOfDeath: false }));
                          handleInputChange('dateOfDeath', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="date"
                      value={formData.dateOfDeath}
                      onChange={(e) => handleInputChange('dateOfDeath', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                )}
                
                {showOptionalFields.company && (
                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Company
                      </label>
                      <button
                        onClick={() => {
                          setShowOptionalFields(prev => ({ ...prev, company: false }));
                          handleInputChange('company', '');
                        }}
                        className="text-xs text-slate-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="ABC Corporation"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveContact}
              disabled={!formData.firstName || !formData.lastName || !formData.phoneNumber || !formData.email || !formData.address}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ClientsView = () => {
    // If showing edit contact form, show the form
    if (showEditContactForm && selectedClient) {
      return <EditContactForm />;
    }
    
    // If a client is selected, show the full client dashboard
    if (selectedClient) {
      return <ClientDashboard />;
    }
    
    // If showing new contact form, show the form
    if (showNewContactForm) {
      return <NewContactForm />;
    }
    
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Contacts</h2>
            <p className="text-slate-600 mt-1">Manage your client and contact relationships</p>
          </div>
          <button 
            onClick={() => setShowNewContactForm(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            New Contact
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {clients.map(client => (
            <div 
              key={client.id} 
              className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedClient(client)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {client.name.split(' ').map(n => n[0]).join('')}
                </div>
                <button 
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="w-4 h-4 text-slate-600" />
                </button>
              </div>
              
              <h3 className="text-lg font-semibold text-slate-900 mb-1">{client.name}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4" />
                  {client.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4" />
                  {client.phone}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div>
                  <div className="text-2xl font-semibold text-slate-900">{client.cases}</div>
                  <div className="text-xs text-slate-600">Active Cases</div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(client.status)}`}>
                  {client.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  const ClientDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [caseFilter, setCaseFilter] = useState('all'); // 'all', 'active', 'pending', 'closed', 'pnc'
    const client = selectedClient;
    const clientCases = cases.filter(c => c.client === client.name);
    const clientPNCs = potentialCases.filter(pc => pc.contact === client.name);
    const clientDocuments = documents.filter(d => clientCases.some(c => c.id === d.caseId));
    const clientCommunications = communications.filter(c => c.clientId === client.id);
    const clientInvoices = invoices.filter(i => i.clientId === client.id);
    
    // Filter cases based on selected filter
    const getFilteredCases = () => {
      if (caseFilter === 'all') {
        return [...clientCases, ...clientPNCs];
      } else if (caseFilter === 'pnc') {
        return clientPNCs;
      } else if (caseFilter === 'active') {
        return clientCases.filter(c => c.status === 'Active');
      } else if (caseFilter === 'pending') {
        return clientCases.filter(c => c.status === 'Pending');
      } else if (caseFilter === 'closed') {
        return clientCases.filter(c => c.status === 'Closed');
      }
      return clientCases;
    };
    
    const filteredCases = getFilteredCases();
    
    const getCommunicationIcon = (type) => {
      switch(type) {
        case 'email': return <Mail className="w-4 h-4" />;
        case 'call': return <Phone className="w-4 h-4" />;
        case 'meeting': return <Users className="w-4 h-4" />;
        case 'text': return <MessageSquare className="w-4 h-4" />;
        default: return <Mail className="w-4 h-4" />;
      }
    };
    
    return (
      <div className="space-y-5">
        {/* Back Button and Header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedClient(null)}
            className="p-2 hover:bg-white rounded-lg transition-colors border border-slate-200 shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-slate-700" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Contact Dashboard</h2>
            <p className="text-slate-600 mt-1">Comprehensive contact information and activity</p>
          </div>
        </div>

        {/* Client Header Card */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8">
          <div className="flex items-start justify-between text-white">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white font-bold text-2xl border-2 border-white/30">
                {client.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-3">{client.name}</h2>
                <div className="flex items-center gap-6 text-blue-100">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{client.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{client.company}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  // Create new case with this client
                  const newCase = {
                    id: cases.length + 1,
                    title: `New Case - ${client.name}`,
                    client: client.name,
                    coClient: null,
                    contacts: [client.name],
                    relatedContacts: [],
                    opposingParty: null,
                    opposingCounsel: null,
                    type: '',
                    status: 'Active',
                    priority: 'Medium',
                    dateOpened: new Date().toISOString().split('T')[0],
                    nextAction: 'Initial case setup',
                    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    value: 0,
                    hours: 0,
                    isPotential: false
                  };
                  setCases([...cases, newCase]);
                  setActiveView('cases');
                  setSelectedClient(null);
                  setSelectedCase(newCase);
                  setShowEditCaseForm(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors font-medium"
              >
                <Plus className="w-4 h-4" />
                New Case
              </button>
              <button 
                onClick={() => {
                  // Create new PNC with this client
                  const newPNC = {
                    id: potentialCases.length + 101,
                    title: `Potential Case - ${client.name}`,
                    contact: client.name,
                    type: '',
                    intakeDate: new Date().toISOString().split('T')[0],
                    status: 'Initial Consultation',
                    priority: 'Medium',
                    estimatedValue: 0,
                    nextStep: 'Schedule consultation',
                    consultationDate: '',
                    referralSource: '',
                    notes: '',
                    opposingParty: null,
                    opposingCounsel: null,
                    isPotential: true
                  };
                  setPotentialCases([...potentialCases, newPNC]);
                  setActiveView('cases');
                  setCaseViewTab('potential');
                  setSelectedClient(null);
                  setSelectedPotentialCase(newPNC);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors font-medium"
              >
                <Plus className="w-4 h-4" />
                New PNC
              </button>
              <button 
                onClick={() => setShowEditContactForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors font-medium backdrop-blur-sm"
              >
                <Edit2 className="w-4 h-4" />
                Edit Contact
              </button>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-5">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <div className="text-3xl font-bold text-slate-900">{clientCases.length + clientPNCs.length}</div>
              {clientPNCs.length > 0 && (
                <div className="text-sm text-slate-500">
                  ({clientCases.length} + {clientPNCs.length} PNC)
                </div>
              )}
            </div>
            <div className="text-sm text-slate-600 mt-1">Total Cases</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-emerald-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-emerald-600">${client.totalPaid.toLocaleString()}</div>
            <div className="text-sm text-slate-600 mt-1">Total Paid</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-amber-50 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-amber-600">${client.outstandingBalance.toLocaleString()}</div>
            <div className="text-sm text-slate-600 mt-1">Outstanding Balance</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-slate-900">{clientDocuments.length}</div>
            <div className="text-sm text-slate-600 mt-1">Documents</div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-6">
            <div className="flex gap-1">
              {[
                { id: 'overview', label: 'Overview', icon: Home },
                { id: 'cases', label: 'Cases', icon: Briefcase },
                { id: 'billing', label: 'Billing', icon: DollarSign },
                { id: 'documents', label: 'Documents', icon: FileText },
                { id: 'communications', label: 'Communications', icon: Mail },
                { id: 'activity', label: 'Activity', icon: Clock }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-blue-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  {/* Client Information */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Client Information</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Full Address</label>
                        <div className="text-slate-900 mt-1">{client.address}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Date Added</label>
                          <div className="text-slate-900 mt-1">{client.dateAdded}</div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Last Contact</label>
                          <div className="text-slate-900 mt-1">{client.lastContact}</div>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Preferred Contact Method</label>
                        <div className="text-slate-900 mt-1">{client.preferredContact}</div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Status</label>
                        <div className="mt-1">
                          <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(client.status)}`}>
                            {client.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Billing Summary */}
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Billing Summary</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-300">
                        <span className="text-slate-600">Total Billed</span>
                        <span className="text-lg font-semibold text-slate-900">${client.totalBilled.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-300">
                        <span className="text-slate-600">Total Paid</span>
                        <span className="text-lg font-semibold text-emerald-600">${client.totalPaid.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-300">
                        <span className="text-slate-600">Outstanding Balance</span>
                        <span className="text-lg font-semibold text-amber-600">${client.outstandingBalance.toLocaleString()}</span>
                      </div>
                      <div className="pt-2">
                        <div className="text-sm text-slate-600 mb-2">Payment Rate</div>
                        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full rounded-full transition-all"
                            style={{ width: `${(client.totalPaid / client.totalBilled) * 100}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-slate-600 mt-1 text-right">
                          {((client.totalPaid / client.totalBilled) * 100).toFixed(0)}% paid
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Notes */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-900">Notes</h3>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{client.notes}</p>
                </div>
                
                {/* Recent Activity */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {clientCommunications.slice(0, 3).map(comm => (
                      <div key={comm.id} className="flex items-start gap-4 p-4 bg-white rounded-lg border border-slate-200">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                          {getCommunicationIcon(comm.type)}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-slate-900">{comm.subject}</div>
                          <div className="text-sm text-slate-600 mt-1">{comm.content}</div>
                          <div className="text-xs text-slate-500 mt-2">{comm.date} at {comm.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'cases' && (
              <div className="space-y-4">
                {/* Filter Buttons */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-sm font-medium text-slate-700 mr-2">Filter:</span>
                  <button
                    onClick={() => setCaseFilter('all')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      caseFilter === 'all'
                        ? 'bg-blue-100 text-blue-900 border-2 border-blue-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    All ({clientCases.length + clientPNCs.length})
                  </button>
                  <button
                    onClick={() => setCaseFilter('active')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      caseFilter === 'active'
                        ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Active ({clientCases.filter(c => c.status === 'Active').length})
                  </button>
                  <button
                    onClick={() => setCaseFilter('pending')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      caseFilter === 'pending'
                        ? 'bg-amber-100 text-amber-900 border-2 border-amber-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Pending ({clientCases.filter(c => c.status === 'Pending').length})
                  </button>
                  <button
                    onClick={() => setCaseFilter('closed')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      caseFilter === 'closed'
                        ? 'bg-slate-100 text-slate-900 border-2 border-slate-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    Closed ({clientCases.filter(c => c.status === 'Closed').length})
                  </button>
                  <button
                    onClick={() => setCaseFilter('pnc')}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${
                      caseFilter === 'pnc'
                        ? 'bg-purple-100 text-purple-900 border-2 border-purple-300'
                        : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    PNC ({clientPNCs.length})
                  </button>
                </div>
                
                {/* Cases List */}
                {filteredCases.length === 0 ? (
                  <div className="bg-slate-50 rounded-xl p-12 border border-slate-200 text-center">
                    <Briefcase className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No {caseFilter === 'all' ? 'cases' : caseFilter} cases found</h3>
                    <p className="text-slate-600">
                      {caseFilter === 'pnc' 
                        ? 'No potential new cases for this contact.'
                        : 'No cases match the selected filter.'}
                    </p>
                  </div>
                ) : (
                  filteredCases.map(item => {
                    const isPNC = item.isPotential;
                    return (
                      <div 
                        key={isPNC ? `pnc-${item.id}` : `case-${item.id}`}
                        className={`rounded-xl p-6 border hover:shadow-md transition-all cursor-pointer ${
                          isPNC 
                            ? 'bg-amber-50 border-amber-200' 
                            : 'bg-slate-50 border-slate-200'
                        }`}
                        onClick={() => {
                          setSelectedClient(null);
                          if (isPNC) {
                            setSelectedPotentialCase(item);
                          } else {
                            setSelectedCase(item);
                          }
                          setActiveView('cases');
                          if (isPNC) {
                            setCaseViewTab('potential');
                          }
                        }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {isPNC && (
                                <span className="text-xs px-2 py-1 bg-amber-500 text-white rounded font-semibold">
                                  PNC
                                </span>
                              )}
                              <h3 className={`text-xl font-semibold ${isPNC ? 'text-amber-900' : 'text-slate-900'} hover:text-purple-600 transition-colors`}>
                                {item.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                              {isPNC ? (
                                <>
                                  <span className="text-xs px-3 py-1 rounded-full border font-medium bg-amber-100 text-amber-700 border-amber-200">
                                    {item.status}
                                  </span>
                                  <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(item.priority)}`}>
                                    {item.priority}
                                  </span>
                                  <span className={`text-sm ${isPNC ? 'text-amber-700' : 'text-slate-600'}`}>
                                    {item.type}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(item.status)}`}>
                                    {item.status}
                                  </span>
                                  <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getPriorityColor(item.priority)}`}>
                                    {item.priority}
                                  </span>
                                  <span className="text-sm text-slate-600">{item.type}</span>
                                </>
                              )}
                            </div>
                          </div>
                          <button className={`p-2 rounded-lg transition-colors ${isPNC ? 'hover:bg-amber-200' : 'hover:bg-slate-200'}`}>
                            <ChevronRight className={`w-5 h-5 ${isPNC ? 'text-amber-700' : 'text-slate-600'}`} />
                          </button>
                        </div>
                        
                        <div className={`grid grid-cols-4 gap-4 pt-4 border-t ${isPNC ? 'border-amber-300' : 'border-slate-300'}`}>
                          {isPNC ? (
                            <>
                              <div>
                                <div className={`text-sm mb-1 ${isPNC ? 'text-amber-700' : 'text-slate-600'}`}>Intake Date</div>
                                <div className={`font-medium ${isPNC ? 'text-amber-900' : 'text-slate-900'}`}>{item.intakeDate}</div>
                              </div>
                              <div>
                                <div className={`text-sm mb-1 ${isPNC ? 'text-amber-700' : 'text-slate-600'}`}>Est. Value</div>
                                <div className={`font-medium ${isPNC ? 'text-amber-900' : 'text-slate-900'}`}>${item.estimatedValue.toLocaleString()}</div>
                              </div>
                              <div>
                                <div className={`text-sm mb-1 ${isPNC ? 'text-amber-700' : 'text-slate-600'}`}>Consultation</div>
                                <div className={`font-medium ${isPNC ? 'text-amber-900' : 'text-slate-900'}`}>{item.consultationDate || 'Not scheduled'}</div>
                              </div>
                              <div>
                                <div className={`text-sm mb-1 ${isPNC ? 'text-amber-700' : 'text-slate-600'}`}>Next Step</div>
                                <div className={`font-medium text-sm ${isPNC ? 'text-amber-900' : 'text-slate-900'}`}>{item.nextStep}</div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div>
                                <div className="text-sm text-slate-600 mb-1">Opened</div>
                                <div className="font-medium text-slate-900">{item.dateOpened}</div>
                              </div>
                              <div>
                                <div className="text-sm text-slate-600 mb-1">Case Value</div>
                                <div className="font-medium text-slate-900">${item.value.toLocaleString()}</div>
                              </div>
                              <div>
                                <div className="text-sm text-slate-600 mb-1">Hours Billed</div>
                                <div className="font-medium text-slate-900">{item.hours} hrs</div>
                              </div>
                              <div>
                                <div className="text-sm text-slate-600 mb-1">Next Action</div>
                                <div className="font-medium text-slate-900 text-sm">{item.nextAction}</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
            
            {activeTab === 'billing' && (
              <div className="space-y-6">
                {/* Billing Summary Cards */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-sm font-medium text-emerald-900">Paid Invoices</div>
                    </div>
                    <div className="text-3xl font-bold text-emerald-900">${client.totalPaid.toLocaleString()}</div>
                    <div className="text-sm text-emerald-700 mt-1">{clientInvoices.filter(i => i.status === 'Paid').length} invoices</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-sm font-medium text-amber-900">Pending</div>
                    </div>
                    <div className="text-3xl font-bold text-amber-900">
                      ${clientInvoices.filter(i => i.status === 'Pending').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-amber-700 mt-1">{clientInvoices.filter(i => i.status === 'Pending').length} invoices</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                        <AlertCircle className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-sm font-medium text-red-900">Overdue</div>
                    </div>
                    <div className="text-3xl font-bold text-red-900">
                      ${clientInvoices.filter(i => i.status === 'Overdue').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-red-700 mt-1">{clientInvoices.filter(i => i.status === 'Overdue').length} invoices</div>
                  </div>
                </div>
                
                {/* Invoices List */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900">Invoice History</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Invoice #</th>
                          <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Date</th>
                          <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Due Date</th>
                          <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Amount</th>
                          <th className="text-left px-6 py-3 text-sm font-semibold text-slate-700">Status</th>
                          <th className="text-right px-6 py-3 text-sm font-semibold text-slate-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {clientInvoices.map(invoice => (
                          <tr key={invoice.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900">{invoice.number}</td>
                            <td className="px-6 py-4 text-slate-700">{invoice.date}</td>
                            <td className="px-6 py-4 text-slate-700">{invoice.dueDate}</td>
                            <td className="px-6 py-4 font-semibold text-slate-900">${invoice.amount.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getInvoiceStatusColor(invoice.status)}`}>
                                {invoice.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                  <Eye className="w-4 h-4 text-slate-600" />
                                </button>
                                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                  <Download className="w-4 h-4 text-slate-600" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'documents' && (
              <div className="space-y-4">
                {clientDocuments.length > 0 ? (
                  clientDocuments.map(doc => {
                    const docCase = cases.find(c => c.id === doc.caseId);
                    return (
                      <div key={doc.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-xl border border-slate-200 hover:shadow-md transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                            <FileText className="w-7 h-7 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 text-lg">{doc.name}</div>
                            <div className="text-sm text-slate-600 mt-1">{docCase?.title}</div>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-xs px-2 py-1 bg-slate-200 text-slate-700 rounded font-medium">{doc.type}</span>
                              <span className="text-xs text-slate-500">{doc.size}</span>
                              <span className="text-xs text-slate-500">Uploaded {doc.uploadDate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                            <Eye className="w-5 h-5 text-slate-600" />
                          </button>
                          <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                            <Download className="w-5 h-5 text-slate-600" />
                          </button>
                          <button className="p-3 hover:bg-slate-200 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-slate-600" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No documents available for this client</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'communications' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      All
                    </button>
                    <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                      Email
                    </button>
                    <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                      Calls
                    </button>
                    <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                      Meetings
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    <Plus className="w-4 h-4" />
                    New Communication
                  </button>
                </div>
                
                {clientCommunications.map(comm => (
                  <div key={comm.id} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        comm.type === 'email' ? 'bg-blue-100 text-blue-600' :
                        comm.type === 'call' ? 'bg-emerald-100 text-emerald-600' :
                        comm.type === 'meeting' ? 'bg-purple-100 text-purple-600' :
                        'bg-amber-100 text-amber-600'
                      }`}>
                        {getCommunicationIcon(comm.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-900 text-lg">{comm.subject}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs px-2 py-1 bg-slate-200 text-slate-700 rounded font-medium capitalize">{comm.type}</span>
                              <span className="text-sm text-slate-600">{comm.date} at {comm.time}</span>
                            </div>
                          </div>
                          <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4 text-slate-600" />
                          </button>
                        </div>
                        <p className="text-slate-700 leading-relaxed mt-3">{comm.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'activity' && (
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                <div className="space-y-6">
                  {[
                    { date: '2024-12-22', time: '11:00 AM', type: 'meeting', title: 'Contract negotiation meeting', description: 'Discussed terms and key amendments with client', icon: Users, color: 'purple' },
                    { date: '2024-12-20', time: '10:30 AM', type: 'email', title: 'Deposition scheduled', description: 'Sent email notification about upcoming deposition', icon: Mail, color: 'blue' },
                    { date: '2024-12-18', time: '3:15 PM', type: 'document', title: 'Estate documents sent', description: 'Draft estate planning documents sent for review', icon: FileText, color: 'emerald' },
                    { date: '2024-12-15', time: '2:00 PM', type: 'call', title: 'Phone consultation', description: '45-minute call discussing settlement options', icon: Phone, color: 'emerald' },
                    { date: '2024-12-10', time: '9:00 AM', type: 'invoice', title: 'Invoice sent', description: 'Invoice INV-2024-010 for $2,500 sent to client', icon: DollarSign, color: 'amber' },
                    { date: '2024-11-20', time: '1:30 PM', type: 'case', title: 'New case opened', description: 'Martinez Family Law case file created', icon: Briefcase, color: 'blue' }
                  ].map((activity, index) => (
                    <div key={index} className="relative pl-16">
                      <div className={`absolute left-3 w-6 h-6 rounded-full flex items-center justify-center bg-${activity.color}-100 border-4 border-white`}>
                        <activity.icon className={`w-3 h-3 text-${activity.color}-600`} />
                      </div>
                      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                            <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 bg-${activity.color}-100 text-${activity.color}-700 rounded font-medium capitalize`}>
                            {activity.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
                          <Clock className="w-3 h-3" />
                          {activity.date} at {activity.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const DocumentsView = () => {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Documents</h2>
            <p className="text-slate-600 mt-1">All case documents and files</p>
          </div>
          <button 
            onClick={() => setShowModal('uploadDoc')}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search documents..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="p-4 space-y-2">
            {documents.map(doc => {
              const docCase = cases.find(c => c.id === doc.caseId);
              return (
                <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{doc.name}</div>
                      <div className="text-sm text-slate-600">{docCase?.title} • {doc.type}</div>
                      <div className="text-xs text-slate-500 mt-1">Uploaded {doc.uploadDate} • {doc.size}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-slate-600" />
                    </button>
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-slate-600" />
                    </button>
                    <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const CalendarView = () => {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Calendar</h2>
            <p className="text-slate-600 mt-1">Schedule and track important dates</p>
          </div>
          <button 
            onClick={() => setShowModal('newEvent')}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            New Event
          </button>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">December 2024</h3>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-semibold text-slate-700 py-2">{day}</div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 6 + 1;
                const isToday = day === 23;
                const hasEvent = [28].includes(day);
                return (
                  <div key={i} className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm transition-colors ${
                    day < 1 || day > 31 ? 'text-slate-300' : 
                    isToday ? 'bg-blue-600 text-white font-semibold' :
                    hasEvent ? 'bg-blue-50 text-blue-900 font-medium hover:bg-blue-100' :
                    'hover:bg-slate-50 cursor-pointer'
                  }`}>
                    {day > 0 && day <= 31 && day}
                    {hasEvent && day > 0 && day <= 31 && <div className="w-1 h-1 bg-blue-600 rounded-full mt-1"></div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {events.map(event => {
                const eventCase = cases.find(c => c.id === event.caseId);
                return (
                  <div key={event.id} className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-sm font-semibold text-slate-900">{event.title}</div>
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">{event.type}</span>
                    </div>
                    <div className="text-sm text-slate-600 mb-1">{eventCase?.title}</div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {event.date}
                      <Clock className="w-3 h-3 ml-2" />
                      {event.time}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderView = () => {
    switch(activeView) {
      case 'dashboard': return <DashboardView />;
      case 'cases': return <CasesView />;
      case 'clients': return <ClientsView />;
      case 'documents': return <DocumentsView />;
      case 'calendar': return <CalendarView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">CaseFlow</span>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  setShowSearchResults(e.target.value.length > 0);
                }}
                onFocus={() => setShowSearchResults(globalSearch.length > 0)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
              />
              
              {/* Search Results Dropdown */}
              {showSearchResults && globalSearch && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-2xl border border-slate-200 max-h-96 overflow-y-auto z-50">
                  {(() => {
                    const searchLower = globalSearch.toLowerCase();
                    const matchingContacts = clients.filter(c => 
                      c.name.toLowerCase().includes(searchLower) ||
                      c.email.toLowerCase().includes(searchLower) ||
                      c.company.toLowerCase().includes(searchLower)
                    );
                    const matchingCases = cases.filter(c =>
                      c.title.toLowerCase().includes(searchLower) ||
                      c.type.toLowerCase().includes(searchLower) ||
                      c.client.toLowerCase().includes(searchLower)
                    );
                    const matchingPNCs = potentialCases.filter(pc =>
                      pc.title.toLowerCase().includes(searchLower) ||
                      pc.type.toLowerCase().includes(searchLower) ||
                      pc.contact.toLowerCase().includes(searchLower)
                    );
                    
                    const hasResults = matchingContacts.length > 0 || matchingCases.length > 0 || matchingPNCs.length > 0;
                    
                    if (!hasResults) {
                      return (
                        <div className="p-6 text-center text-slate-600">
                          <Search className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                          <p className="text-sm">No results found</p>
                        </div>
                      );
                    }
                    
                    return (
                      <div className="py-2">
                        {/* Contacts Section */}
                        {matchingContacts.length > 0 && (
                          <div>
                            <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 uppercase">
                              Contacts ({matchingContacts.length})
                            </div>
                            {matchingContacts.slice(0, 5).map(contact => (
                              <button
                                key={contact.id}
                                onClick={() => {
                                  setSelectedClient(contact);
                                  setActiveView('clients');
                                  setGlobalSearch('');
                                  setShowSearchResults(false);
                                }}
                                className="w-full px-3 py-2 hover:bg-slate-50 transition-colors text-left flex items-center gap-2"
                              >
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                                  {contact.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-sm text-slate-900 truncate">{contact.name}</div>
                                  <div className="text-xs text-slate-600 truncate">{contact.email}</div>
                                </div>
                                <Users className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                              </button>
                            ))}
                          </div>
                        )}
                        
                        {/* Cases Section */}
                        {matchingCases.length > 0 && (
                          <div className={matchingContacts.length > 0 ? 'mt-1 pt-1 border-t border-slate-200' : ''}>
                            <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 uppercase">
                              Cases ({matchingCases.length})
                            </div>
                            {matchingCases.slice(0, 5).map(caseItem => (
                              <button
                                key={caseItem.id}
                                onClick={() => {
                                  setSelectedCase(caseItem);
                                  setActiveView('cases');
                                  setGlobalSearch('');
                                  setShowSearchResults(false);
                                }}
                                className="w-full px-3 py-2 hover:bg-slate-50 transition-colors text-left"
                              >
                                <div className="flex items-center gap-2">
                                  <Briefcase className="w-4 h-4 text-purple-600 flex-shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium text-sm text-slate-900 truncate">{caseItem.title}</div>
                                    <div className="text-xs text-slate-600 truncate">{caseItem.type} • {caseItem.client}</div>
                                  </div>
                                  <span className={`text-xs px-1.5 py-0.5 rounded flex-shrink-0 ${
                                    caseItem.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                                    caseItem.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                    'bg-slate-100 text-slate-700'
                                  }`}>
                                    {caseItem.status}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                        
                        {/* PNCs Section */}
                        {matchingPNCs.length > 0 && (
                          <div className={(matchingContacts.length > 0 || matchingCases.length > 0) ? 'mt-1 pt-1 border-t border-slate-200' : ''}>
                            <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 uppercase">
                              Potential New Cases ({matchingPNCs.length})
                            </div>
                            {matchingPNCs.slice(0, 5).map(pnc => (
                              <button
                                key={pnc.id}
                                onClick={() => {
                                  setSelectedPotentialCase(pnc);
                                  setActiveView('cases');
                                  setCaseViewTab('potential');
                                  setGlobalSearch('');
                                  setShowSearchResults(false);
                                }}
                                className="w-full px-3 py-2 hover:bg-amber-50 transition-colors text-left"
                              >
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-amber-600 flex-shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium text-sm text-slate-900 truncate">{pnc.title}</div>
                                    <div className="text-xs text-slate-600 truncate">{pnc.type} • {pnc.contact}</div>
                                  </div>
                                  <span className="text-xs px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 flex-shrink-0">
                                    PNC
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
            
            <nav className="flex items-center gap-1">
              {[
                { id: 'dashboard', icon: Home, label: 'Dashboard' },
                { id: 'cases', icon: Briefcase, label: 'Cases' },
                { id: 'clients', icon: Users, label: 'Contacts' },
                { id: 'documents', icon: FileText, label: 'Documents' },
                { id: 'calendar', icon: Calendar, label: 'Calendar' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    // Reset selected items when navigating
                    if (item.id === 'cases') {
                      setSelectedCase(null);
                      setSelectedPotentialCase(null);
                    } else if (item.id === 'clients') {
                      setSelectedClient(null);
                      setShowNewContactForm(false);
                    }
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
                    activeView === item.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer">
              JD
            </div>
          </div>
        </div>
      </header>
      
      {/* Click outside to close search results */}
      {showSearchResults && (
        <div 
          className="fixed inset-0 z-30" 
          onClick={() => setShowSearchResults(false)}
        />
      )}

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-8 py-8">
        {renderView()}
      </main>

      {/* Modals */}
      {showModal === 'newCase' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={() => setShowModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">New Case</h2>
              <button onClick={() => setShowModal(null)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Case Title</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Enter case title..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Client</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>Select client...</option>
                    {clients.map(c => <option key={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Case Type</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>Personal Injury</option>
                    <option>Business Law</option>
                    <option>Family Law</option>
                    <option>Estate Planning</option>
                    <option>Real Estate</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                  <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Estimated Value</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="$0" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea rows="4" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Case details..."></textarea>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Create Case
              </button>
              <button onClick={() => setShowModal(null)} className="flex-1 px-6 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}