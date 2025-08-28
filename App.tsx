
import React, { useState, useCallback } from 'react';
import { generateGameCode, generateDeploymentGuide } from './services/geminiService';
import { Language, LANGUAGES } from './constants';
import GamePreview from './components/GamePreview';
import CodeDisplay from './components/CodeDisplay';
import DeploymentGuide from './components/DeploymentGuide';
import Loader from './components/Loader';
import { Gamepad2, Code, FileDown, Rocket, Wand2 } from 'lucide-react';

type Tab = 'preview' | 'code' | 'guide';

const App: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const [language, setLanguage] = useState<Language | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [deploymentGuide, setDeploymentGuide] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('preview');

  const handleGenerate = useCallback(async () => {
    if (!description || !language) {
      setError('يرجى تقديم وصف للعبة واختيار لغة البرمجة.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedCode('');
    setDeploymentGuide('');
    setActiveTab('preview');

    try {
      const [code, guide] = await Promise.all([
        generateGameCode(description, language.id),
        generateDeploymentGuide(language.id)
      ]);
      setGeneratedCode(code);
      setDeploymentGuide(guide);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء إنشاء اللعبة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [description, language]);

  const handleDownload = () => {
    if (!generatedCode || !language) return;
    const blob = new Blob([generatedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `game.${language.extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isGenerateDisabled = !description || !language || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-2">
          <Wand2 size={40} className="text-purple-400" />
          <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-500">
            صانع الألعاب بالذكاء الاصطناعي
          </h1>
        </div>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          حوّل فكرتك إلى لعبة قابلة للعب بضغطة زر. صف لعبتك، اختر لغة، ودع الذكاء الاصطناعي يبنيها لك.
        </p>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row gap-8">
        {/* Input Panel */}
        <div className="lg:w-1/3 flex flex-col gap-6 bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-lg">
          <div>
            <label htmlFor="description" className="block text-lg font-semibold mb-2 text-indigo-300">
              1. صف فكرة لعبتك
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="مثال: لعبة أفعى بسيطة حيث تتحكم في أفعى تأكل النقاط وتنمو، وتنتهي اللعبة إذا اصطدمت بنفسها أو بالجدران."
              className="w-full h-48 p-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
            />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-3 text-indigo-300">2. اختر لغة البرمجة</h2>
            <div className="grid grid-cols-2 gap-3">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLanguage(lang)}
                  className={`p-3 text-center rounded-lg border-2 transition duration-200 flex items-center justify-center gap-2 font-semibold ${
                    language?.id === lang.id
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg'
                      : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-gray-500'
                  }`}
                >
                  {lang.icon}
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerateDisabled}
            className="w-full mt-auto py-4 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xl rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-700 transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            {isLoading ? 'جاري الإنشاء...' : 'أنشئ اللعبة'}
            <Wand2 size={24} />
          </button>
        </div>

        {/* Output Panel */}
        <div className="lg:w-2/3 flex flex-col bg-gray-800/50 rounded-2xl border border-gray-700 shadow-lg overflow-hidden">
          {isLoading ? (
            <Loader />
          ) : error ? (
            <div className="flex items-center justify-center h-full p-6 text-center text-red-400">
              <p className="text-lg">{error}</p>
            </div>
          ) : !generatedCode ? (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center text-gray-500">
              <Gamepad2 size={64} className="mb-4" />
              <h3 className="text-2xl font-bold">مساحة الإبداع الخاصة بك</h3>
              <p className="mt-2 max-w-md">
                ستظهر هنا معاينة لعبتك، الكود المصدري، ودليل النشر بعد إنشائها.
              </p>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between border-b border-gray-700 p-2 bg-gray-800">
                <div className="flex space-x-1 rtl:space-x-reverse">
                   <button
                    onClick={() => setActiveTab('preview')}
                    className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 ${activeTab === 'preview' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                  >
                    <Gamepad2 size={16} /> معاينة
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 ${activeTab === 'code' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                  >
                    <Code size={16} /> الكود
                  </button>
                  <button
                    onClick={() => setActiveTab('guide')}
                    className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 ${activeTab === 'guide' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                  >
                    <Rocket size={16} /> دليل النشر
                  </button>
                </div>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-md text-sm font-semibold bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 transition-colors"
                >
                  <FileDown size={16} /> تحميل الكود
                </button>
              </div>

              <div className="flex-grow overflow-auto">
                {activeTab === 'preview' && <GamePreview code={generatedCode} language={language} />}
                {activeTab === 'code' && <CodeDisplay code={generatedCode} language={language} />}
                {activeTab === 'guide' && <DeploymentGuide guide={deploymentGuide} />}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
