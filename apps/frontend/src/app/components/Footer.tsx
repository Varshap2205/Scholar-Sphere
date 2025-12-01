// components/Footer.tsx
export default function Footer() {
    return (
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-8">
              <span className="text-xl font-light text-slate-900">ScholarSphere</span>
              <div className="hidden md:flex space-x-6 text-sm text-slate-600">
                <a href="#" className="hover:text-slate-900 transition">About</a>
                <a href="#" className="hover:text-slate-900 transition">Documentation</a>
                <a href="#" className="hover:text-slate-900 transition">Privacy</a>
                <a href="#" className="hover:text-slate-900 transition">Terms</a>
              </div>
            </div>
            <p className="text-sm text-slate-600">© 2025 ScholarSphere. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )
  }