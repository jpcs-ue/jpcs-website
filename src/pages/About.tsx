import React from 'react';
import { Target, Flag } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import OfficerCard from '../components/OfficerCard';
import HeroSection from '../components/HeroSection';
import GradientSection from '../components/GradientSection';

// Officers data
const officers = [
  { 
    role: "Adviser", 
    name: "Melie Jim Sarmiento",
    year: "Faculty",
    hobbies: "Singing - Dancing - Chatting",
    futureJob: "CIO",
    motto: "Try and try until the end."
  },
  { 
    role: "President", 
    name: "Aldrin Noel Bandoy",
    year: "3rd Year",
    hobbies: "Singing - Volleyball - Valo",
    futureJob: "Cloud Engineer / UI Designer / Game Dev",
    motto: "Do it scared."
  },
  { 
    role: "VP Internal", 
    name: "Louiegie Roldan",
    year: "3rd Year",
    hobbies: "Gaming - Reading - Sleeping",
    futureJob: "QA / Game Dev / Cyber Security Analyst / Penetration Tester",
    motto: "What matters the most is having fun in what you do while having enough sleep."
  },
  { 
    role: "VP External", 
    name: "Euwin Johnmiel Leongsun",
    year: "3rd Year",
    hobbies: "Coding - Gaming - Movies",
    futureJob: "CEO / AI & Machine Learning Engineer / Backend Dev",
    motto: "You never know until you try."
  },
  { 
    role: "Secretary", 
    name: "Amir Jo-Hanz Lopez",
    year: "3rd Year",
    hobbies: "Gaming - Graphic Design - Cooking",
    futureJob: "Gastosera!",
    motto: "You don't have to be great to start, but you have to start to be great."
  },
  { 
    role: "Treasurer", 
    name: "Lixter Niño Dinawanao",
    year: "3rd Year",
    hobbies: "Gaming - Music - UI Design",
    futureJob: "Game Dev / Cyber Security Analyst",
    motto: "I put the “pro” in procastination."
  },
  { 
    role: "Auditor", 
    name: "Sean Kirby Reales",
    year: "3rd Year",
    hobbies: "Gaming - Reading - Movies",
    futureJob: "Full Stack / Game Dev / Cyber Security Analyst",
    motto: "There's no prize to perfection, only an end to pursuit."
  },
  { 
    role: "Dir. of Memberships", 
    name: "Clarissa Mae Mistica",
    year: "2nd Year",
    hobbies: "Movies - Music - Doodling",
    futureJob: "Cyber Security Analyst",
    motto: "Everything's better in Pink!"
  },
  { 
    role: "Dir. of Special Projects", 
    name: "Maria Alpha Shamira Valenzuela",
    year: "4th Year",
    hobbies: "Movies - Music",
    futureJob: "Devops Engineer",
    motto: "We can't choose where we come from, but we can choose where we go from there."
  },
  { 
    role: "Dir. of Public Relations", 
    name: "Garnette Kyle Valenzuela",
    year: "3rd Year",
    hobbies: "Music - Random Sidequests - Motorcycling",
    futureJob: "Backend Dev",
    motto: "Be thirsty for adventure."
  },
  { 
    role: "Social Media Manager", 
    name: "Mark Andrew Mateo",
    year: "3rd Year",
    hobbies: "Writing - Photography - Music",
    futureJob: "Front End / Full Stack Developer / Web Archivist",
    motto: "Deterritorialize yourself from the production of endless desires."
  },
  { 
    role: "Head of Software Development", 
    name: "Laureano Vincent Palanas",
    year: "3rd Year",
    hobbies: "Volleyball - GameDev - Playing KB & Bass",
    futureJob: "Full Stack / Game Dev / UX Design",
    motto: "I'm not number one in anything at this point in time. But that's not a reason to quit, nor is it an excuse."
  },
  { 
    role: "Head of Competitive Programming", 
    name: "John Gabrielle Valencerina",
    year: "3rd Year",
    hobbies: "Eating - Sleeping - Osu",
    futureJob: "Full Stack Dev",
    motto: "Whatever you do, keep moving."
  },
  { 
    role: "4th Year Representative", 
    name: "Shanice Anne Tabuyo",
    year: "4th Year",
    hobbies: "Pokemon Go - Beyblades - Reading",
    futureJob: "Pokemon Trainer na napilitang maging Network Engineer",
    motto: "Bloom where you are planted."
  },
  { 
    role: "3rd Year Representative", 
    name: "Gilme Sheen Mamauag",
    year: "3rd Year",
    hobbies: "Singing - Playing instruments - Volunteering",
    futureJob: "To become a successful woman in tech na may time pa rin for da world",
    motto: "Dream like Icarus, but learn from the fall."
  },
  { 
    role: "2nd Year Representative", 
    name: "Rhei Christoffe San Juan",
    year: "2nd Year",
    hobbies: "Sleeping - Eating - Watching",
    futureJob: "Hindi natin hawak ang panahon.",
    motto: "Never expect."
  },
  { 
    role: "1st Year Representative", 
    name: "Alexa Jhoanne Brosoto",
    year: "1st Year",
    hobbies: "Drawing - Cafe Hunting - Reading",
    futureJob: "Wala, gusto ko lang yumaman at mag-travel",
    motto: "Even if you look down on me, you can't judge me."
  },
];

