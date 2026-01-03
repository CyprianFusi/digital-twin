/**
 * This is the main page for the AI Digital Twin application.
 * It is the entry point for the application.
 * It renders the Twin component.
 */

import Twin from '@/components/twin';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
            AI Digital Twin for Cyprian Fusi
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Ask me anything about AI deployment!
          </p>

          <div className="h-[600px]">
            <Twin />
          </div>
        </div>
      </div>
       {/* Footer */}
       <footer className="mt-20 bg-white/50 backdrop-blur-sm border-t border-gray-200">
              <div className="max-w-6xl mx-auto px-6 py-8">
                  <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                      <div className="flex items-center space-x-2">
                          <span className="text-2xl">🤖</span>
                          <span className="text-gray-600 font-medium">AI Digital Twin</span>
                          <span className="text-sm text-gray-500 text-center">&#169; Binati AInalytics, {new Date().getFullYear()}</span>
                      </div>
                      <div className="text-sm text-gray-500 text-center md:text-right">
                          <p>Powered by OpenAI, FastAPI, and Next.js</p>
                          <p className="text-xs mt-1">AI Digital Twin for Cyprian Fusi</p>
                      </div>
                  </div>
              </div>
        </footer>
    </main>
  );
}