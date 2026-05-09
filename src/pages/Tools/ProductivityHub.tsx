import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, Timer, BookOpen, ChevronRight, Activity, HelpCircle, X, CheckCircle2, Flame } from 'lucide-react';
import PomodoroTimer from './PomodoroTimer';
import AssignmentTracker from './AssignmentTracker';
import StudySessionPlanner from './StudySessionPlanner';
import ScrollReveal from '../../components/ui/ScrollReveal';

type HubTab = 'planner' | 'timer' | 'tracker';

interface FocusSessionRecord {
  timestamp: string;
  date: string;
  subject: string | null;
  duration: number;
  source: 'manual' | 'planned';
  note?: string;
}

interface AssignmentRecord {
  completed: boolean;
}

interface ProductivitySnapshot {
  todayMinutes: number;
  weekMinutes: number;
  sessionsToday: number;
  completedAssignments: number;
  totalAssignments: number;
  activeStreakDays: number;
  dailyGoal: number;
  goalProgress: number;
  weeklyConsistency: number;
  goalHitDays: number;
  bestDayLabel: string;
  bestDayMinutes: number;
  trend: Array<{ date: string; label: string; minutes: number }>;
}

const ProductivityHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HubTab>('timer');
  const [showHelp, setShowHelp] = useState(false);
  const [snapshot, setSnapshot] = useState<ProductivitySnapshot>({
    todayMinutes: 0,
    weekMinutes: 0,
    sessionsToday: 0,
    completedAssignments: 0,
    totalAssignments: 0,
    activeStreakDays: 0,
    dailyGoal: 120,
    goalProgress: 0,
    weeklyConsistency: 0,
    goalHitDays: 0,
    bestDayLabel: '-',
    bestDayMinutes: 0,
    trend: []
  });

  const steps = [
    { id: 'timer', label: 'Focus', icon: Timer, desc: 'Start now' },
    { id: 'planner', label: 'Plan', icon: Calendar, desc: 'Optional schedule' },
    { id: 'tracker', label: 'Tasks', icon: BookOpen, desc: 'Optional tracking' },
  ] as const;

  const refreshSnapshot = useCallback(() => {
    const historyRaw = localStorage.getItem('jpcs-ue-pomodoro-history');
    const assignmentsRaw = localStorage.getItem('jpcs-ue-assignments');
    const dailyGoalRaw = localStorage.getItem('jpcs-ue-pomodoro-daily-goal');
    const history = historyRaw ? (JSON.parse(historyRaw) as FocusSessionRecord[]) : [];
    const assignments = assignmentsRaw ? (JSON.parse(assignmentsRaw) as AssignmentRecord[]) : [];
    const parsedGoal = dailyGoalRaw ? parseInt(dailyGoalRaw, 10) : 120;
    const dailyGoal = Number.isFinite(parsedGoal) && parsedGoal > 0 ? parsedGoal : 120;

    const today = new Date();
    const todayKey = today.toISOString().slice(0, 10);
    const weekStart = new Date();
    weekStart.setDate(today.getDate() - 6);
    weekStart.setHours(0, 0, 0, 0);

    const todayEntries = history.filter(entry => entry.date === todayKey);
    const weekEntries = history.filter(entry => new Date(entry.timestamp) >= weekStart);
    const todayMinutes = todayEntries.reduce((sum, entry) => sum + entry.duration, 0);
    const weekMinutes = weekEntries.reduce((sum, entry) => sum + entry.duration, 0);

    const trend = Array.from({ length: 7 }, (_, index) => {
      const day = new Date();
      day.setDate(today.getDate() - (6 - index));
      const dayKey = day.toISOString().slice(0, 10);
      const minutes = history
        .filter(entry => entry.date === dayKey)
        .reduce((sum, entry) => sum + entry.duration, 0);

      return {
        date: dayKey,
        label: day.toLocaleDateString('en-US', { weekday: 'short' }),
        minutes
      };
    });

    const goalHitDays = trend.filter(day => day.minutes >= dailyGoal).length;
    const weeklyConsistency = Math.round((goalHitDays / 7) * 100);
    const bestDay = trend.reduce((best, current) => (current.minutes > best.minutes ? current : best), trend[0] || { label: '-', minutes: 0, date: '' });

    const activeDays = new Set(history.map(entry => entry.date)).size;

    setSnapshot({
      todayMinutes,
      weekMinutes,
      sessionsToday: todayEntries.length,
      completedAssignments: assignments.filter(item => item.completed).length,
      totalAssignments: assignments.length,
      activeStreakDays: activeDays,
      dailyGoal,
      goalProgress: Math.min(100, Math.round((todayMinutes / dailyGoal) * 100)),
      weeklyConsistency,
      goalHitDays,
      bestDayLabel: bestDay.label,
      bestDayMinutes: bestDay.minutes,
      trend
    });
  }, []);

  const trendMax = snapshot.trend.reduce((max, day) => Math.max(max, day.minutes), 0);

  useEffect(() => {
    const handleSwitchToTimer = () => setActiveTab('timer');
    const handleSwitchToPlanner = () => setActiveTab('planner');
    const handleHubSwitch = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab: HubTab }>;
      if (customEvent.detail.tab) setActiveTab(customEvent.detail.tab);
    };

    window.addEventListener('jpcs-ue-pomodoro-start', handleSwitchToTimer);
    window.addEventListener('jpcs-ue-add-to-planner', handleSwitchToPlanner);
    window.addEventListener('jpcs-ue-hub-switch', handleHubSwitch);
    window.addEventListener('jpcs-ue-session-complete', refreshSnapshot);
    window.addEventListener('jpcs-ue-assignments-updated', refreshSnapshot);
    window.addEventListener('storage', refreshSnapshot);
    
    return () => {
      window.removeEventListener('jpcs-ue-pomodoro-start', handleSwitchToTimer);
      window.removeEventListener('jpcs-ue-add-to-planner', handleSwitchToPlanner);
      window.removeEventListener('jpcs-ue-hub-switch', handleHubSwitch);
      window.removeEventListener('jpcs-ue-session-complete', refreshSnapshot);
      window.removeEventListener('jpcs-ue-assignments-updated', refreshSnapshot);
      window.removeEventListener('storage', refreshSnapshot);
    };
  }, [refreshSnapshot]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refreshSnapshot();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [refreshSnapshot]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <ScrollReveal animation="fade-up">
        <div className="grid grid-cols-2 lg:grid-cols-8 gap-4">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Today Focus</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.todayMinutes}m</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Today Sessions</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.sessionsToday}</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">7-Day Focus</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.weekMinutes}m</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Task Progress</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.completedAssignments}/{snapshot.totalAssignments}</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5 col-span-2 lg:col-span-1">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Active Days</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.activeStreakDays}</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5 col-span-2 lg:col-span-1">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Goal Progress</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.goalProgress}%</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5 col-span-1">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Consistency</p>
            <p className="font-logo text-3xl mt-2 text-[var(--foreground)]">{snapshot.weeklyConsistency}%</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:p-5 col-span-1">
            <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">Best Day</p>
            <p className="font-logo text-2xl mt-2 text-[var(--foreground)]">{snapshot.bestDayLabel}</p>
            <p className="text-[9px] text-[var(--foreground-muted)] mt-1">{snapshot.bestDayMinutes}m</p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal animation="fade-up">
        <div className="border border-[var(--border)] bg-[var(--surface)] p-5 lg:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">7-Day Trend</p>
              <p className="text-xs text-[var(--foreground-muted)] mt-1">{snapshot.goalHitDays}/7 days hit your {snapshot.dailyGoal}m goal this week</p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 lg:gap-3 h-32 items-end">
            {snapshot.trend.map(day => {
              const denominator = Math.max(trendMax, snapshot.dailyGoal, 1);
              const heightPercent = Math.max(6, Math.round((day.minutes / denominator) * 100));
              const reachedGoal = day.minutes >= snapshot.dailyGoal;

              return (
                <div key={day.date} className="flex flex-col items-center gap-2">
                  <div className="w-full h-24 bg-[var(--background)] flex items-end">
                    <div
                      className={`w-full transition-all duration-500 ${reachedGoal ? 'bg-[var(--primary)]' : 'bg-[var(--primary)]/50'}`}
                      style={{ height: `${heightPercent}%` }}
                      title={`${day.minutes} minutes`}
                    />
                  </div>
                  <p className="text-[9px] uppercase tracking-widest text-[var(--foreground-muted)] font-heading">{day.label}</p>
                  <p className="text-[9px] text-[var(--foreground-muted)]">{day.minutes}m</p>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Unified Workflow Navigation */}
      <div className="bg-[var(--surface)] border border-[var(--border)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-[var(--border)]" />
        <div className="flex flex-col lg:flex-row items-stretch">
          <div className="p-6 lg:p-8 lg:border-r border-[var(--border)] flex items-center justify-between lg:justify-start gap-4 bg-[var(--background)]/50">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-[var(--primary)]/10 text-[var(--primary)] rounded-xl">
                 <Activity size={24} />
               </div>
               <div>
                 <h3 className="font-heading text-xs uppercase tracking-[0.2em] font-bold">Productivity Hub</h3>
                 <p className="text-[10px] text-[var(--foreground-muted)] uppercase tracking-widest mt-0.5">Focus First, Plan When Needed</p>
               </div>
             </div>
             <button 
               onClick={() => setShowHelp(true)}
               className="p-2 text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
               title="How to use the Productivity Hub"
             >
               <HelpCircle size={20} />
             </button>
          </div>

          <div className="flex-1 flex flex-col md:flex-row">
            {steps.map((step, index) => {
              const isActive = activeTab === step.id;
              
              return (
                <button 
                  key={step.id}
                  onClick={() => setActiveTab(step.id)}
                  className={`flex-1 flex flex-col items-center justify-center p-6 transition-all relative group overflow-hidden ${
                    isActive ? 'bg-[var(--background)]' : 'hover:bg-[var(--background)]/30'
                  }`}
                >
                  {/* Step Number Badge */}
                  <div className={`absolute top-4 left-4 text-[10px] font-logo opacity-20 ${isActive ? 'opacity-100 text-[var(--primary)]' : ''}`}>
                    0{index + 1}
                  </div>

                  <div className={`p-3 rounded-full mb-3 transition-transform group-hover:scale-110 ${
                    isActive ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20' : 'text-[var(--foreground-muted)]'
                  }`}>
                    <step.icon size={20} />
                  </div>

                  <div className="text-center">
                    <span className={`block font-heading text-[10px] uppercase tracking-[0.2em] font-bold transition-colors ${
                      isActive ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'
                    }`}>
                      {step.label}
                    </span>
                    <span className="block text-[8px] uppercase tracking-widest opacity-40 mt-1">
                      {step.desc}
                    </span>
                  </div>

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[var(--primary)]" />
                  )}

                  {/* Connector Arrow for large screens */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-20 text-[var(--border)]">
                      <ChevronRight size={24} strokeWidth={1} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative min-h-[600px]">
        {/* We use hidden class instead of conditional rendering to keep components mounted and listening for events */}
        <div className={activeTab === 'planner' ? 'block' : 'hidden'}>
          <ScrollReveal animation="fade-in">
            <StudySessionPlanner />
          </ScrollReveal>
        </div>
        <div className={activeTab === 'timer' ? 'block' : 'hidden'}>
          <ScrollReveal animation="fade-in">
            <PomodoroTimer />
          </ScrollReveal>
        </div>
        <div className={activeTab === 'tracker' ? 'block' : 'hidden'}>
          <ScrollReveal animation="fade-in">
            <AssignmentTracker />
          </ScrollReveal>
        </div>
      </div>

      {showHelp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowHelp(false)}>
          <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-2xl overflow-hidden shadow-2xl animate-scale" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-3 text-[var(--primary)]">
                <HelpCircle size={24} />
                <h3 className="font-heading text-lg uppercase tracking-widest font-bold">The Productivity Workflow</h3>
              </div>
              <button onClick={() => setShowHelp(false)} className="p-2 hover:bg-[var(--background)] rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
              {[
                { step: '01', title: 'Start Focusing Immediately', desc: 'Open Focus and run a standard Pomodoro with zero setup. This is the default path when you just need to start.', icon: Timer },
                { step: '02', title: 'Optionally Plan A Session', desc: 'Use Plan when you want a structured block sequence with built-in breaks for multiple subjects.', icon: Calendar },
                { step: '03', title: 'Optionally Track Tasks', desc: 'Use Tasks if you want assignment-level tracking and completion prompts after focus sessions.', icon: CheckCircle2 },
                { step: '04', title: 'Review Your Momentum', desc: 'Use the hub snapshot cards to check daily and weekly focus minutes and keep your streak moving.', icon: Flame }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center rounded-xl font-logo text-xl">
                    {item.step}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading text-sm uppercase tracking-widest font-bold flex items-center gap-2">
                       <item.icon size={16} /> {item.title}
                    </h4>
                    <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-[var(--background)]/50 border-t border-[var(--border)] text-center">
              <button 
                onClick={() => setShowHelp(false)}
                className="px-8 py-3 bg-[var(--primary)] text-white font-heading text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
              >
                Got it, Let's Work
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductivityHub;
