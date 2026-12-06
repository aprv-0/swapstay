import { ShieldCheck, FileText, Users, Home, AlertCircle } from 'lucide-react'

function Terms() {
  const sections = [
    {
      icon: <FileText size={21} />,
      title: '1. Acceptance of Terms',
      content:
        'By accessing or using SwapStay, you agree to follow these Terms & Conditions. If you do not agree with any part of these terms, please do not use the platform.',
    },
    {
      icon: <Users size={21} />,
      title: '2. User Registration',
      content:
        'Users are responsible for providing accurate information during registration and keeping their login credentials secure. You are responsible for activities carried out through your account.',
    },
    {
      icon: <Home size={21} />,
      title: '3. Property Listings',
      content:
        'Users who list PGs, flats or other accommodation must provide genuine and accurate details, including rent, location, availability and property information. You must have permission to share the listing.',
    },
    {
      icon: <ShieldCheck size={21} />,
      title: '4. Accuracy and Verification',
      content:
        'SwapStay provides a platform to discover accommodation. Users should independently verify property details, ownership or authorization, rent, safety and availability before making any payment or agreement.',
    },
    {
      icon: <AlertCircle size={21} />,
      title: '5. Prohibited Activities',
      content:
        'Users must not post misleading listings, impersonate others, share fraudulent information, harass other users or use the platform for unlawful activities.',
    },
    {
      icon: <FileText size={21} />,
      title: '6. Reporting and Removal',
      content:
        'Users can report suspicious or inappropriate listings. SwapStay may review reported content and remove listings or restrict accounts that violate these terms.',
    },
    {
      icon: <ShieldCheck size={21} />,
      title: '7. Limitation of Responsibility',
      content:
        'SwapStay helps users discover and connect regarding accommodation. Users are responsible for verifying listings and making their own decisions. The platform does not guarantee the accuracy, availability or condition of any property.',
    },
    {
      icon: <Users size={21} />,
      title: '8. Changes to These Terms',
      content:
        'SwapStay may update these Terms & Conditions when necessary. Updated terms will be published on this page. Continued use of the platform after changes means you accept the updated terms.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf8] px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-14 h-14 bg-[#eaf3ec] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FileText size={28} className="text-green-700" />
          </div>
          <p className="text-green-700 font-semibold tracking-widest text-sm mb-3">
            LEGAL INFORMATION
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Terms &amp; Conditions</h1>
          <p className="text-gray-500 mt-4">
            Please read these terms carefully before using SwapStay.
          </p>
        </div>

        <div className="bg-[#eaf3ec] rounded-2xl p-6 md:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Welcome to SwapStay!</h2>
          <p className="text-gray-600 leading-relaxed">
            These terms explain the basic rules for using SwapStay, a platform designed to help
            students discover accommodation and connect with people offering or seeking a place to
            stay.
          </p>
        </div>

        <div className="space-y-5">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[#eaf3ec] text-green-700 p-3 rounded-xl">{section.icon}</div>
                <h2 className="text-lg md:text-xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Terms
