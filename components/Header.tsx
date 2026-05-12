
import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-10 bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center justify-center p-2 mb-4 bg-indigo-50 rounded-2xl">
          <Sparkles className="w-8 h-8 text-indigo-600 mr-2" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            SEO Title Generator
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Satu klik untuk mendapatkan judul yang memikat dan SEO-friendly untuk semua platform digital Anda.
        </p>
      </div>
    </header>
  );
};

export default Header;