const About: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO HEADER */}
      <HeroSection className="min-h-[50vh] py-32 flex items-center justify-center">
        <div className="text-center max-w-4xl px-4 mx-auto">
          <ScrollReveal animation="fade-up">
            <h1 className="text-white mb-6 uppercase tracking-wider text-shadow-glow">
              ABOUT US
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.2}>
            <p className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Learn about our history, mission, and the team driving JPCS UE Manila forward.
            </p>
          </ScrollReveal>
        </div>
      </HeroSection>

      {/* 2. HISTORY */}
      <GradientSection>
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="mb-8 text-[var(--foreground)]">OUR CHAPTER'S STORY</h2>
              <div className="space-y-6 text-lg text-[var(--foreground-muted)] leading-relaxed text-justify px-4 md:text-center">
                <p>
                  The Junior Philippine Computer Society - UE Manila Chapter was officially 
                  established in 2025 with a vision to revitalize ICT student engagement 
                  within the University of the East Manila.
                </p>
                <p>
                  Recognizing the need for a dedicated platform for technology enthusiasts, 
                  a group of passionate student leaders came together to form this chapter. 
                  Our goal is to bridge the gap between classroom theory and real-world 
                  application, providing a space where students can innovate, collaborate, 
                  and grow as future IT professionals.
                </p>
              </div>
            </div>
          </ScrollReveal>
      </GradientSection>

      {/* 3. MISSION & AIMS */}
      <GradientSection className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* Mission Card */}
            <ScrollReveal animation="slide-left">
              <div className="p-10 border border-[var(--border)] bg-[var(--background)] h-full shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-[var(--surface)] border border-[var(--border)]">
                    <Target size={28} className="text-[var(--accent)]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--foreground)]">Our Vision</h3>
                </div>
                <p className="font-body text-[var(--foreground-muted)] leading-relaxed text-justify">
                  Our vision is to build a vibrant community of aspiring technologists at UE Manila, fostering a culture of excellence, creativity, and ethical practice in computer science. By empowering our members to use technology for positive societal impact, we hope to be recognized as a driving force in shaping the future of innovation.
                </p>
              </div>
            </ScrollReveal>

            {/* Vision Card */}
            <ScrollReveal animation="slide-right">
              <div className="p-10 border border-[var(--border)] bg-[var(--background)] h-full shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-[var(--surface)] border border-[var(--border)]">
                     <Flag size={28} className="text-[var(--accent)]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--foreground)]">Our Mission</h3>
                </div>
                <div className="space-y-4 font-body text-[var(--foreground-muted)] leading-relaxed text-justify">
                  <p>
                    The Junior Philippine Computer Society at UE Manila is dedicated to instilling a passion for computer science in young minds by providing an inclusive environment for learning, innovation, and professional development.
                  </p>
                  <p>
                    Through engaging activities and educational initiatives, we hope to provide our members with the skills and knowledge they need to become competent technologists and responsible citizens.
                  </p>
                </div>
              </div>
            </ScrollReveal>
        </div>
      </GradientSection>

      {/* 4. OFFICERS BOARD - HIERARCHICAL */}
      <GradientSection>
          <div className="text-center mb-16">
            <h2 className="text-[var(--foreground)] mb-4 leading-tight">
              Organizational <span className="text-[var(--c-orange)]">Structure</span>
            </h2>
            <p className="font-body text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Meet the dedicated leaders and innovators driving the JPCS UE Manila Chapter for the 2025-2026 Academic Year.
            </p>
          </div>

          {/* 4.1 CHAPTER ADVISER */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-10 max-w-7xl mx-auto px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border)]" />
              <h3 className="text-lg font-bold text-[var(--c-orange)]">Chapter Adviser</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border)]" />
            </div>
            <div className="flex justify-center px-4">
              <ScrollReveal animation="fade-up">
                <OfficerCard
                  {...officers.find(o => o.role === "Adviser")!}
                  index={0}
                  image={`https://ui-avatars.com/api/?name=${officers.find(o => o.role === "Adviser")?.name}&background=random`}
                />
              </ScrollReveal>
            </div>
          </div>

          {/* 4.2 EXECUTIVE BOARD */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-10 max-w-7xl mx-auto px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border)]" />
              <h3 className="text-lg font-bold text-[var(--c-orange)]">Executive Board</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border)]" />
            </div>
            
            <div className="max-w-7xl mx-auto px-4 space-y-8">
              {/* President Row */}
              <div className="flex justify-center">
                <ScrollReveal animation="fade-up">
                  <OfficerCard
                    {...officers.find(o => o.role === "President")!}
                    index={1}
                    image={`https://ui-avatars.com/api/?name=${officers.find(o => o.role === "President")?.name}&background=random`}
                  />
                </ScrollReveal>
              </div>
              
              {/* VPs Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {officers.filter(o => o.role.includes("VP")).map((officer, i) => (
                  <ScrollReveal key={officer.role} delay={i * 0.1} animation="fade-up">
                    <OfficerCard
                      {...officer}
                      index={i + 2}
                      image={`https://ui-avatars.com/api/?name=${officer.name}&background=random`}
                    />
                  </ScrollReveal>
                ))}
              </div>

              {/* Secretary, Treasurer, Auditor Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {officers.filter(o => ["Secretary", "Treasurer", "Auditor"].includes(o.role)).map((officer, i) => (
                  <ScrollReveal key={officer.role} delay={i * 0.1} animation="fade-up">
                    <OfficerCard
                      {...officer}
                      index={i + 4}
                      image={`https://ui-avatars.com/api/?name=${officer.name}&background=random`}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>

          {/* 4.3 STANDING COMMITTEES */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-10 max-w-7xl mx-auto px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border)]" />
              <h3 className="text-lg font-bold text-[var(--c-orange)]">Standing Committees</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border)]" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
              {officers.filter(o => o.role.startsWith("Dir.")).map((officer, i) => (
                <ScrollReveal key={officer.role} delay={i * 0.1} animation="fade-up">
                  <OfficerCard
                    {...officer}
                    index={i + 7}
                    image={`https://ui-avatars.com/api/?name=${officer.name}&background=random`}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 4.4 SPECIALIZED TEAMS */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-10 max-w-7xl mx-auto px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border)]" />
              <h3 className="text-lg font-bold text-[var(--c-orange)]">Specialized Team</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border)]" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
              {officers.filter(o => !["Adviser", "President", "Secretary", "Treasurer", "Auditor"].includes(o.role) && !o.role.includes("VP") && !o.role.startsWith("Dir.") && !o.role.includes("Representative")).map((officer, i) => (
                <ScrollReveal key={officer.role} delay={i * 0.1} animation="fade-up">
                  <OfficerCard
                    {...officer}
                    index={i + 10}
                    image={`https://ui-avatars.com/api/?name=${officer.name}&background=random`}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 4.5 YEAR LEVEL REPRESENTATIVES */}
          <div>
            <div className="flex items-center gap-4 mb-10 max-w-7xl mx-auto px-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border)]" />
              <h3 className="text-lg font-bold text-[var(--c-orange)]">Year Level Representatives</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border)]" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-8xl mx-auto px-4">
              {officers.filter(o => o.role.includes("Representative")).map((officer, i) => (
                <ScrollReveal key={officer.role} delay={i * 0.1} animation="fade-up">
                  <OfficerCard
                    {...officer}
                    index={i + 13}
                    image={`https://ui-avatars.com/api/?name=${officer.name}&background=random`}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
      </GradientSection>
    </div>
  );
};

export default About;
