import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { ideaService } from '../services/ideaService';
import IdeaCard from '../components/IdeaCard';
import AuthModal from '../components/AuthModal';
import Login from './Login';
import Register from './Register';
import heroImage from '../assets/img22.jpg';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalIdeas: 0, approved: 0, implemented: 0, totalVotes: 0 });
  const [featuredIdeas, setFeaturedIdeas] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, ideasData] = await Promise.all([
          dashboardService.getStatistics(),
          ideaService.getIdeas({ sort: 'votes', limit: 3 })
        ]);
        setStats(statsData);
        setFeaturedIdeas(ideasData.ideas || []);
      } catch (err) {
        console.error('Failed to load home page data:', err);
      }
    };
    fetchData();
  }, []);

  const openLogin = () => { setShowRegisterModal(false); setShowLoginModal(true); };
  const openRegister = () => { setShowLoginModal(false); setShowRegisterModal(true); };

  const statItems = [
    { label: 'Ideas Submitted', value: stats.totalIdeas || 0, accent: 'text-slate-900', border: 'border-t-blue-600' },
    { label: 'Approved Projects', value: stats.approved || 0, accent: 'text-emerald-600', border: 'border-t-emerald-500' },
    { label: 'Implemented', value: stats.implemented || 0, accent: 'text-blue-600', border: 'border-t-indigo-600' },
    { label: 'Student Votes', value: stats.totalVotes || 0, accent: 'text-violet-600', border: 'border-t-violet-500' },
  ];

  const steps = [
    {
      num: '01',
      title: 'Identify',
      desc: 'Find a campus or community problem that needs a creative solution.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      )
    },
    {
      num: '02',
      title: 'Submit',
      desc: 'Propose your innovative solution with details, technologies, and expected impact.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
      )
    },
    {
      num: '03',
      title: 'Collaborate',
      desc: 'Students discover and support ideas through upvoting and feedback.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
      )
    },
    {
      num: '04',
      title: 'Implement',
      desc: 'Track ideas from submission through review to real-world implementation.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
      )
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 border-b border-blue-950/50">
        {/* Subtle decorative glow elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-blue-500/15 border border-blue-400/30 rounded-full mb-5 shadow-sm">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-blue-200 text-xs sm:text-sm font-semibold tracking-wide">Campus Innovation Platform</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold text-white tracking-tight leading-tight mb-5">
                Turn Campus Problems
                <span className="block text-blue-400 mt-1">Into Innovation</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-slate-200 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Identify campus and community challenges, submit creative solutions, explore peer projects, vote on impactful ideas, and track progress from initial review to campus-wide implementation.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/ideas"
                  className="w-full sm:w-auto px-7 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all text-center no-underline shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40"
                >
                  Explore Ideas
                </Link>
                {isAuthenticated ? (
                  <Link
                    to="/submit"
                    className="w-full sm:w-auto px-7 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-center no-underline border border-white/20 backdrop-blur-sm"
                  >
                    Submit Your Idea
                  </Link>
                ) : (
                  <button
                    onClick={openRegister}
                    className="w-full sm:w-auto px-7 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
                  >
                    Submit Your Idea
                  </button>
                )}
              </div>
            </div>

            {/* Right Hero Image Column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-none p-2 bg-white/5 border border-white/20 rounded-2xl shadow-2xl backdrop-blur-md">
                <img
                  src={heroImage}
                  alt="Students collaborating around an innovative idea"
                  className="w-full h-auto object-cover rounded-xl shadow-md border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATISTICS SECTION - Light Blue Background */}
      <section className="bg-gradient-to-r from-blue-50/90 via-indigo-50/60 to-blue-50/90 py-10 sm:py-12 border-b border-blue-100 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {statItems.map((item) => (
              <div
                key={item.label}
                className={`bg-white rounded-xl border border-blue-100 border-t-4 ${item.border} shadow-sm hover:shadow-md transition-shadow p-5 text-center`}
              >
                <p className={`text-2xl sm:text-3xl font-extrabold ${item.accent}`}>{item.value}</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW THE HUB WORKS - Very Light Blue/Gray Background */}
      <section className="bg-slate-100/75 py-14 sm:py-16 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
              Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">How The Hub Works</h2>
            <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base mt-1">
              From identifying a campus challenge to seeing it implemented, the platform guides every step.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center mb-4">
                    {step.icon}
                  </div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Step {step.num}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROPOSALS - Light Tinted Background */}
      {featuredIdeas.length > 0 && (
        <section className="bg-gradient-to-b from-blue-50/40 via-slate-50 to-slate-100/40 py-14 sm:py-16 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
                Community Spotlight
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Featured Proposals</h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1">Top-voted innovation ideas from the campus community</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredIdeas.map((idea) => (
                <IdeaCard key={idea._id} idea={idea} />
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/ideas"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-300 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 shadow-sm hover:shadow transition-all no-underline text-sm"
              >
                View All Proposals
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 5. CTA SECTION - Deep Blue / Royal Navy */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-950 rounded-3xl p-8 sm:p-12 text-center shadow-xl border border-blue-500/20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
              Have an idea that could improve campus life?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Your innovation could make a real difference. Submit your proposal and let the student community rally behind it.
            </p>
            {isAuthenticated ? (
              <Link
                to="/submit"
                className="inline-block px-8 py-3.5 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-all no-underline shadow-md hover:shadow-lg"
              >
                Submit Your Idea
              </Link>
            ) : (
              <button
                onClick={openRegister}
                className="px-8 py-3.5 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                Submit Your Idea
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 6. FOOTER - Dark Navy */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">CI</span>
                </div>
                <span className="text-lg font-bold text-white tracking-tight">Campus Innovation Hub</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                A collaborative platform for students and faculty to propose, explore, and implement ideas that make campus life better.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Platform Navigation</h4>
              <ul className="space-y-2.5">
                <li><Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors no-underline">Home</Link></li>
                <li><Link to="/ideas" className="text-sm text-slate-400 hover:text-white transition-colors no-underline">Explore Ideas</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">User Access</h4>
              <ul className="space-y-2.5">
                {isAuthenticated ? (
                  <>
                    <li><Link to="/submit" className="text-sm text-slate-400 hover:text-white transition-colors no-underline">Submit Idea</Link></li>
                    <li><Link to="/my-ideas" className="text-sm text-slate-400 hover:text-white transition-colors no-underline">My Proposals</Link></li>
                  </>
                ) : (
                  <>
                    <li><button onClick={openLogin} className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">Login</button></li>
                    <li><button onClick={openRegister} className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">Register</button></li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-6 text-center">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Campus Innovation Hub. Built for university academic innovation.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modals */}
      {showLoginModal && (
        <AuthModal onClose={() => setShowLoginModal(false)}>
          <Login isModal closeModal={() => setShowLoginModal(false)} onSwitchToRegister={openRegister} />
        </AuthModal>
      )}
      {showRegisterModal && (
        <AuthModal onClose={() => setShowRegisterModal(false)}>
          <Register isModal closeModal={() => setShowRegisterModal(false)} onSwitchToLogin={openLogin} />
        </AuthModal>
      )}
    </div>
  );
};

export default Home;
