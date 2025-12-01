// dashboard/page.tsx
'use client'

import { useState } from 'react'
import ModuleCard from './components/ModuleCard'
import PaperCard from './components/PaperCard'
import JobCard from './components/JobCard'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Modal from '../components/Modal'
import LoadingSpinner from '../components/LoadingSpinner'
import styles from './styles.module.css'

const modules = [
  {
    id: 1,
    title: 'Research OS',
    description: 'Organize papers, notes, and references with intelligent categorization',
    icon: '📚',
    color: 'bg-blue-50 border-blue-200'
  },
  {
    id: 2,
    title: 'Memory Vault',
    description: 'Store and retrieve research insights with semantic search',
    icon: '🧠',
    color: 'bg-purple-50 border-purple-200'
  },
  {
    id: 3,
    title: 'Career Mentor',
    description: 'Get personalized guidance for academic career progression',
    icon: '🎓',
    color: 'bg-green-50 border-green-200'
  },
  {
    id: 4,
    title: 'Web Automation',
    description: 'Automate research workflows and data collection tasks',
    icon: '⚡',
    color: 'bg-amber-50 border-amber-200'
  }
]

const papers = [
  {
    id: 1,
    title: 'Attention Is All You Need',
    authors: 'Vaswani et al.',
    venue: 'NeurIPS 2017',
    citations: 95847,
    summary: 'Introduced the Transformer architecture revolutionizing NLP'
  },
  {
    id: 2,
    title: 'BERT: Pre-training of Deep Bidirectional Transformers',
    authors: 'Devlin et al.',
    venue: 'NAACL 2019',
    citations: 72394,
    summary: 'Bidirectional training method for language representations'
  },
  {
    id: 3,
    title: 'Generative Adversarial Networks',
    authors: 'Goodfellow et al.',
    venue: 'NeurIPS 2014',
    citations: 68429,
    summary: 'Framework for training generative models through adversarial process'
  },
  {
    id: 4,
    title: 'Deep Residual Learning for Image Recognition',
    authors: 'He et al.',
    venue: 'CVPR 2016',
    citations: 156392,
    summary: 'Introduced residual networks enabling deeper neural architectures'
  },
  {
    id: 5,
    title: 'Neural Ordinary Differential Equations',
    authors: 'Chen et al.',
    venue: 'NeurIPS 2018',
    citations: 4821,
    summary: 'Continuous-depth models using ODE solvers for neural networks'
  },
  {
    id: 6,
    title: 'Dropout: A Simple Way to Prevent Neural Networks from Overfitting',
    authors: 'Srivastava et al.',
    venue: 'JMLR 2014',
    citations: 42876,
    summary: 'Regularization technique preventing co-adaptation of features'
  }
]

const jobs = [
  {
    id: 1,
    title: 'Research Scientist - ML',
    company: 'DeepMind',
    location: 'London, UK',
    type: 'Full-time',
    posted: '2 days ago'
  },
  {
    id: 2,
    title: 'Postdoctoral Researcher',
    company: 'Stanford University',
    location: 'Stanford, CA',
    type: 'Academic',
    posted: '5 days ago'
  },
  {
    id: 3,
    title: 'Applied Scientist',
    company: 'OpenAI',
    location: 'San Francisco, CA',
    type: 'Full-time',
    posted: '1 week ago'
  },
  {
    id: 4,
    title: 'PhD Position - NLP',
    company: 'MIT CSAIL',
    location: 'Cambridge, MA',
    type: 'Academic',
    posted: '3 days ago'
  },
  {
    id: 5,
    title: 'Research Engineer',
    company: 'Anthropic',
    location: 'Remote',
    type: 'Full-time',
    posted: '4 days ago'
  },
  {
    id: 6,
    title: 'Assistant Professor',
    company: 'Princeton University',
    location: 'Princeton, NJ',
    type: 'Tenure-track',
    posted: '2 weeks ago'
  }
]

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleExportData = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsModalOpen(true)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 flex flex-col">
          <div className={styles.container}>
            <header className={styles.header}>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-light tracking-tight text-slate-900">
                    Scholar-Sphere Dashboard
                  </h1>
                  <p className="text-slate-600 mt-2">Your academic research command center</p>
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" size="md">
                    <span className="flex items-center space-x-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <span>New Research</span>
                    </span>
                  </Button>
                  <Button variant="primary" size="md" onClick={handleExportData}>
                    <span className="flex items-center space-x-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <span>Export Data</span>
                    </span>
                  </Button>
                </div>
              </div>
            </header>

            {isLoading ? (
              <LoadingSpinner size="lg" color="blue" centered />
            ) : (
              <>
                <section className={styles.section}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-light text-slate-800">Research Modules</h2>
                    <Button variant="secondary" size="sm">View All</Button>
                  </div>
                  <div className={styles.moduleGrid}>
                    {modules.map(module => (
                      <ModuleCard key={module.id} {...module} />
                    ))}
                  </div>
                </section>

                <section className={styles.section}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-light text-slate-800">Recent Research Papers</h2>
                    <Button variant="outline" size="sm">Browse Library</Button>
                  </div>
                  <div className={styles.paperGrid}>
                    {papers.map(paper => (
                      <PaperCard key={paper.id} {...paper} />
                    ))}
                  </div>
                </section>

                <section className={styles.section}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-light text-slate-800">Recommended Jobs & Roles</h2>
                    <Button variant="outline" size="sm">More Opportunities</Button>
                  </div>
                  <div className={styles.jobGrid}>
                    {jobs.map(job => (
                      <JobCard key={job.id} {...job} />
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
          
          <Footer />
        </main>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Export Complete"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-slate-700">Your research data has been successfully prepared for export.</p>
          <div className="bg-slate-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Papers:</span>
              <span className="font-medium text-slate-900">127 items</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Notes:</span>
              <span className="font-medium text-slate-900">345 items</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">References:</span>
              <span className="font-medium text-slate-900">892 items</span>
            </div>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button variant="primary" size="md" className="flex-1">
              Download ZIP
            </Button>
            <Button variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}