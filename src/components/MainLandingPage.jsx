import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import heroArtwork from '../assets/hero.png';

const GITHUB_PROFILE_API = 'https://api.github.com/users/kadamprashant1';

export default function MainLandingPage({ onLaunch3D }) {
  const [githubProfile, setGithubProfile] = useState(null);
  const [githubError, setGithubError] = useState('');
  // Reflex mini-game state
  const [reflexState, setReflexState] = useState('idle'); // idle, waiting, ready, done
  const [reflexText, setReflexText] = useState('Click to start');
  const [reflexClass, setReflexClass] = useState('');
  const [startTime, setStartTime] = useState(0);
  const [bestTime, setBestTime] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [timeoutId, setTimeoutId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadGitHubProfile = async () => {
      try {
        const response = await fetch(GITHUB_PROFILE_API, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub profile request failed (${response.status}).`);
        }

        const profile = await response.json();
        if (
          !profile ||
          typeof profile.login !== 'string' ||
          typeof profile.html_url !== 'string' ||
          typeof profile.avatar_url !== 'string' ||
          !Number.isInteger(profile.public_repos) ||
          !Number.isInteger(profile.followers)
        ) {
          throw new Error('GitHub returned an unexpected profile format.');
        }

        setGithubProfile(profile);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setGithubError(error instanceof Error ? error.message : 'GitHub profile could not be loaded.');
      }
    };

    loadGitHubProfile();
    return () => controller.abort();
  }, []);

  const handleReflexClick = () => {
    if (reflexState === 'idle' || reflexState === 'done') {
      setReflexState('waiting');
      setReflexText('Wait for green…');
      setReflexClass('text-[#D9695F]');
      const delay = 1000 + Math.random() * 2000;
      const tid = setTimeout(() => {
        setReflexState('ready');
        setStartTime(performance.now());
        setReflexText('CLICK!');
        setReflexClass('text-[#4F9E6B] text-3xl font-semibold');
      }, delay);
      setTimeoutId(tid);
    } else if (reflexState === 'waiting') {
      if (timeoutId) clearTimeout(timeoutId);
      setReflexState('done');
      setReflexText('Too soon! Click to retry');
      setReflexClass('text-[#D9695F]');
    } else if (reflexState === 'ready') {
      const reaction = Math.round(performance.now() - startTime);
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (bestTime === null || reaction < bestTime) {
        setBestTime(reaction);
      }
      setReflexState('done');
      setReflexText(`${reaction} ms`);
      setReflexClass('text-[#EDEAE0]');
    }
  };

  return (
    <div className="landing-page min-h-screen">
      {/* Sticky Navigation */}
      <nav className="landing-nav sticky top-0 z-50 flex justify-between items-center px-7 py-4">
        <a className="font-mono text-sm flex items-center gap-2 text-[#EDEAE0] no-underline font-medium hover:opacity-80 transition-opacity" href="#top">
          <span className="w-5 h-5 rounded bg-[#E8A33D] inline-block shadow-[0_0_8px_rgba(232,163,61,0.4)]"></span>
          Prashant Kadam
        </a>
        <div className="landing-nav-links hidden md:flex gap-6 text-[13.5px]">
          <a href="#about" className="hover:text-[#EDEAE0] transition-colors">About</a>
          <a href="#experience" className="hover:text-[#EDEAE0] transition-colors">Experience</a>
          <a href="#projects" className="hover:text-[#EDEAE0] transition-colors">Projects</a>
          <a href="#open-source" className="hover:text-[#EDEAE0] transition-colors">Open Source</a>
          <a href="#education" className="hover:text-[#EDEAE0] transition-colors">Education</a>
          <a href="#game-zone" className="hover:text-[#EDEAE0] transition-colors">Game Zone</a>
          <a href="#blog" className="hover:text-[#EDEAE0] transition-colors">Blog</a>
          <a href="#contact" className="hover:text-[#EDEAE0] transition-colors">Contact</a>
        </div>

      </nav>

      <div className="landing-content max-w-[1040px] mx-auto px-7" id="top">
        {/* HERO / ABOUT */}
        <section className="landing-hero pt-16 pb-8" id="about">
          <div className="landing-hero-grid">
            <div className="landing-hero-copy">
              <div className="font-mono text-xs tracking-wider uppercase mb-4 flex items-center gap-2 text-[#E8A33D]">
                <span className="w-1.5 h-1.5 rounded-full bg-current inline-block"></span>
                Software Engineer · NITK Surathkal
              </div>
              <h1 className="landing-hero-title font-serif text-3xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.08] mb-5">
                <span className="text-[#E8A33D]">Prashant Kadam</span> builds things, breaks things, and writes down what he learns.
              </h1>
              <p className="text-[#A8B0BF] text-base max-w-[620px] mb-8 leading-relaxed">
                Student @NITK, Ex - Cisco
              </p>
              <div className="flex gap-3 flex-wrap mb-10">
                <button
                  onClick={onLaunch3D}
                  className="landing-primary-button bg-[#E8A33D] hover:bg-[#f0b04a] text-[#14171C] font-mono font-semibold text-xs md:text-sm px-5 py-3 rounded-lg flex items-center gap-2 transition-all"
                >
                  <span></span> PLAY GAMES
                </button>
                <a className="landing-secondary-button border border-[rgba(237,234,224,0.18)] hover:border-[#EDEAE0] font-mono font-medium text-xs md:text-sm px-5 py-3 rounded-lg text-[#EDEAE0] no-underline transition-colors" href="#projects">
                  view projects →
                </a>
                <a className="landing-secondary-button border border-[rgba(237,234,224,0.18)] hover:border-[#EDEAE0] font-mono font-medium text-xs md:text-sm px-5 py-3 rounded-lg text-[#A8B0BF] hover:text-[#EDEAE0] no-underline transition-colors" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
            <div className="landing-hero-art" aria-hidden="true">
              <div className="landing-art-orbit landing-art-orbit-one"></div>
              <div className="landing-art-orbit landing-art-orbit-two"></div>
              <img src={heroArtwork} alt="" />
            </div>
          </div>

          {/* STAT STRIP */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[rgba(237,234,224,0.10)] pt-5">
            <div className="p-3 border-r border-b md:border-b-0 border-[rgba(237,234,224,0.10)]">
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#E8A33D]">
                {githubProfile ? githubProfile.public_repos : githubError ? 'Unavailable' : 'Loading…'}
              </div>
              <div className="text-xs text-[#8B93A1] mt-1">public repos</div>
            </div>
            <div className="p-3 md:border-r border-b md:border-b-0 border-[rgba(237,234,224,0.10)]">
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#EDEAE0]">1+</div>
              <div className="text-xs text-[#8B93A1] mt-1">Opensource PR merged</div>
            </div>
            <div className="p-3 border-r border-[rgba(237,234,224,0.10)]">
              <div className="font-mono text-xl md:text-2xl font-semibold text-[#EDEAE0]">3</div>
              <div className="text-xs text-[#8B93A1] mt-1">competitive coding profiles</div>
            </div>
          </div>
          {githubError && (
            <p className="mt-3 text-xs text-[#D9695F]" role="status">
              GitHub profile unavailable: {githubError}
            </p>
          )}
        </section>
        {/* WORK EXPERIENCE */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="experience">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-medium mb-2">Experience</h2>
            <p className="text-[#8B93A1] text-sm">Engineering roles and the work shipped in them.</p>
          </div>
          <div className="flex flex-col gap-4">
            {portfolioData.experience.map((exp) => (
              <div key={exp.id} className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] border-l-4 border-l-[#E8A33D] rounded-r-xl rounded-l-lg p-5">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-1">
                  <div className="font-mono text-sm font-semibold text-[#EDEAE0]">{exp.title}</div>
                  <span className="inline-block self-start md:self-auto bg-[#20242C] border border-[rgba(237,234,224,0.10)] px-3 py-1 rounded text-xs font-mono text-[#8B93A1] shrink-0">
                    {exp.dateRange}
                  </span>
                </div>
                <div className="text-xs text-[#E8A33D] font-mono mb-3">{exp.organization}</div>
                <ul className="list-disc list-outside ml-4 space-y-1.5 text-xs md:text-[13px] text-[#A8B0BF] leading-relaxed">
                  {Array.isArray(exp.description)
                    ? exp.description.map((desc, idx) => <li key={idx}>{desc}</li>)
                    : <li>{exp.description}</li>}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="projects">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-medium mb-2">Projects</h2>
            <p className="text-[#8B93A1] text-sm max-w-[520px]">
              A mix of applied ML, tooling, and Android work — pulled from public repos.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {portfolioData.projects.map((proj) => (
              <div key={proj.id} className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] rounded-xl p-5 flex flex-col gap-3 transition-all hover:-translate-y-1 hover:border-[rgba(232,163,61,0.4)]">
                <div className="flex justify-between items-start gap-2">
                  <div className="font-mono text-[13.5px] font-medium text-[#EDEAE0] truncate">{proj.title}</div>
                  <div className="flex items-center gap-1.5 text-[11.5px] text-[#8B93A1] shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#E8A33D]"></span>
                    {proj.tags[0] || 'Code'}
                  </div>
                </div>
                <p className="text-[#8B93A1] text-xs leading-relaxed flex-1">{proj.description}</p>
                <div className="flex justify-between items-center gap-3 pt-2 border-t border-[rgba(237,234,224,0.10)] text-xs">
                  <span className="font-mono text-[#8B93A1] min-w-0">{proj.tags.slice(1).join(' · ')}</span>
                  <div className="flex items-center gap-3 shrink-0 font-mono text-[11.5px] font-medium">
                    {proj.liveLink && (
                      <a href={proj.liveLink} target="_blank" rel="noreferrer" className="text-[#4F9E6B] hover:underline">
                        Live ↗
                      </a>
                    )}
                    {proj.sourceLink && (
                      <a href={proj.sourceLink} target="_blank" rel="noreferrer" className="text-[#E8A33D] hover:underline">
                        Source →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OPEN SOURCE */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="open-source">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-medium mb-2">Open Source</h2>
            <p className="text-[#8B93A1] text-sm">Contributions upstream, not just personal repos.</p>
          </div>
          <div className="bg-[#1B1F26] border border-[rgba(237,234,224,0.10)] border-l-4 border-l-[#4F9E6B] rounded-r-lg p-5">
            <div className="font-mono text-xs text-[#8B93A1] mb-2">
              @@ <b className="text-[#EDEAE0]">lexiforest/curl_cffi</b> · AsyncSession @@
            </div>
            <div className="text-sm mb-3">
                Implemented async connection upkeep using <code className="bg-[#20242C] px-1.5 py-0.5 rounded text-[#E8A33D] font-mono text-xs">curl_easy_upkeep</code> to enable keep-alive functionality and HTTP/2 PING frames for pooled connections.
            </div>
            <a
              href="https://github.com/lexiforest/curl_cffi/pull/640/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#E8A33D] hover:underline"
            >
              Source →
            </a>  
            <div className="flex gap-4 items-center font-mono text-[11.5px]">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] text-[#4F9E6B] bg-[rgba(79,158,107,0.12)]">
                ✓ merged · PR #640
              </span>
            </div>
          </div>
          <p className="mt-4 text-xs md:text-sm text-[#8B93A1]">
            Also active on{' '}
            <a href="https://leetcode.com/u/Oxima_e/" target="_blank" rel="noreferrer" className="text-[#E8A33D] font-medium hover:underline">LeetCode (1700+)</a>,{' '}
            <a href="https://codeforces.com/profile/kadamprashantnotofficial" target="_blank" rel="noreferrer" className="text-[#E8A33D] font-medium hover:underline">Codeforces (1100+)</a>, 
            <a href="https://cp.certmetrics.com/cisco/en/public/verify/credential/0566bd6ec787438d9aaf9faaae031e65" target="_blank" rel="noreferrer" className="text-[#E8A33D] font-medium hover:underline">Cisco CCNA</a>, and{' '}
            <a href="https://cp.certmetrics.com/cisco/en/public/verify/credential/e161f189957e403182a6f92810b4e5df" target="_blank" rel="noreferrer" className="text-[#E8A33D] font-medium hover:underline">Cisco DevNet Certified</a>.
          </p>
        </section>

        {/* EDUCATION SECTION */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="education">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-medium mb-2">Education</h2>
            <p className="text-[#8B93A1] text-sm">Academic foundations and specialized degree programs.</p>
          </div>
          <div className="flex flex-col gap-4">
            {portfolioData.education.map((edu) => (
              <div key={edu.id} className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-sm font-semibold text-[#EDEAE0] mb-1">{edu.degree}</div>
                  <div className="text-xs text-[#8B93A1] font-mono mb-2">{edu.institution}</div>
                  {edu.notable && <div className="text-xs text-[#E8A33D] font-mono">{edu.notable}</div>}
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-block bg-[#20242C] border border-[rgba(237,234,224,0.10)] px-3 py-1 rounded text-xs font-mono text-[#8B93A1]">
                    {edu.dateRange}
                  </span>
                  {edu.grade && <div className="text-xs font-mono text-[#4F9E6B] mt-1">{edu.grade}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GAME ZONE */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="game-zone">
          <div className="mb-7">
            <span className="inline-block font-mono text-[10px] text-[#9E8CD9] bg-[rgba(158,140,217,0.14)] px-2.5 py-1 rounded-full uppercase tracking-wider mb-3">
              Interactive Arcade
            </span>
            <h2 className="font-serif text-2xl font-medium mb-2">Game Zone</h2>
            <p className="text-[#8B93A1] text-sm max-w-[520px]">
              Explore interactive 3D simulations and mini-games built directly into the browser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CABINET 1: 3D SPACE SHUTTLE SIMULATOR */}
            <div className="bg-gradient-to-b from-[#1B1F26] to-[#20242C] border border-[rgba(0,240,255,0.4)] rounded-2xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.1)]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-mono text-[10px] text-[#00f0ff] bg-[rgba(0,240,255,0.1)] px-2 py-0.5 rounded border border-[#00f0ff]/30 uppercase tracking-widest">
                    3D Simulation Mode
                  </span>
                  <h3 className="font-mono text-lg font-bold text-[#EDEAE0] mt-2">Space Shuttle Simulator</h3>
                </div>
                <span className="text-2xl">🚀</span>
              </div>
              
              <div className="bg-[#0C0E12] border border-[rgba(237,234,224,0.15)] rounded-lg p-4 font-mono text-xs space-y-2 text-[#8B93A1]">
                <div className="flex justify-between text-[#EDEAE0]">
                  <span>SHUTTLE MODEL:</span>
                  <span className="text-[#00f0ff]">WHITE ORBITAL CLASS</span>
                </div>
                <div className="flex justify-between text-[#EDEAE0]">
                  <span>CONTROLS:</span>
                  <span className="text-[#E8A33D]">WASD / TOUCH D-PAD</span>
                </div>
                <div className="flex justify-between text-[#EDEAE0]">
                  <span>ENGINE:</span>
                  <span className="text-[#4F9E6B]">REACT THREE FIBER</span>
                </div>
                <p className="pt-2 text-[11px] text-[#8B93A1] leading-relaxed">
                  Pilot the white Space Shuttle to orbital data stations. Touch overlay & hold-to-boost enabled.
                </p>
              </div>

              <button 
                onClick={onLaunch3D}
                className="w-full bg-[#E8A33D] hover:bg-[#f0b04a] text-[#14171C] font-mono font-bold text-sm py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <span></span> LAUNCH 3D MISSION [FULLSCREEN]
              </button>
            </div>

            {/* CABINET 2: REFLEX TESTER */}
            <div className="bg-gradient-to-b from-[#1B1F26] to-[#20242C] border border-[rgba(237,234,224,0.18)] rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-mono text-[10px] text-[#E8A33D] bg-[rgba(232,163,61,0.1)] px-2 py-0.5 rounded border border-[#E8A33D]/30 uppercase tracking-widest">
                    Mini-Game
                  </span>
                  <h3 className="font-mono text-lg font-bold text-[#EDEAE0] mt-2">Reflex.exe</h3>
                </div>
                <span className="text-2xl">⚡</span>
              </div>

              <div 
                onClick={handleReflexClick}
                className="aspect-video bg-[#0C0E12] border border-[rgba(237,234,224,0.18)] rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer select-none p-4 text-center hover:border-[#E8A33D] transition-colors relative overflow-hidden"
              >
                <div className="font-mono text-[10px] text-[#8B93A1] uppercase tracking-wider">Reflex Test</div>
                <div className={`font-mono text-sm md:text-base ${reflexClass}`}>
                  {reflexText}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="bg-[#1B1F26] border border-[rgba(237,234,224,0.15)] rounded-lg p-2.5">
                  <div className="text-[10px] text-[#8B93A1] uppercase">Best Time</div>
                  <div className="text-base text-[#E8A33D] mt-0.5">{bestTime ? `${bestTime} ms` : '— ms'}</div>
                </div>
                <div className="bg-[#1B1F26] border border-[rgba(237,234,224,0.15)] rounded-lg p-2.5">
                  <div className="text-[10px] text-[#8B93A1] uppercase">Attempts</div>
                  <div className="text-base text-[#EDEAE0] mt-0.5">{attempts}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOG SECTION */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="blog">
          <div className="mb-7">
            <span className="inline-block font-mono text-[10px] text-[#9E8CD9] bg-[rgba(158,140,217,0.14)] px-2.5 py-1 rounded-full uppercase tracking-wider mb-3">
              Technical Writing
            </span>
            <h2 className="font-serif text-2xl font-medium mb-2">Blog</h2>
            <p className="text-[#8B93A1] text-sm">Notes on what got built, and what broke along the way.</p>
          </div>
          <div className="flex flex-col">
            <a
              href={`${import.meta.env.BASE_URL}src/Blog/redis_caching.html`}
              className="flex justify-between items-baseline gap-4 py-4 border-b border-[rgba(237,234,224,0.10)] text-[#EDEAE0] no-underline"
            >
              <span className="text-sm font-medium text-left hover:text-[#E8A33D] transition-colors">
                Cutting API latency 85% with a Redis caching layer
              </span>
              <span className="font-mono text-xs text-[#8B93A1] shrink-0">Read article →</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}src/Blog/curl_cffi_blog.html`}
              className="flex justify-between items-baseline gap-4 py-4 border-b border-[rgba(237,234,224,0.10)] text-[#EDEAE0] no-underline"
            >
              <span className="text-sm font-medium text-left hover:text-[#E8A33D] transition-colors">
                What I learned sending my first upstream PR to curl_cffi
              </span>
              <span className="font-mono text-xs text-[#8B93A1] shrink-0">Read article →</span>
            </a>
            <div className="flex justify-between items-baseline gap-4 py-4 border-b border-[rgba(237,234,224,0.10)]">
              <span className="text-sm font-medium">Measuring cyclomatic complexity across a GitHub org with Radon & Streamlit</span>
              <span className="font-mono text-xs text-[#8B93A1]">Draft</span>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="py-16 border-t border-[rgba(237,234,224,0.10)]" id="contact">
          <div className="mb-7">
            <h2 className="font-serif text-2xl font-medium mb-2">Contact</h2>
            <p className="text-[#8B93A1] text-sm">Fastest way to reach me is LinkedIn, GitHub, or Email.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <a className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] hover:border-[#E8A33D] rounded-xl p-5 flex justify-between items-center text-none transition-colors" href={githubProfile?.html_url || portfolioData.profile.github} target="_blank" rel="noreferrer">
              <div className="flex items-center gap-3 min-w-0">
                {githubProfile && (
                  <img
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                    src={githubProfile.avatar_url}
                    alt=""
                  />
                )}
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">
                    {githubProfile?.name || githubProfile?.login || 'GitHub'}
                  </div>
                  <div className="font-mono text-xs text-[#8B93A1] mt-0.5">
                    @{githubProfile?.login || 'kadamprashant1'}
                    {githubProfile && ` · ${githubProfile.followers} followers`}
                  </div>
                  {githubProfile?.bio && (
                    <div className="text-xs text-[#8B93A1] mt-1 truncate">{githubProfile.bio}</div>
                  )}
                </div>
              </div>
              <span className="text-[#E8A33D] font-mono">→</span>
            </a>
            <a className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] hover:border-[#E8A33D] rounded-xl p-5 flex justify-between items-center text-none transition-colors" href="https://www.linkedin.com/in/prashant-kadam-12552721a/" target="_blank" rel="noreferrer">
              <div>
                <div className="text-sm font-medium">LinkedIn</div>
                <div className="font-mono text-xs text-[#8B93A1] mt-0.5">prashant-kadam-12552721a</div>
              </div>
              <span className="text-[#E8A33D] font-mono">→</span>
            </a>
            <a className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] hover:border-[#E8A33D] rounded-xl p-5 flex justify-between items-center text-none transition-colors" href="mailto:kadamprashantnotofficial@gmail.com">
              <div>
                <div className="text-sm font-medium">Email</div>
                <div className="font-mono text-xs text-[#8B93A1] mt-0.5">kadamprashantnotofficial@gmail.com</div>
              </div>
              <span className="text-[#E8A33D] font-mono">→</span>
            </a>
            <a className="bg-[#1B1F26] border border-[rgba(237,234,224,0.18)] hover:border-[#E8A33D] rounded-xl p-5 flex justify-between items-center text-none transition-colors" href="https://orcid.org/0009-0009-9625-6468" target="_blank" rel="noreferrer">
              <div>
                <div className="text-sm font-medium">ORCID</div>
                <div className="font-mono text-xs text-[#8B93A1] mt-0.5">0009-0009-9625-6468</div>
              </div>
              <span className="text-[#E8A33D] font-mono">→</span>
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-9 border-t border-[rgba(237,234,224,0.10)] text-center font-mono text-xs text-[#8B93A1]">
          built with intent, not a template · Prashant Kadam © 2026
        </footer>
      </div>
    </div>
  );
}
