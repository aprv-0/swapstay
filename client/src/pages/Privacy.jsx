import { ShieldCheck, User, Database, Lock, FileText, Share2, Eye } from 'lucide-react'

function Privacy() {
  const sections = [
    {
      icon: <User size={21} />,
      title: '1. Information We Collect',
      content:
        'SwapStay may collect information such as your name, email address, account details and information you provide while creating property listings or contacting other users.',
    },
    {
      icon: <Database size={21} />,
      title: '2. How We Use Your Information',
      content:
        'Information may be used to create and manage user accounts, display property listings, facilitate communication between users, improve platform functionality and respond to support requests.',
    },
    {
      icon: <FileText size={21} />,
      title: '3. Property Listing Information',
      content:
        'Details submitted with property listings may be displayed publicly so that other users can discover available accommodation. Avoid including private or sensitive information in public listing descriptions.',
    },
    {
      icon: <Share2 size={21} />,
      title: '4. Information Sharing',
      content:
        'Information may be visible to other users when necessary for platform features, such as displaying listings or enabling users to connect. SwapStay should not sell personal information to third parties.',
    },
    {
      icon: <Lock size={21} />,
      title: '5. Data Security',
      content:
        'We aim to use appropriate safeguards to protect user information. However, no online platform can guarantee absolute security. Users should keep their passwords confidential and report suspicious activity.',
    },
    {
      icon: <Eye size={21} />,
      title: '6. Cookies and Usage Data',
      content:
        'SwapStay may use basic technical information, such as browser and usage data, to understand how the platform is used and improve the user experience.',
    },
    {
      icon: <User size={21} />,
      title: '7. Your Privacy Choices',
      content:
        'Users may contact the SwapStay team to request information about their personal data, correct inaccurate details or request account deletion.',
    },
    {
      icon: <ShieldCheck size={21} />,
      title: '8. Updates to This Policy',
      content:
        'This Privacy Policy may be updated as SwapStay develops. Any revised version will be published on this page.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf8] px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-14 h-14 bg-[#eaf3ec] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <ShieldCheck size={28} className="text-green-700" />
          </div>
          <p className="text-green-700 font-semibold tracking-widest text-sm mb-3">
            YOUR PRIVACY MATTERS
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-500 mt-4">Learn how SwapStay handles your information.</p>
        </div>

        <div className="bg-[#eaf3ec] rounded-2xl p-6 md:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Your trust matters to us.</h2>
          <p className="text-gray-600 leading-relaxed">
            This Privacy Policy explains what information may be collected when you use SwapStay,
            how it may be used and the choices you have regarding your information.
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

export default Privacy
