import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">
              © Academics at Risk e.V. {new Date().getFullYear()}. All Rights Reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <Link 
              href="https://www.youtube.com/@Academics_At_Risk_e.V." 
              target="_blank"
              className="text-gray-400 hover:text-white transition-colors"
            >
              YouTube
            </Link>
            <Link 
              href="https://twitter.com/AcademicsR" 
              target="_blank"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Twitter
            </Link>
            <Link 
              href="https://www.linkedin.com/company/academics-at-risk-e-v" 
              target="_blank"
              className="text-gray-400 hover:text-white transition-colors"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
