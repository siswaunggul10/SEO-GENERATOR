
import React from 'react';
import { 
  Globe, 
  Youtube, 
  Music2, 
  Instagram, 
  ShoppingBag, 
  Newspaper, 
  Linkedin,
  Mail,
  Facebook,
  Twitter
} from 'lucide-react';
import { Platform } from './types';

export const PLATFORM_INFO = [
  { id: Platform.Blog, icon: <Globe className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700' },
  { id: Platform.YouTube, icon: <Youtube className="w-5 h-5" />, color: 'bg-red-100 text-red-700' },
  { id: Platform.TikTok, icon: <Music2 className="w-5 h-5" />, color: 'bg-gray-100 text-gray-900' },
  { id: Platform.Instagram, icon: <Instagram className="w-5 h-5" />, color: 'bg-pink-100 text-pink-700' },
  { id: Platform.Marketplace, icon: <ShoppingBag className="w-5 h-5" />, color: 'bg-orange-100 text-orange-700' },
  { id: Platform.News, icon: <Newspaper className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-700' },
  { id: Platform.LinkedIn, icon: <Linkedin className="w-5 h-5" />, color: 'bg-indigo-100 text-indigo-700' },
  { id: Platform.Newsletter, icon: <Mail className="w-5 h-5" />, color: 'bg-yellow-100 text-yellow-700' },
  { id: Platform.Facebook, icon: <Facebook className="w-5 h-5" />, color: 'bg-blue-200 text-blue-800' },
  { id: Platform.Twitter, icon: <Twitter className="w-5 h-5" />, color: 'bg-slate-200 text-slate-800' },
];
