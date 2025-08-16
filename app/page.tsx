import { CheckCircle, X, Camera, Mic, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AssessmentPage() {
  const compatibilityChecks = [
    { label: "Operating System", value: "Windows", status: "compatible" },
    { label: "Browser", value: "Chrome", status: "incompatible" },
    { label: "Browser Version", value: "135.0.0.0 Safari/537.36", status: "compatible" },
    { label: "Screen Resolution", value: "1600×1000", status: "compatible" },
    { label: "Exam Server Connectivity", value: "18.01 Mbps", status: "compatible" },
    { label: "Server Status", value: "200 Ok", status: "compatible" },
    { label: "Javascript", value: "Enabled", status: "compatible" },
    { label: "Microphone", value: "Enabled", status: "compatible" },
    { label: "Microphone", value: "Enabled", status: "compatible" },
  ]

  return (
    <div className="min-h-screen bg-slate-700">
      {/* Header */}
      <header className="bg-slate-900 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-8 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-white font-semibold text-sm tracking-wide">WORLD OF INTERNS</span>
            </div>
            <nav className="flex space-x-8 ml-4">
              <a href="#" className="text-white hover:text-gray-300 text-sm font-medium">
                Home
              </a>
              <a href="#" className="text-white hover:text-gray-300 text-sm font-medium">
                Dashboard
              </a>
              <a href="#" className="text-white hover:text-gray-300 text-sm font-medium">
                Jobs
              </a>
              <a href="#" className="text-white hover:text-gray-300 text-sm font-medium">
                Message
              </a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Bell className="w-5 h-5 text-white" />
            <div className="flex items-center space-x-2">
              <img src="/professional-headshot.png" alt="Profile" className="w-8 h-8 rounded-full object-cover" />
              <span className="text-white text-sm font-medium">Profile</span>
            </div>
          </div>
        </div>
      </header>

      {/* Success Banner */}
      <div className="bg-green-700 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CheckCircle className="w-5 h-5 text-white" />
          <span className="text-white text-sm">
            Your system is fully compatible with our software, you can take exams anytime
          </span>
        </div>
        <button className="text-white hover:text-gray-300">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8">
        <h1 className="text-white text-3xl font-normal mb-2">Check your system compatibility</h1>
        <p className="text-gray-400 mb-8 text-sm">
          To ensure uninterrupted exam delivery, please check your system compatibility and proximity to our exam
          server.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-slate-800 rounded-lg overflow-hidden">
              {compatibilityChecks.map((check, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 items-center px-6 py-4 border-b border-slate-700 last:border-b-0"
                >
                  <span className="text-gray-300 font-medium col-span-4">{check.label}</span>
                  <span className="text-gray-400 col-span-4 text-center">{check.value}</span>
                  <div className="flex items-center justify-end space-x-2 col-span-4">
                    {check.status === "compatible" ? (
                      <>
                        <span className="text-green-400 text-sm font-medium">Compatible</span>
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </>
                    ) : (
                      <div className="flex items-center space-x-2 relative group">
                        <span className="text-red-400 text-sm font-medium">Incompatible</span>
                        <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                          <X className="w-3 h-3 text-white" />
                        </div>
                        <div className="absolute right-0 top-8 bg-slate-900 text-white text-xs px-3 py-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                          To fix the issue contact us!
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800 rounded-lg p-8 aspect-video flex items-center justify-center">
              <Camera className="w-20 h-20 text-gray-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mic className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">Allowed Microphone</span>
              </div>
              <div className="flex items-center space-x-3">
                <Camera className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">Allowed Camera</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mt-12">
          <Button
            variant="outline"
            className="bg-transparent border-gray-500 text-white hover:bg-slate-700 px-8 py-2 text-sm font-medium"
          >
            Re-Check
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2 text-sm font-medium">
            Continue to Exam
          </Button>
        </div>
      </div>
    </div>
  )
}
