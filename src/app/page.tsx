"use client";

import { useState, useEffect, useMemo } from "react";
import { AudioFileCard } from "@/components/AudioFileCard";
import { Toast } from "@/components/Toast";
import { cn } from "@/lib/utils";

const INITIAL_ITEMS = [
  {
    id: "1",
    name: "Tech_Podcast_Episode_47_Master.wav",
    date: "2024-03-15",
    duration: "45:32",
    integratedLufs: -16.2,
    truePeak: -1.1,
    loudnessRange: 8.4,
    platform: "Apple Podcasts" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 60 + 20)
  },
  {
    id: "2",
    name: "YouTube_Intro_Music_2024.mp3",
    date: "2024-03-14",
    duration: "0:15",
    integratedLufs: -13.8,
    truePeak: -0.5,
    loudnessRange: 4.2,
    platform: "YouTube" as const,
    status: "warning" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 80 + 10)
  },
  {
    id: "3",
    name: "Interview_Sarah_Chen_Final.aiff",
    date: "2024-03-13",
    duration: "32:18",
    integratedLufs: -16.1,
    truePeak: -1.5,
    loudnessRange: 6.8,
    platform: "Apple Podcasts" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 40 + 30)
  },
  {
    id: "4",
    name: "Commercial_Spot_30sec.wav",
    date: "2024-03-12",
    duration: "0:30",
    integratedLufs: -23.5,
    truePeak: -2.1,
    loudnessRange: 3.1,
    platform: "Broadcast" as const,
    status: "warning" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 70 + 15)
  },
  {
    id: "5",
    name: "Synthwave_Mix_Master_v2.wav",
    date: "2024-03-11",
    duration: "4:23",
    integratedLufs: -11.2,
    truePeak: 0.8,
    loudnessRange: 12.5,
    platform: "Spotify" as const,
    status: "error" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 90 + 5)
  },
  {
    id: "6",
    name: "Voiceover_Demo_Reel_2024.mp3",
    date: "2024-03-10",
    duration: "2:45",
    integratedLufs: -18.3,
    truePeak: -3.2,
    loudnessRange: 5.4,
    platform: "YouTube" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 50 + 25)
  },
  {
    id: "7",
    name: "Field_Recording_Nature_Session.wav",
    date: "2024-03-09",
    duration: "12:00",
    integratedLufs: -22.1,
    truePeak: -4.5,
    loudnessRange: 14.2,
    platform: "Broadcast" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 30 + 10)
  },
  {
    id: "8",
    name: "Drum_Loop_120bpm_Processed.wav",
    date: "2024-03-08",
    duration: "0:08",
    integratedLufs: -9.5,
    truePeak: -0.2,
    loudnessRange: 2.1,
    platform: "Spotify" as const,
    status: "error" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 85 + 10)
  },
  {
    id: "9",
    name: "Podcast_Outro_Music_Final.mp3",
    date: "2024-03-07",
    duration: "0:45",
    integratedLufs: -15.8,
    truePeak: -1.3,
    loudnessRange: 7.2,
    platform: "Apple Podcasts" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 60 + 20)
  },
  {
    id: "10",
    name: "Audiobook_Chapter_12_Narration.wav",
    date: "2024-03-06",
    duration: "18:42",
    integratedLufs: -19.5,
    truePeak: -2.8,
    loudnessRange: 6.1,
    platform: "Apple Podcasts" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 45 + 25)
  },
  {
    id: "11",
    name: "Bass_Guitar_Solo_Session_Take3.aiff",
    date: "2024-03-05",
    duration: "3:15",
    integratedLufs: -12.4,
    truePeak: -0.8,
    loudnessRange: 9.8,
    platform: "YouTube" as const,
    status: "warning" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 75 + 15)
  },
  {
    id: "12",
    name: "Ambient_Texture_Pad_Drone.wav",
    date: "2024-03-04",
    duration: "6:30",
    integratedLufs: -24.2,
    truePeak: -5.1,
    loudnessRange: 11.3,
    platform: "Broadcast" as const,
    status: "compliant" as const,
    waveformData: Array.from({ length: 100 }, () => Math.random() * 20 + 5)
  }
];

