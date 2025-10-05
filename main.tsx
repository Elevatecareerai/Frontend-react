'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface CarouselItem {
  title: string;
  description: string;
  buttonText: string;
  gradient: string;
  videoSrc: string;
}

interface FeatureData {
  title: string;
  description: string;
  statistics: string;
  icon: string;
  gradient: string;
}

interface Achievement {
  number: string;
  label: string;
  description: string;
  color: string;
}

interface Testimonial {
  name: string;
  role: string;
  location: string;
  content: string;
  avatar: string;
}

const ElevateCareerLanding: React.FC = () => {
  // State management
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentFeature, setCurrentFeature] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [currentAchievementIndex, setCurrentAchievementIndex] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set<string>());

  // Refs for scroll animations
  const observerRef = useRef<IntersectionObserver | null>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  // Data arrays
  const carouselItems: CarouselItem[] = [
    {
      title: "AI Communication Coach",
      description: "Master professional communication with AI-powered feedback and personalized coaching sessions for interviews and presentations.",
      buttonText: "Try Now",
      gradient: "from-blue-500 to-purple-600",
      videoSrc: "video1.mp4"
    },
    {
      title: "AI Mock Interview",
      description: "Practice realistic interviews with AI agents tailored to your field, experience level, and target companies.",
      buttonText: "Try Now", 
      gradient: "from-green-500 to-teal-600",
      videoSrc: "video3.mp4"
    },
    {
      title: "AI Career Guide",
      description: "Get personalized career advice, planning, and strategic guidance for your professional journey and growth.",
      buttonText: "Try Now",
      gradient: "from-orange-500 to-red-600",
      videoSrc: "video3.mp4"
    },
    {
      title: "Coder Arena",
      description: "Sharpen your coding skills with interactive challenges, contests, algorithm practice and real-time feedback.",
      buttonText: "Try Now",
      gradient: "from-purple-500 to-pink-600",
      videoSrc: "video2.mp4"
    },
    {
      title: "Interview Prep Hub",
      description: "Comprehensive interview preparation with curated resources, mock tests, industry insights and expert tips.",
      buttonText: "Try Now",
      gradient: "from-indigo-500 to-blue-600",
      videoSrc: "video2.mp4"
    }
  ];

  const featuresData: FeatureData[] = [
    {
      title: "AI Career Coach – Discover Your Best-Fit Career",
      description: "87% of students and professionals fail to identify roles that truly fit their skills and values. Our AI-powered Career Coach analyzes your strengths, competencies, work-life values, and cultural fit.",
      statistics: "Users report 72% higher clarity in career direction and 65% increase in role satisfaction.",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "AI Mock Interview Agent – Real-Time Practice",
      description: "76% of candidates underperform in interviews due to lack of practice. The AI Mock Interview Agent creates realistic simulations with instant, personalized feedback.",
      statistics: "91% increase in job readiness and 3x improvement in interview success rates.",
      icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "AI Communication Coach – Master Professional Skills",
      description: "68% of hiring managers cite poor communication as the #1 reason candidates fail. Our AI Communication Coach helps practice grammar, fluency, tone, and scenarios.",
      statistics: "80% improvement in professional fluency and 63% stronger presentation confidence.",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Mock Interview Hub – Practice Makes Perfect",
      description: "Step into your next interview with confidence! Our AI-driven mock interviews provide personalized feedback, helping you refine skills and perfect answers.",
      statistics: "78% better recruiter impressions and 64% faster job offers after practice sessions.",
      icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Coder Arena – Sharpen Technical Skills",
      description: "7 out of 10 tech candidates struggle with coding rounds. Practice algorithm challenges, data structures, and mock technical tests in real-time.",
      statistics: "60% faster coding efficiency and 85% better chances at top tech firms.",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      title: "AI Resume Builder – ATS-Optimized Perfection",
      description: "85% of resumes get rejected by ATS systems. Our AI Resume Builder creates perfectly formatted, keyword-optimized resumes that pass filters.",
      statistics: "89% increase in interview callbacks and 73% faster application responses.",
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      gradient: "from-teal-500 to-cyan-600"
    }
  ];

  const achievementsData: Achievement[] = [
    {
      number: "50K+",
      label: "Students Placed",
      description: "Successfully placed in top companies",
      color: "from-green-400 to-emerald-600"
    },
    {
      number: "91%",
      label: "Success Rate",
      description: "Average career improvement rate",
      color: "from-blue-400 to-indigo-600"
    },
    {
      number: "500+",
      label: "Partner Companies",
      description: "Leading organizations worldwide",
      color: "from-purple-400 to-pink-600"
    },
    {
      number: "24/7",
      label: "AI Support",
      description: "Round-the-clock assistance",
      color: "from-orange-400 to-red-600"
    },
    {
      number: "10K+",
      label: "Active Users",
      description: "Monthly active users",
      color: "from-cyan-400 to-blue-600"
    }
  ];

  const testimonialsData: Testimonial[] = [
    {
      name: "Chandrashekhar Rao",
      role: "Senior Software Engineer",
      location: "Bangalore",
      content: "ElevateCareer has transformed my career trajectory. The AI-powered mock interviews were incredibly realistic, and the personalized feedback helped me identify and improve my weak areas. I landed my dream job at a top tech company with a 40% salary increase!",
      avatar: "C"
    },
    {
      name: "Arpad Czimbalmos",
      role: "Product Owner",
      location: "US",
      content: "The platform's AI-driven career guidance was spot-on. It analyzed my skills and suggested career paths I hadn't considered. The resume optimization feature alone increased my interview callbacks by 300%. Highly recommended!",
      avatar: "A"
    },
    {
      name: "Jeff Henry",
      role: "Product Manager",
      location: "US",
      content: "As someone transitioning into product management, ElevateCareer's structured learning paths and AI mentorship were invaluable. The mock interviews prepared me for real scenarios, and I successfully made the career switch with confidence.",
      avatar: "J"
    },
    {
      name: "Drew Edwards",
      role: "Senior Software Engineer",
      location: "US",
      content: "The coding challenges and technical interview prep on ElevateCareer are exceptional. The AI feedback on my solutions helped me improve my problem-solving approach. I aced multiple interviews and now work at a leading FAANG company.",
      avatar: "D"
    },
    {
      name: "Vikrant Dhawan",
      role: "VP of Data Science",
      location: "Wells Fargo",
      content: "ElevateCareer's data science track is comprehensive and practical. The hands-on projects and AI-powered skill assessments gave me the confidence to pursue leadership roles. The platform's industry connections opened doors I didn't know existed.",
      avatar: "V"
    },
    {
      name: "Ritesh Joshi",
      role: "Co-Founder & CEO",
      location: "Anyaudit.in",
      content: "As an entrepreneur, I used ElevateCareer to build my technical team. The candidate screening tools and skill verification features helped us hire top talent efficiently. It's now an integral part of our recruitment process.",
      avatar: "R"
    },
    {
      name: "Vaishnavi Paturu",
      role: "Product Owner",
      location: "Oragano Urban Living",
      content: "The communication skills training on ElevateCareer was transformative. The AI-powered feedback on my presentation and leadership skills helped me excel in product management. I successfully led multiple high-impact projects.",
      avatar: "V"
    }
  ];

  // Auto-advance carousels
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselItems.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % Math.ceil(featuresData.length / 3));
    }, 5000);
    return () => clearInterval(interval);
  }, [featuresData.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex(prev => (prev + 1) % testimonialsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonialsData.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAchievementIndex(prev => (prev + 1) % achievementsData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [achievementsData.length]);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setVisibleSections(prev => new Set([...prev, sectionId]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const sections = document.querySelectorAll('[data-animate="true"]');
    sections.forEach(section => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  // Particle effect
  useEffect(() => {
    if (!particlesRef.current) return;

    const particlesContainer = particlesRef.current;
    const particleCount = 200;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute bg-orange-500 rounded-full opacity-60 shadow-lg shadow-orange-500/50';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = Math.random() * 8 + 4 + 'px';
      particle.style.animation = `float ${Math.random() * 20 + 10}s infinite linear`;
      particle.style.animationDelay = Math.random() * 20 + 's';
      particlesContainer.appendChild(particle);
    }

    return () => {
      particlesContainer.innerHTML = '';
    };
  }, []);

  // File upload handlers
  const handleFileUpload = useCallback((file: File) => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

    if (file.size > maxSize) {
      alert('File size must be less than 10MB');
      return;
    }

    if (!allowedTypes.includes(fileExtension)) {
      alert('Please upload a PDF, DOC, or DOCX file');
      return;
    }

    setUploadedFile(file);
  }, []);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const analyzeResume = () => {
    if (!uploadedFile) {
      alert('Please upload a resume first!');
      return;
    }

    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    }, 3000);
  };

  const scrollToUploadSection = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getAchievementPosition = (index: number) => {
    const relativePos = (index - currentAchievementIndex + achievementsData.length) % achievementsData.length;
    
    switch(relativePos) {
      case 0: return { x: 0, z: 100, rotateY: 0, opacity: 1, scale: 1.1 };
      case 1: return { x: 120, z: 50, rotateY: -10, opacity: 0.9, scale: 0.95 };
      case 2: return { x: 240, z: 0, rotateY: -20, opacity: 0.7, scale: 0.9 };
      case 3: return { x: -120, z: 50, rotateY: 10, opacity: 0.9, scale: 0.95 };
      case 4: return { x: -240, z: 0, rotateY: 20, opacity: 0.7, scale: 0.9 };
      default: return { x: 0, z: 0, rotateY: 0, opacity: 0.5, scale: 0.8 };
    }
  };

  // Custom styles for animations
  const styles = `
    @keyframes float {
      0% { transform: translateY(100vh) scale(0); opacity: 0; }
      10% { opacity: 0.6; }
      90% { opacity: 0.6; }
      100% { transform: translateY(-100vh) scale(1); opacity: 0; }
    }
    
    .glass-effect {
      background: linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(15, 15, 15, 0.9) 100%);
      backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .glass-upload {
      background: transparent;
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .premium-card {
      background: transparent;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    
    .testimonial-card {
      background: linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(15, 15, 15, 0.9) 50%, rgba(25, 25, 25, 0.95) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(249, 115, 22, 0.3);
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      
      <div className="font-sans overflow-x-hidden bg-black min-h-screen relative">
        {/* Video Background Replacement */}
        <img 
          src="https://placeholder-image-service.onrender.com/image/1920x1080?prompt=Dynamic abstract background with flowing digital particles and gradients in dark tones with orange and red accents representing technology and innovation&id=4332144f-2c96-4ecd-87a8-f3fc9e01e22a&customer_id=cus_TAx5r6dMhaS9aT"
          alt="Dynamic abstract background with flowing digital particles and gradients in dark tones with orange and red accents representing technology and innovation"
          className="fixed top-0 left-0 w-full h-full object-cover z-[-2]"
        />

        {/* Video Overlay */}
        <div className="fixed top-0 left-0 w-full h-full z-[-1] bg-gradient-to-br from-black/60 via-black/40 to-black/70 opacity-90" />

        {/* Particles */}
        <div ref={particlesRef} className="fixed top-0 left-0 w-full h-full z-[5] pointer-events-none" />

        {/* Header */}
        <header className="fixed top-0 w-full z-[150] transition-transform duration-300 ease-in-out">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
            <div className="flex items-center">
              <button className="flex items-center space-x-3 filter drop-shadow-lg hover:drop-shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                <img 
                  src="https://placeholder-image-service.onrender.com/image/32x32?prompt=Professional logo icon for ElevateCareer with orange gradient and modern design elements&id=4332144f-2c96-4ecd-87a8-f3fc9e01e22a&customer_id=cus_TAx5r6dMhaS9aT"
                  alt="Professional logo icon for ElevateCareer with orange gradient and modern design elements"
                  className="w-8 h-8 rounded-lg shadow-lg"
                />
                <div className="flex flex-col">
                  <span className="text-orange-500 uppercase font-bold text-lg font-mono tracking-tight">Elevate</span>
                  <span className="text-orange-400 uppercase font-mono text-xs tracking-wider">Career.AI</span>
                </div>
              </button>
            </div>

            <div className="glass-effect flex items-center space-x-4 rounded-2xl p-2 relative z-[100]">
              {/* Dropdown menus */}
              <div className="relative group">
                <button className="nav-link text-white px-3 py-2 rounded-lg transition-all duration-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium text-sm">
                  AI Mock Agents
                  <svg className="inline ml-1 w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 min-w-48 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-[200] mt-2 pointer-events-none group-hover:pointer-events-auto">
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Communication Coach</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Mock Interview Agent</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Career Guide</a>
                </div>
              </div>

              <div className="relative group">
                <button className="nav-link text-white px-3 py-2 rounded-lg transition-all duration-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium text-sm">
                  Mock Prep
                  <svg className="inline ml-1 w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 min-w-48 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-[200] mt-2 pointer-events-none group-hover:pointer-events-auto">
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Coder Arena</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Interview Prep</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Mock Interviews</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Communication Practice</a>
                </div>
              </div>

              <div className="relative group">
                <button className="nav-link text-white px-3 py-2 rounded-lg transition-all duration-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium text-sm">
                  Exam Prep
                  <svg className="inline ml-1 w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 min-w-48 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-[200] mt-2 pointer-events-none group-hover:pointer-events-auto">
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Aptitude Prep</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Exam Prep</a>
                </div>
              </div>

              <div className="relative group">
                <button className="nav-link text-white px-3 py-2 rounded-lg transition-all duration-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium text-sm">
                  Career Essentials
                  <svg className="inline ml-1 w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 min-w-48 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-[200] mt-2 pointer-events-none group-hover:pointer-events-auto">
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Career Guide</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Mock Interview</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">AI Communication Coach</a>
                  <a href="#" className="block px-4 py-2 text-white/80 hover:text-orange-400 hover:bg-orange-500/10 rounded-md transition-all duration-200 text-sm border-l-2 border-transparent hover:border-orange-400 hover:pl-5">Interview Questions</a>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-white/5 border border-white/15 text-white/90 rounded-lg font-semibold text-sm transition-all duration-300 hover:bg-white/10 hover:border-orange-400/40 hover:-translate-y-0.5">
                Login
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold text-sm shadow-lg shadow-orange-500/25 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/35">
                Sign Up
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="min-h-screen flex items-center justify-center relative z-10 pt-20" id="hero">
          <div className="text-center max-w-4xl px-8">
            <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-orange-400 to-red-500 bg-clip-text text-transparent leading-tight tracking-tight">
              Elevate Career
            </h1>
            
            <p className="text-lg md:text-2xl text-white/85 mb-8 font-light tracking-wide">
              AI-Powered Excellence
            </p>
            
            {/* Carousel */}
            <div className="relative h-96 flex items-center justify-center mb-6" style={{ perspective: '1000px' }}>
              <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
                {carouselItems.map((item, index) => {
                  const angle = (index - currentSlide) * (360 / carouselItems.length);
                  const distance = 300;
                  const normalizedAngle = ((angle % 360) + 360) % 360;
                  const isBehind = normalizedAngle > 90 && normalizedAngle < 270;
                  
                  return (
                    <div
                      key={index}
                      className="absolute w-96 md:w-[470px] h-48 md:h-[200px] glass-effect rounded-3xl p-6 flex flex-col justify-center items-center text-white transition-all duration-500"
                      style={{
                        transform: `rotateY(${angle}deg) translateZ(${distance}px) ${isBehind ? 'translateZ(-1000px)' : ''}`,
                        opacity: index === currentSlide ? 1 : (isBehind ? 0 : 0.3),
                        visibility: isBehind ? 'hidden' : 'visible',
                        display: isBehind ? 'none' : 'block'
                      }}
                    >
                      <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                      <p className="text-sm text-white/80 mb-4 leading-relaxed">{item.description}</p>
                      <button 
                        className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        onClick={() => setShowVideoModal(true)}
                      >
                        {item.buttonText}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Carousel indicators */}
            <div className="flex justify-center gap-3 mb-8">
              {carouselItems.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-orange-500 scale-125 shadow-lg shadow-orange-500/50' 
                      : 'bg-white/50'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>

            <a 
              href="#upload-section" 
              className="inline-flex items-center px-8 py-4 text-lg font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl shadow-xl shadow-orange-500/25 border border-white/10 transition-all duration-400 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/35"
              onClick={scrollToUploadSection}
            >
              Get Started
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/40 animate-bounce">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          
          {/* Floating elements */}
          <div className="absolute top-1/4 left-12 text-orange-500/5 animate-pulse">
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" />
            </svg>
          </div>
          
          <div className="absolute bottom-1/4 right-12 text-red-500/5 animate-pulse" style={{ animationDelay: '1s' }}>
            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>
        </main>

        {/* Resume Upload Section */}
        <section 
          className={`relative py-20 overflow-hidden transition-all duration-800 ${
            visibleSections.has('upload-section') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="upload-section"
          data-animate="true"
        >
          <div className="relative max-w-7xl mx-auto px-6 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Upload Card */}
              <div className="glass-upload rounded-3xl p-8 transition-all duration-500 cursor-pointer relative overflow-hidden transform hover:scale-105 hover:shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/10 via-purple-500/5 to-blue-500/10 opacity-50 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-orange-300/5 to-transparent opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
                
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx" 
                  className="hidden" 
                  onChange={handleFileInputChange}
                  id="fileInput"
                />
                
                <div className="text-center space-y-6 relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 via-orange-500 to-red-600 rounded-2xl shadow-2xl shadow-orange-500/40">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>

                  <h2 className="text-3xl font-bold text-white">Upload Your Resume</h2>
                  <p className="text-lg text-gray-300">Let our AI analyze your resume and create a personalized career roadmap just for you.</p>

                  {!uploadedFile ? (
                    <div 
                      className="border-2 border-dashed border-orange-300 rounded-2xl p-8 bg-gradient-to-br from-white/10 to-orange-50/20 hover:border-orange-400 hover:bg-gradient-to-br hover:from-white/20 hover:to-orange-50/30 transition-all duration-300 cursor-pointer"
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      onClick={() => document.getElementById('fileInput')?.click()}
                    >
                      <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100/20 to-orange-200/20 rounded-xl">
                          <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xl font-semibold text-white">Drop your resume here</p>
                          <p className="text-gray-300">or click to browse</p>
                          <p className="text-sm text-gray-400 mt-2">Supports PDF, DOC, DOCX (Max 10MB)</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-green-500 rounded-2xl p-8 bg-gradient-to-br from-green-900/20 to-green-800/20">
                      <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100/20 to-green-200/20 rounded-xl">
                          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xl font-semibold text-green-400">File uploaded successfully!</p>
                          <p className="text-gray-300">{uploadedFile.name}</p>
                          <p className="text-sm text-gray-400">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <button 
                    className="w-full py-4 px-8 text-lg font-bold bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-3xl relative overflow-hidden"
                    onClick={analyzeResume}
                    disabled={isAnalyzing}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">
                      {isAnalyzing ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                          <span>Analyzing...</span>
                        </div>
                      ) : (
                        'Analyze My Resume'
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Process Steps */}
              <div className="relative h-96 flex items-center justify-center" style={{ perspective: '1000px' }}>
                <div className="relative w-full h-full flex flex-col justify-center space-y-8">
                  {/* Step 1: Upload */}
                  <div className="flex items-center justify-start transition-all duration-700 hover:scale-105">
                    <div className="glass-effect w-72 h-20 rounded-2xl flex items-center px-6 shadow-2xl border-l-4 border-orange-500 transform hover:translate-x-2">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">Upload</h3>
                          <p className="text-sm text-gray-300">Share your resume</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center -my-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>

                  {/* Step 2: Analyze */}
                  <div className="flex items-center justify-center transition-all duration-700 hover:scale-105">
                    <div className="glass-effect w-72 h-20 rounded-2xl flex items-center px-6 shadow-2xl border-l-4 border-blue-500 transform hover:translate-x-2">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">AI Analyze</h3>
                          <p className="text-sm text-gray-300">Smart processing</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center -my-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>

                  {/* Step 3: Results */}
                  <div className="flex items-center justify-end transition-all duration-700 hover:scale-105">
                    <div className="glass-effect w-72 h-20 rounded-2xl flex items-center px-6 shadow-2xl border-l-4 border-green-500 transform hover:translate-x-2">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">The Path</h3>
                          <p className="text-sm text-gray-300">Your career roadmap</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section 
          className={`relative py-20 transition-all duration-800 ${
            visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="features"
          data-animate="true"
        >
          <div className="relative max-w-7xl mx-auto px-6 z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-white">
                Key Features of <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">ElevateCareer.AI</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto mb-8 text-gray-300">
                Experience cutting-edge AI-powered tools designed to accelerate your career growth
              </p>
              
              {/* Success Rate Card */}
              <div className="glass-effect bg-gradient-to-r from-green-900/30 via-emerald-900/40 to-green-900/30 border-2 border-green-500/40 rounded-2xl p-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-black text-green-300 mb-2">
                      Overall Success Rate: <span className="text-3xl text-green-200">91%</span>
                    </h3>
                    <p className="text-green-200 text-lg font-semibold">
                      ElevateCareer.Cloud users experience up to a <span className="text-white font-bold">91% increase</span> in their chances of landing a better job, building a stronger career path, and excelling in real-life job simulations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Cards */}
            <div className="overflow-hidden relative max-w-full">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ 
                  transform: `translateX(-${currentFeature * (100 / Math.ceil(featuresData.length / 3))}%)`,
                  width: `${Math.ceil(featuresData.length / 3) * 100}%`
                }}
              >
                {featuresData.map((feature, index) => (
                  <div 
                    key={index} 
                    className="premium-card flex-shrink-0 p-8 min-h-[550px] flex flex-col justify-between mx-2 rounded-3xl shadow-2xl transition-all duration-600 hover:scale-105 hover:shadow-3xl"
                    style={{ 
                      width: `calc(${100 / Math.ceil(featuresData.length / 3) / 3}% - 16px)`,
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    <div>
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                          <p className="text-orange-400 font-semibold text-sm">{feature.statistics}</p>
                        </div>
                      </div>
                      <p className="text-gray-300 text-lg leading-relaxed">{feature.description}</p>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg self-start">
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation dots */}
            <div className="flex justify-center space-x-3 mt-12">
              {Array.from({ length: Math.ceil(featuresData.length / 3) }).map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                    index === currentFeature 
                      ? 'bg-orange-500 w-8 shadow-lg shadow-orange-500/50' 
                      : 'bg-gray-600'
                  }`}
                  onClick={() => setCurrentFeature(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section 
          className={`relative py-20 overflow-hidden transition-all duration-800 ${
            visibleSections.has('achievements') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="achievements"
          data-animate="true"
        >
          <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-white">
              Our <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto mb-16 text-gray-300">
              Transforming Skills into Career Success with ElevateCareer.Cloud
            </p>

            {/* Achievements Chain */}
            <div className="relative h-80 flex items-center justify-center" style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}>
              {achievementsData.map((achievement, index) => {
                const position = getAchievementPosition(index);
                const gradientClasses = [
                  'from-green-400 to-emerald-600',
                  'from-blue-400 to-indigo-600', 
                  'from-purple-400 to-pink-600',
                  'from-orange-400 to-red-600',
                  'from-cyan-400 to-blue-600'
                ];
                
                return (
                  <div
                    key={index}
                    className="premium-card absolute w-72 h-48 flex flex-col justify-center items-center text-center p-6 rounded-2xl shadow-2xl transition-all duration-1000 ease-in-out cursor-pointer"
                    style={{
                      transform: `translateX(${position.x}px) translateZ(${position.z}px) rotateY(${position.rotateY}deg) scale(${position.scale})`,
                      opacity: position.opacity,
                      zIndex: index === currentAchievementIndex ? 10 : (5 - Math.abs(index - currentAchievementIndex)),
                      transformStyle: 'preserve-3d'
                    }}
                    onClick={() => setCurrentAchievementIndex(index)}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${gradientClasses[index]} rounded-xl flex items-center justify-center mb-3 shadow-lg`}>
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-1">{achievement.number}</h3>
                    <p className="text-orange-400 font-semibold text-sm mb-1">{achievement.label}</p>
                    <p className="text-gray-400 text-xs">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section 
          className={`py-20 transition-all duration-800 ${
            visibleSections.has('why-choose') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="why-choose"
          data-animate="true"
          style={{ perspective: '1200px' }}
        >
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-white">
                Why Choose <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">ElevateCareer.Cloud?</span>
              </h2>
              <p className="max-w-4xl mx-auto text-xl mb-8 text-gray-300">
                Take control of your career with AI-powered features that outperform the competition.
              </p>
            </div>

            {/* Comparison Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
              {/* Card 1 */}
              <div className="premium-card p-8 shadow-2xl rounded-3xl transition-all duration-600 hover:scale-103 hover:shadow-3xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-300">1. AI-Powered Career Coaching</h3>
                      <p className="text-sm text-gray-400">Go beyond generic advice with AI-driven career roadmaps based on your strengths, competencies, and values.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-red-900/20 rounded-xl border border-red-500/30">
                      <span className="text-red-400 text-xl font-bold">❌</span>
                      <div>
                        <p className="text-red-300 font-semibold">Competitors:</p>
                        <p className="text-sm text-gray-400">One-size-fits-all guidance with only 45% career fit accuracy</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-4 bg-green-900/20 rounded-xl border border-green-500/30">
                      <span className="text-green-400 text-xl font-bold">✅</span>
                      <div>
                        <p className="text-green-300 font-semibold">ElevateCareer:</p>
                        <p className="text-sm text-gray-400">Context-aware AI delivering <span className="text-orange-400 font-bold">91% role alignment accuracy</span>, with users reporting a <span className="text-orange-400 font-bold">3.2x higher career satisfaction</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="premium-card p-8 shadow-2xl rounded-3xl transition-all duration-600 hover:scale-103 hover:shadow-3xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-300">2. Real-Time Mock Interviews & Feedback</h3>
                      <p className="text-sm text-gray-400">Practice with real interview simulations and get instant insights to boost confidence and readiness.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-red-900/20 rounded-xl border border-red-500/30">
                      <span className="text-red-400 text-xl font-bold">❌</span>
                      <div>
                        <p className="text-red-300 font-semibold">Competitors:</p>
                        <p className="text-sm text-gray-400">Feedback delays of 3–5 days, with only 48% relevance to real hiring scenarios</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-4 bg-green-900/20 rounded-xl border border-green-500/30">
                      <span className="text-green-400 text-xl font-bold">✅</span>
                      <div>
                        <p className="text-green-300 font-semibold">ElevateCareer:</p>
                        <p className="text-sm text-gray-400"><span className="text-orange-400 font-bold">92% skill improvement rate</span>, <span className="text-orange-400 font-bold">70% faster interview readiness</span>, and <span className="text-orange-400 font-bold">2.8x higher job offer conversions</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="premium-card p-8 shadow-2xl rounded-3xl transition-all duration-600 hover:scale-103 hover:shadow-3xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-300">3. AI Communication & Soft Skills Training</h3>
                      <p className="text-sm text-gray-400">Strengthen your grammar, fluency, and workplace communication with personalized AI coaching.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-red-900/20 rounded-xl border border-red-500/30">
                      <span className="text-red-400 text-xl font-bold">❌</span>
                      <div>
                        <p className="text-red-300 font-semibold">Competitors:</p>
                        <p className="text-sm text-gray-400">Outdated exercises with only 50% real-world application</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-4 bg-green-900/20 rounded-xl border border-green-500/30">
                      <span className="text-green-400 text-xl font-bold">✅</span>
                      <div>
                        <p className="text-green-300 font-semibold">ElevateCareer:</p>
                        <p className="text-sm text-gray-400"><span className="text-orange-400 font-bold">85% of users improve professional fluency</span>, <span className="text-orange-400 font-bold">67% make better recruiter impressions</span>, and <span className="text-orange-400 font-bold">74% gain higher confidence in presentations</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="premium-card p-8 shadow-2xl rounded-3xl transition-all duration-600 hover:scale-103 hover:shadow-3xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-300">4. Coder Arena – Technical Mastery Made Easy</h3>
                      <p className="text-sm text-gray-400">Level up your coding with real-time challenges, algorithms, and interview prep tools.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-red-900/20 rounded-xl border border-red-500/30">
                      <span className="text-red-400 text-xl font-bold">❌</span>
                      <div>
                        <p className="text-red-300 font-semibold">Competitors:</p>
                        <p className="text-sm text-gray-400">Static problem sets with &lt;55% skill transferability to job interviews</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-4 bg-green-900/20 rounded-xl border border-green-500/30">
                      <span className="text-green-400 text-xl font-bold">✅</span>
                      <div>
                        <p className="text-green-300 font-semibold">ElevateCareer:</p>
                        <p className="text-sm text-gray-400"><span className="text-orange-400 font-bold">88% improvement in coding efficiency</span>, <span className="text-orange-400 font-bold">60% faster problem-solving speed</span>, and <span className="text-orange-400 font-bold">85% higher success rates in tech interview coding rounds</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section 
          className={`py-20 transition-all duration-800 ${
            visibleSections.has('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="testimonials"
          data-animate="true"
        >
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-16 leading-tight text-white">
              What Our <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Users Say</span>
            </h2>

            {/* Testimonials Carousel */}
            <div className="relative">
              {/* Navigation buttons */}
              <button 
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                onClick={() => setCurrentTestimonialIndex(prev => (prev - 1 + testimonialsData.length) % testimonialsData.length)}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button 
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                onClick={() => setCurrentTestimonialIndex(prev => (prev + 1) % testimonialsData.length)}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Testimonials container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-16">
                {[0, 1].map((offset) => {
                  const index = (currentTestimonialIndex + offset) % testimonialsData.length;
                  const testimonial = testimonialsData[index];
                  const gradientClasses = [
                    'from-orange-400 to-red-500',
                    'from-blue-400 to-purple-500',
                    'from-green-400 to-teal-500',
                    'from-purple-400 to-pink-500',
                    'from-indigo-400 to-blue-500',
                    'from-teal-400 to-cyan-500',
                    'from-pink-400 to-rose-500'
                  ];
                  const gradientClass = gradientClasses[index % gradientClasses.length];

                  return (
                    <div key={index} className="testimonial-card p-8 shadow-2xl rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-3xl" style={{ transformStyle: 'preserve-3d' }}>
                      <div className="flex items-center space-x-4 mb-6">
                        <div className={`w-16 h-16 bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center shadow-lg`}>
                          <span className="text-white font-bold text-xl">{testimonial.avatar}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-xl text-white">{testimonial.name}</h4>
                          <p className="text-sm text-orange-400 font-medium">{testimonial.role}</p>
                          <p className="text-xs text-gray-400">{testimonial.location}</p>
                        </div>
                      </div>
                      <p className="text-lg leading-relaxed text-gray-300 italic">"{testimonial.content}"</p>
                    </div>
                  );
                })}
              </div>

              {/* Testimonial dots */}
              <div className="flex justify-center space-x-2 mt-12">
                {testimonialsData.map((_, index) => {
                  const isActive = index >= currentTestimonialIndex && index < currentTestimonialIndex + 2;
                  return (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                        isActive ? 'bg-orange-500 shadow-lg shadow-orange-500/50' : 'bg-gray-600'
                      }`}
                      onClick={() => setCurrentTestimonialIndex(index)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Comprehensive Solutions Section */}
        <section 
          className={`py-20 transition-all duration-800 ${
            visibleSections.has('solutions') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          id="solutions"
          data-animate="true"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-white">
                Comprehensive <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">Solutions</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto text-gray-300">
                Everything you need to accelerate your career journey in one integrated platform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="glass-effect p-8 rounded-2xl shadow-xl transition-all duration-400 hover:scale-105 hover:shadow-2xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">Targeted Training</h3>
                  <p className="leading-relaxed text-gray-300">Personalized learning paths designed to bridge the gap between academia and industry requirements.</p>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-2xl shadow-xl transition-all duration-400 hover:scale-105 hover:shadow-2xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">Upskilling</h3>
                  <p className="leading-relaxed text-gray-300">Access to mock interviews, coding practice, and video interviews to sharpen your skills.</p>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-2xl shadow-xl transition-all duration-400 hover:scale-105 hover:shadow-2xl" style={{ transformStyle: 'preserve-3d' }}>
                <div className="space-y-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">Placement Assistance</h3>
                  <p className="leading-relaxed text-gray-300">Connect with top companies and get assistance in securing your dream job.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 text-gray-300 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-bold text-xl text-orange-600 uppercase">Elevate</span>
                    <span className="text-xs text-orange-500 font-semibold uppercase">career.ai</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 max-w-xs">
                  Empowering careers with AI-driven insights and personalized learning experiences.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Services</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-orange-500 transition-colors">AI Mock Interviews</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Resume Analysis</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Career Roadmap</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Skill Assessment</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Partners</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Support</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-400">&copy; 2024 Elevate Career. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z.005-.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Video Modal */}
        {showVideoModal && (
          <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000] p-4"
            onClick={() => setShowVideoModal(false)}
          >
            <div className="relative max-w-4xl w-full bg-black rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <button 
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                onClick={() => setShowVideoModal(false)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <img 
                src="https://placeholder-image-service.onrender.com/image/800x450?prompt=Professional video placeholder showing AI interview coaching session with modern interface and technology elements&id=4332144f-2c96-4ecd-87a8-f3fc9e01e22a&customer_id=cus_TAx5r6dMhaS9aT"
                alt="Professional video placeholder showing AI interview coaching session with modern interface and technology elements"
                className="w-full h-auto"
              />
              
              <div className="p-6">
                <a 
                  href="#upload-section" 
                  className="inline-block px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowVideoModal(false);
                    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ElevateCareerLanding;
