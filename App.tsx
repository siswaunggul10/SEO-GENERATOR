
import React, { useState } from 'react';
import Header from './components/Header';
import { 
  Platform, 
  ContentGoal, 
  TitleStyle, 
  GeneratorConfig, 
  GenerationResult 
} from './types';
import { PLATFORM_INFO } from './constants';
import { generateTitles } from './services/gemini';
import { 
  Copy, 
  CheckCircle2, 
  Loader2, 
  Wand2, 
  ChevronLeft,
  Info,
  ArrowRight
} from 'lucide-react';

type ViewState = 'input' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('input');
  const [config, setConfig] = useState<GeneratorConfig>({
    topic: '',
    platforms: [Platform.Blog],
    goal: ContentGoal.Information,
    style: TitleStyle.Informative,
    language: 'Bahasa Indonesia'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GenerationResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handlePlatformToggle = (platform: Platform) => {
    setConfig(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleGenerate = async () => {
    if (!config.topic.trim()) {
      alert("Silakan masukkan topik atau kata kunci terlebih dahulu.");
      return;
    }
    if (config.platforms.length === 0) {
      alert("Silakan pilih minimal satu platform.");
      return;
    }

    setIsLoading(true);
    try {
      const data = await generateTitles(config);
      setResults(data);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat membuat judul. Coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleBack = () => {
    setView('input');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20 bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 mt-8">
        {view === 'input' ? (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Topic Input */}
            <section className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 ml-1">
                Topik / Kata Kunci Utama
              </label>
              <input
                type="text"
                placeholder="Contoh: Tips Merawat Tanaman Indoor, Strategi UMKM Go Digital, etc."
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-lg"
                value={config.topic}
                onChange={(e) => setConfig({ ...config, topic: e.target.value })}
              />
            </section>

            {/* Platform Choice - Adjusted to grid-cols-5 for 5x2 layout on desktop */}
            <section className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700 ml-1">
                Pilih Platform (Bisa pilih lebih dari satu)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {PLATFORM_INFO.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handlePlatformToggle(p.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center space-y-2 ${
                      config.platforms.includes(p.id)
                        ? 'border-indigo-500 bg-indigo-50/50 shadow-sm ring-1 ring-indigo-500'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${p.color}`}>
                      {p.icon}
                    </div>
                    <span className={`text-[11px] sm:text-xs font-semibold uppercase tracking-wider ${config.platforms.includes(p.id) ? 'text-indigo-900' : 'text-gray-600'}`}>
                      {p.id}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Configuration Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700 ml-1">Tujuan Konten</label>
                <select
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={config.goal}
                  onChange={(e) => setConfig({ ...config, goal: e.target.value as ContentGoal })}
                >
                  {Object.values(ContentGoal).map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700 ml-1">Gaya Judul</label>
                <select
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={config.style}
                  onChange={(e) => setConfig({ ...config, style: e.target.value as TitleStyle })}
                >
                  {Object.values(TitleStyle).map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700 ml-1">Bahasa</label>
                <select
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  value={config.language}
                  onChange={(e) => setConfig({ ...config, language: e.target.value })}
                >
                  <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                  <option value="English">English</option>
                </select>
              </div>
            </section>

            {/* Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold text-white flex items-center justify-center space-x-3 transition-all transform active:scale-[0.98] ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>Menganalisis SEO & Membuat Judul...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-6 h-6" />
                  <span>Generate Judul Sekarang</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Results Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Hasil Rekomendasi Judul</h2>
                <p className="text-gray-500 mt-1 flex items-center">
                  Topik: <span className="font-semibold text-indigo-600 ml-1">"{config.topic}"</span>
                </p>
              </div>
              <button
                onClick={handleBack}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 hover:border-indigo-200 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Ubah Input</span>
              </button>
            </div>

            {/* Individual Platform Results */}
            <div className="space-y-12">
              {results && (Object.entries(results) as [string, string[]][]).map(([platform, titles]) => (
                <section key={platform} className="space-y-4">
                  <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
                    <div className={`p-2 rounded-xl ${PLATFORM_INFO.find(p => p.id === platform)?.color || 'bg-gray-100 text-gray-600'}`}>
                      {PLATFORM_INFO.find(p => p.id === platform)?.icon || <Info className="w-5 h-5" />}
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{platform}</h2>
                    <span className="text-xs font-medium bg-gray-100 text-gray-500 px-2 py-1 rounded-lg">
                      {titles.length} Variasi
                    </span>
                  </div>
                  <div className="grid gap-3">
                    {titles.map((title, idx) => {
                      const id = `${platform}-${idx}`;
                      return (
                        <div
                          key={id}
                          className="group relative flex items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all"
                        >
                          <div className="flex items-start space-x-4 pr-12">
                            <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-gray-50 text-gray-400 text-xs font-bold rounded-full mt-0.5">
                              {idx + 1}
                            </span>
                            <p className="text-gray-800 font-medium leading-relaxed">{title}</p>
                          </div>
                          <button
                            onClick={() => copyToClipboard(title, id)}
                            className={`absolute right-4 p-3 rounded-xl transition-all ${
                              copiedId === id 
                                ? 'bg-green-100 text-green-600' 
                                : 'bg-gray-50 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 opacity-100 md:opacity-0 group-hover:opacity-100'
                            }`}
                            title="Salin Judul"
                          >
                            {copiedId === id ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            {/* Bottom Back Button */}
            <div className="text-center">
              <button
                onClick={handleBack}
                className="inline-flex items-center space-x-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
              >
                <span>Mulai Baru</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} All-in-One SEO Title Generator. Dibuat untuk kesuksesan digital Anda.</p>
      </footer>
    </div>
  );
};

export default App;