type Tab = "home" | "dashboard" | "settings";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "name" | "lufs">("date");
  const [toast, setToast] = useState<{message: string, type: "success" | "error"} | null>(null);
  const [userName, setUserName] = useState("Audio Engineer");
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const [uploadForm, setUploadForm] = useState({ name: "", platform: "YouTube" });
  const [formErrors, setFormErrors] = useState<{name?: string}>({});
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lufsItems");
    const savedName = localStorage.getItem("lufsUserName");
    const savedDark = localStorage.getItem("lufsDarkMode");
    
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved items");
      }
    }
    if (savedName) setUserName(savedName);
    if (savedDark) setIsDarkMode(savedDark === "true");
    
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("lufsItems", JSON.stringify(items));
  }, [items]);
  
  useEffect(() => {
    localStorage.setItem("lufsUserName", userName);
  }, [userName]);
  
  useEffect(() => {
    localStorage.setItem("lufsDarkMode", String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const filteredItems = useMemo(() => {
    let result = items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    result.sort((a, b) => {
      if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "lufs") return a.integratedLufs - b.integratedLufs;
      return 0;
    });
    
    return result;
  }, [items, searchQuery, sortBy]);

  const stats = useMemo(() => {
    const total = items.length;
    const compliant = items.filter(i => i.status === "compliant").length;
    const rate = total > 0 ? Math.round((compliant / total) * 100) : 0;
    const byPlatform = items.reduce((acc, item) => {
      acc[item.platform] = (acc[item.platform] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return { total, compliant, rate, byPlatform };
  }, [items]);

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    setToast({ message: "Audio file removed from analysis queue", type: "success" });
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: {name?: string} = {};
    
    if (!uploadForm.name.trim()) {
      errors.name = "File name is required";
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsUploading(true);
    setFormErrors({});
    
    setTimeout(() => {
      const newItem = {
        id: crypto.randomUUID(),
        name: uploadForm.name,
        date: new Date().toISOString().split("T")[0],
        duration: `${Math.floor(Math.random() * 5 + 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
        integratedLufs: parseFloat((Math.random() * 10 - 20).toFixed(1)),
        truePeak: parseFloat((Math.random() * 3 - 2).toFixed(1)),
        loudnessRange: parseFloat((Math.random() * 10 + 3).toFixed(1)),
        platform: uploadForm.platform as any,
        status: Math.random() > 0.3 ? "compliant" : Math.random() > 0.5 ? "warning" : "error",
        waveformData: Array.from({ length: 100 }, () => Math.random() * 80 + 10)
      };
      
      setItems(prev => [newItem, ...prev]);
      setIsUploading(false);
      setUploadForm({ name: "", platform: "YouTube" });
      setToast({ message: "Loudness analysis complete", type: "success" });
    }, 1500);
  };

  const handleExport = () => {
    const data = JSON.stringify(items, null, 2);
    navigator.clipboard.writeText(data);
    setToast({ message: "Analysis data copied to clipboard", type: "success" });
  };

  const handleClearAll = () => {
    if (confirm("Clear all analysis history?")) {
      setItems([]);
      setToast({ message: "All analyses cleared", type: "success" });
    }
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h2 className="text-sm font-medium text-text-primary mb-4">New Analysis</h2>
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Audio File Name
            </label>
            <input
              type="text"
              value={uploadForm.name}
              onChange={(e) => setUploadForm({ ...uploadForm, name: e.target.value })}
              placeholder="e.g., Podcast_Episode_48_Final.wav"
              className={cn(
                "w-full h-8 px-3 rounded-md bg-transparent border text-sm transition-colors",
                "placeholder:text-text-tertiary",
                formErrors.name 
                  ? "border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500/20" 
                  : "border-border-default focus:border-accent focus:ring-1 focus:ring-accent/20"
              )}
            />
            {formErrors.name && (
              <p className="mt-1.5 text-xs text-rose-400">{formErrors.name}</p>
            )}
          </div>
          
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-text-secondary mb-1.5">
                Target Platform
              </label>
              <select
                value={uploadForm.platform}
                onChange={(e) => setUploadForm({ ...uploadForm, platform: e.target.value })}
                className="w-full h-8 px-3 rounded-md bg-bg-base border border-border-default text-sm focus:border-accent focus:outline-none"
              >
                <option>YouTube</option>
                <option>Spotify</option>
                <option>Apple Podcasts</option>
                <option>Broadcast</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={isUploading}
              className={cn(
                "h-8 px-4 rounded-md bg-accent text-white text-sm font-medium transition-all",
                "hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed",
                "focus-visible:ring-2 focus-visible:ring-accent/50"
              )}
            >
              {isUploading ? "Processing..." : "Analyze"}
            </button>
          </div>
        </form>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audio files..."
            className="w-full h-8 px-3 rounded-md bg-bg-raised border border-border-default text-sm focus:border-accent focus:outline-none placeholder:text-text-tertiary"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="h-8 px-3 rounded-md bg-bg-raised border border-border-default text-sm focus:border-accent focus:outline-none"
          >
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="lufs">Sort by LUFS</option>
          </select>
          <button
            onClick={handleClearAll}
            className="h-8 px-3 rounded-md border border-border-default text-sm text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-bg-raised border border-border-default rounded-lg p-4 h-40 animate-pulse">
              <div className="h-4 bg-bg-overlay rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-bg-overlay rounded w-1/2 mb-4"></div>
              <div className="h-12 bg-bg-overlay rounded mb-3"></div>
              <div className="flex justify-between">
                <div className="h-5 bg-bg-overlay rounded w-16"></div>
                <div className="h-5 bg-bg-overlay rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-bg-raised border border-border-default rounded-lg border-dashed">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-bg-overlay flex items-center justify-center text-text-tertiary">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <h3 className="text-sm font-medium text-text-primary mb-1">No audio files analyzed</h3>
          <p className="text-xs text-text-secondary mb-4">Upload your first audio file to check loudness compliance</p>
          <button
            onClick={() => setUploadForm({ ...uploadForm, name: "" })}
            className="h-8 px-4 rounded-md bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            Add your first analysis
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((file) => (
            <AudioFileCard key={file.id} file={file} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="text-xs text-text-secondary mb-1">Total Analyses</div>
          <div className="text-2xl font-semibold text-text-primary tabular-nums">{stats.total}</div>
        </div>
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="text-xs text-text-secondary mb-1">Compliance Rate</div>
          <div className={cn(
            "text-2xl font-semibold tabular-nums",
            stats.rate >= 80 ? "text-emerald-400" : stats.rate >= 50 ? "text-amber-400" : "text-rose-400"
          )}>
            {stats.rate}%
          </div>
        </div>
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="text-xs text-text-secondary mb-1">Compliant Files</div>
          <div className="text-2xl font-semibold text-text-primary tabular-nums">{stats.compliant}</div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-4">Platform Distribution</h3>
        <div className="space-y-3">
          {Object.entries(stats.byPlatform).map(([platform, count]) => (
            <div key={platform} className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">{platform}</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-bg-overlay rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${(count / stats.total) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-text-primary tabular-nums w-8 text-right">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-2">
          {items.slice(0, 5).map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
              <div>
                <div className="text-sm text-text-primary truncate max-w-[200px]">{item.name}</div>
                <div className="text-xs text-text-tertiary">{item.date}</div>
              </div>
              <div className={cn(
                "text-xs px-2 py-1 rounded",
                item.status === "compliant" && "bg-emerald-500/10 text-emerald-400",
                item.status === "warning" && "bg-amber-500/10 text-amber-400",
                item.status === "error" && "bg-rose-500/10 text-rose-400"
              )}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-xl space-y-6">
      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-4">Appearance</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-text-secondary">Dark Mode</div>
            <div className="text-xs text-text-tertiary">Use dark theme throughout the app</div>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              isDarkMode ? "bg-accent" : "bg-bg-overlay"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                isDarkMode ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-4">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full h-8 px-3 rounded-md bg-transparent border border-border-default text-sm focus:border-accent focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="text-sm font-medium text-text-primary mb-4">Data</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-text-secondary">Export Analysis Data</div>
            <div className="text-xs text-text-tertiary">Copy all loudness data as JSON</div>
          </div>
          <button
            onClick={handleExport}
            className="h-8 px-3 rounded-md border border-border-default text-sm text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-base">
      <nav className="sticky top-0 z-50 bg-bg-base/80 backdrop-blur-md border-b border-border-default">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-sm font-semibold text-text-primary tracking-tight">LUFSMeter Pro</h1>
            <div className="hidden sm:flex items-center gap-1">
              {(["home", "dashboard", "settings"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "h-7 px-3 rounded-md text-xs font-medium transition-colors capitalize",
                    activeTab === tab 
                      ? "bg-accent/10 text-accent" 
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-text-tertiary tabular-nums">
            {items.length} files
          </div>
        </div>
      </nav>

      <div className="sm:hidden flex items-center justify-around border-b border-border-default bg-bg-base">
        {(["home", "dashboard", "settings"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 h-10 text-xs font-medium capitalize transition-colors",
              activeTab === tab 
                ? "text-accent border-b-2 border-accent" 
                : "text-text-secondary"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === "home" && renderHome()}
        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "settings" && renderSettings()}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}