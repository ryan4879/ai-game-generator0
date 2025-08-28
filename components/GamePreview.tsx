
import React from 'react';
import type { Language } from '../constants';

interface GamePreviewProps {
  code: string;
  language: Language | null;
}

const GamePreview: React.FC<GamePreviewProps> = ({ code, language }) => {
  if (!language?.previewable) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-900 text-gray-400">
        <h3 className="text-2xl font-bold mb-2 text-white">المعاينة المباشرة غير متاحة</h3>
        <p>
          لا يمكن تشغيل الألعاب المبرمجة بـ <span className="font-semibold text-yellow-400">{language?.name}</span> مباشرة في المتصفح.
        </p>
        <p className="mt-4">
          يرجى تحميل الكود وتشغيله في بيئته المخصصة.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-black">
      <iframe
        srcDoc={code}
        title="Game Preview"
        sandbox="allow-scripts allow-same-origin"
        className="w-full h-full border-0"
      />
    </div>
  );
};

export default GamePreview;
