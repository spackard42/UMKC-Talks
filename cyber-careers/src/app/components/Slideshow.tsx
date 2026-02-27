import { useState } from 'react';
import { ChevronLeft, ChevronRight, Shield, Lock, Search, Code, Users, Brain, TrendingUp, BookOpen, Target, AlertTriangle, FileSearch, Settings, Award, ImageIcon } from 'lucide-react';
import { Button } from './ui/button';

function PlaceholderImage({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-100 text-gray-400 ${className}`}>
      <ImageIcon className="w-10 h-10 mb-2" />
      <span className="text-sm font-medium text-center px-2">{label}</span>
    </div>
  );
}

interface Slide {
  id: number;
  content: JSX.Element;
}

export function Slideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center px-8">
          <img src="/title.jpeg" alt="Careers in Cybersecurity" />
          <h1 className="text-6xl mb-6">Careers in Cybersecurity</h1>
          <p className="text-2xl text-gray-600">Protecting the Digital World</p>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Lock className="w-12 h-12 text-blue-600" />
            <h2 className="text-5xl">What is Cybersecurity?</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p>
              Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.
            </p>
            <ul className="list-disc list-inside space-y-4 ml-4">
              <li>Protecting sensitive data and information</li>
              <li>Preventing unauthorized access to systems</li>
              <li>Detecting and responding to security incidents</li>
              <li>Ensuring business continuity and compliance</li>
            </ul>
            <img src='what-is-cybersec.jpeg' className="mx-auto" />
            <div className="mt-4 p-6 bg-blue-50 rounded-lg">
              <p className="text-lg">
                <strong>Industry Growth:</strong> The cybersecurity industry is projected to grow to $500+ billion by 2030, with millions of unfilled positions worldwide.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Search className="w-12 h-12 text-green-600" />
            <h2 className="text-5xl">Security Analyst</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">The Front Line of Defense</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-green-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Monitor security systems and networks</li>
                  <li>Analyze security alerts and logs</li>
                  <li>Investigate potential security incidents</li>
                  <li>Create security reports and documentation</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-green-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Network security fundamentals</li>
                  <li>SIEM tools (Splunk, QRadar)</li>
                  <li>Threat intelligence analysis</li>
                  <li>Problem-solving abilities</li>
                </ul>
              </div>
            </div>
            <img src='sec-analyst.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <p><strong>Average Salary:</strong> $75,000 - $110,000 per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Target className="w-12 h-12 text-red-600" />
            <h2 className="text-5xl">Penetration Tester</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">Ethical Hacker - Breaking to Protect</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-red-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Simulate cyber attacks on systems</li>
                  <li>Identify security vulnerabilities</li>
                  <li>Test security controls and defenses</li>
                  <li>Provide remediation recommendations</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-red-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Programming (Python, Bash, etc.)</li>
                  <li>Penetration testing tools (Metasploit, Burp Suite)</li>
                  <li>Web application security</li>
                  <li>Creative problem-solving</li>
                </ul>
              </div>
            </div>
            <img src='/pen-tester.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-red-50 rounded-lg">
              <p><strong>Average Salary:</strong> $90,000 - $140,000 per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Code className="w-12 h-12 text-purple-600" />
            <h2 className="text-5xl">Security Engineer</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">Building Secure Systems</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-purple-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Design and implement security solutions</li>
                  <li>Configure firewalls and security tools</li>
                  <li>Develop security architectures</li>
                  <li>Automate security processes</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-purple-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Systems and network administration</li>
                  <li>Cloud security (AWS, Azure, GCP)</li>
                  <li>Security frameworks (NIST, ISO 27001)</li>
                  <li>Scripting and automation</li>
                </ul>
              </div>
            </div>
            <img src='/sec-engineer.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-purple-50 rounded-lg">
              <p><strong>Average Salary:</strong> $95,000 - $150,000 per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 6,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-12 h-12 text-orange-600" />
            <h2 className="text-5xl">Incident Responder</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">First Response to Cyber Threats</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-orange-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Respond to security incidents 24/7</li>
                  <li>Contain and mitigate threats</li>
                  <li>Perform forensic investigations</li>
                  <li>Develop incident response plans</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-orange-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Incident response frameworks</li>
                  <li>Digital forensics tools</li>
                  <li>Malware analysis</li>
                  <li>Ability to work under pressure</li>
                </ul>
              </div>
            </div>
            <img src='incident-response.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-orange-50 rounded-lg">
              <p><strong>Average Salary:</strong> $85,000 - $135,000 per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 7,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Settings className="w-12 h-12 text-indigo-600" />
            <h2 className="text-5xl">Security Architect</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">Designing Enterprise Security</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-indigo-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Design enterprise security architecture</li>
                  <li>Define security policies and standards</li>
                  <li>Evaluate security technologies</li>
                  <li>Guide security implementations</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-indigo-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Advanced security knowledge</li>
                  <li>Enterprise architecture</li>
                  <li>Risk management</li>
                  <li>5-10+ years of experience</li>
                </ul>
              </div>
            </div>
            <img src='/sec-architect.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
              <p><strong>Average Salary:</strong> $130,000 - $200,000 per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 8,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Users className="w-12 h-12 text-cyan-600" />
            <h2 className="text-5xl">CISO</h2>
          </div>
          <div className="space-y-6 text-xl">
            <p className="text-2xl text-gray-700">Chief Information Security Officer</p>
            <div className="grid grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-2xl mb-4 text-cyan-700">Responsibilities:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Lead organizational security strategy</li>
                  <li>Manage security teams and budgets</li>
                  <li>Ensure regulatory compliance</li>
                  <li>Report to executive leadership</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-cyan-700">Skills Required:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li>Strategic leadership</li>
                  <li>Business acumen</li>
                  <li>Risk management expertise</li>
                  <li>15+ years of experience</li>
                </ul>
              </div>
            </div>
            <img src='/ciso.jpeg' className="mx-auto" />
            <div className="mt-4 p-4 bg-cyan-50 rounded-lg">
              <p><strong>Average Salary:</strong> $180,000 - $400,000+ per year</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 9,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Brain className="w-12 h-12 text-pink-600" />
            <h2 className="text-5xl">Essential Skills</h2>
          </div>
          <img src='/skills.png' className="max-h-40 object-contain mx-auto" />
          <div className="grid grid-cols-2 gap-8 text-xl mt-6">
            <div>
              <h3 className="text-2xl mb-4 text-pink-700">Technical Skills:</h3>
              <ul className="list-disc list-inside space-y-3">
                <li>Networking fundamentals (TCP/IP, DNS, routing)</li>
                <li>Operating systems (Linux, Windows)</li>
                <li>Programming/scripting (Python, PowerShell, Bash)</li>
                <li>Security tools and technologies</li>
                <li>Cloud platforms and services</li>
                <li>Cryptography basics</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl mb-4 text-pink-700">Soft Skills:</h3>
              <ul className="list-disc list-inside space-y-3">
                <li>Critical thinking and problem-solving</li>
                <li>Communication skills</li>
                <li>Continuous learning mindset</li>
                <li>Attention to detail</li>
                <li>Teamwork and collaboration</li>
                <li>Ethical mindset</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 10,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <Award className="w-12 h-12 text-yellow-600" />
            <h2 className="text-5xl">Certifications</h2>
          </div>
          <div className="space-y-6 text-xl">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl mb-4 text-yellow-700">Entry-Level:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li><strong>CompTIA Security+</strong> - Foundational security</li>
                  <li><strong>CompTIA Network+</strong> - Networking basics</li>
                  <li><strong>CEH</strong> - Certified Ethical Hacker</li>
                  <li><strong>Google Cybersecurity Certificate</strong></li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl mb-4 text-yellow-700">Advanced:</h3>
                <ul className="list-disc list-inside space-y-3">
                  <li><strong>CISSP</strong> - Security professional</li>
                  <li><strong>OSCP</strong> - Offensive Security</li>
                  <li><strong>CISM</strong> - Information Security Manager</li>
                  <li><strong>SANS/GIAC</strong> - Specialized certifications</li>
                </ul>
              </div>
            </div>
            <img src='/certs.png' className="mx-auto" />
            <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
              <p><strong>Note:</strong> Certifications validate knowledge but hands-on experience is equally important!</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 11,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <TrendingUp className="w-12 h-12 text-emerald-600" />
            <h2 className="text-5xl">Career Paths</h2>
          </div>
          <div className="space-y-6 text-xl mt-4">
            <div className="p-6 bg-emerald-50 rounded-lg">
              <h3 className="text-2xl mb-3 text-emerald-800">Entry Level (0-2 years)</h3>
              <p>Security Analyst → SOC Analyst → Junior Penetration Tester</p>
            </div>
            <div className="p-6 bg-emerald-100 rounded-lg">
              <h3 className="text-2xl mb-3 text-emerald-800">Mid Level (2-5 years)</h3>
              <p>Security Engineer → Senior Analyst → Penetration Tester → Security Consultant</p>
            </div>
            <div className="p-6 bg-emerald-200 rounded-lg">
              <h3 className="text-2xl mb-3 text-emerald-800">Senior Level (5-10 years)</h3>
              <p>Security Architect → Lead Engineer → Senior Consultant → Security Manager</p>
            </div>
            <div className="p-6 bg-emerald-300 rounded-lg">
              <h3 className="text-2xl mb-3 text-emerald-800">Executive Level (10+ years)</h3>
              <p>CISO → Director of Security → VP of Information Security</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 12,
      content: (
        <div className="flex flex-col h-full px-16 py-12">
          <div className="flex items-center gap-4 mb-8">
            <BookOpen className="w-12 h-12 text-teal-600" />
            <h2 className="text-5xl">Getting Started</h2>
          </div>
          <div className="space-y-4 text-xl mt-4">
            <div className="space-y-4">
              <div className="p-5 bg-teal-50 rounded-lg">
                <h3 className="text-2xl mb-2 text-teal-800">1. Build Foundation Knowledge</h3>
                <p>Learn networking, operating systems, and basic programming</p>
              </div>
              <div className="p-5 bg-teal-50 rounded-lg">
                <h3 className="text-2xl mb-2 text-teal-800">2. Get Hands-On Practice</h3>
                <p>Use platforms like TryHackMe, HackTheBox, and set up home labs</p>
              </div>
              <div className="p-5 bg-teal-50 rounded-lg">
                <h3 className="text-2xl mb-2 text-teal-800">3. Earn Certifications</h3>
                <p>Start with CompTIA Security+ or similar entry-level certifications</p>
              </div>
              <div className="p-5 bg-teal-50 rounded-lg">
                <h3 className="text-2xl mb-2 text-teal-800">4. Gain Experience</h3>
                <p>Look for internships, entry-level positions, or volunteer opportunities</p>
              </div>
              <div className="p-5 bg-teal-50 rounded-lg">
                <h3 className="text-2xl mb-2 text-teal-800">5. Network & Keep Learning</h3>
                <p>Join communities, attend conferences, stay updated with latest threats</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full h-screen bg-white flex flex-col">
      {/* Main slide area */}
      <div className="flex-1 relative overflow-hidden">
        <div className="w-full h-full">
          {slides[currentSlide].content}
        </div>
      </div>

      {/* Navigation controls */}
      <div className="border-t border-gray-200 px-8 py-6 flex items-center justify-between bg-gray-50">
        <Button
          onClick={prevSlide}
          variant="outline"
          size="lg"
          className="flex items-center gap-2"
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </Button>

        {/* Slide indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-blue-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gray-600">
            {currentSlide + 1} / {slides.length}
          </span>
          <Button
            onClick={nextSlide}
            variant="outline"
            size="lg"
            className="flex items-center gap-2"
            disabled={currentSlide === slides.length - 1}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
