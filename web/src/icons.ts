import {
  Award, BarChart2, BookOpen, Briefcase, Building, Calendar, Camera, CheckCircle2, Code, Compass, Cpu, Eye, FileText, Flag,
  Globe, GraduationCap, Heart, Layers, Layout, Lightbulb, Mail, MapPin, Megaphone, MessageSquare, Mic, Network, Newspaper,
  Palette, Phone, Presentation, Rocket, Search, Share2, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Star, Target,
  TrendingUp, Trophy, Users, Video, Zap, type LucideIcon,
} from 'lucide-react';

/** Semua ikon yang bisa dipilih di CMS. Yang ada di sini pasti bisa tampil di website. */
export const ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  Target: { icon: Target, label: 'Sasaran' },
  Megaphone: { icon: Megaphone, label: 'Pengeras suara' },
  Newspaper: { icon: Newspaper, label: 'Koran' },
  Layers: { icon: Layers, label: 'Tumpukan' },
  GraduationCap: { icon: GraduationCap, label: 'Toga' },
  BarChart2: { icon: BarChart2, label: 'Grafik batang' },
  TrendingUp: { icon: TrendingUp, label: 'Grafik naik' },
  Users: { icon: Users, label: 'Orang' },
  Globe: { icon: Globe, label: 'Bola dunia' },
  Eye: { icon: Eye, label: 'Mata' },
  Briefcase: { icon: Briefcase, label: 'Tas kerja' },
  Building: { icon: Building, label: 'Gedung' },
  Network: { icon: Network, label: 'Jaringan' },
  Heart: { icon: Heart, label: 'Hati' },
  Lightbulb: { icon: Lightbulb, label: 'Lampu' },
  Sparkles: { icon: Sparkles, label: 'Kilau' },
  Zap: { icon: Zap, label: 'Petir' },
  ShieldCheck: { icon: ShieldCheck, label: 'Perisai' },
  Award: { icon: Award, label: 'Penghargaan' },
  Trophy: { icon: Trophy, label: 'Piala' },
  Star: { icon: Star, label: 'Bintang' },
  Rocket: { icon: Rocket, label: 'Roket' },
  Flag: { icon: Flag, label: 'Bendera' },
  Compass: { icon: Compass, label: 'Kompas' },
  CheckCircle: { icon: CheckCircle2, label: 'Centang' },
  Presentation: { icon: Presentation, label: 'Presentasi' },
  Calendar: { icon: Calendar, label: 'Kalender' },
  BookOpen: { icon: BookOpen, label: 'Buku' },
  FileText: { icon: FileText, label: 'Dokumen' },
  Palette: { icon: Palette, label: 'Palet warna' },
  Layout: { icon: Layout, label: 'Tata letak' },
  Code: { icon: Code, label: 'Kode' },
  Smartphone: { icon: Smartphone, label: 'Ponsel' },
  Cpu: { icon: Cpu, label: 'Chip' },
  Video: { icon: Video, label: 'Video' },
  Camera: { icon: Camera, label: 'Kamera' },
  Mic: { icon: Mic, label: 'Mikrofon' },
  Share2: { icon: Share2, label: 'Bagikan' },
  MessageSquare: { icon: MessageSquare, label: 'Pesan' },
  Mail: { icon: Mail, label: 'Surat' },
  Phone: { icon: Phone, label: 'Telepon' },
  MapPin: { icon: MapPin, label: 'Lokasi' },
  ShoppingBag: { icon: ShoppingBag, label: 'Belanja' },
  Search: { icon: Search, label: 'Kaca pembesar' },
};

/** Ikon dari namanya. Nama gaya lama ("shield-check") juga dikenali. */
export const siteIcon = (name: string | undefined, fallback: LucideIcon): LucideIcon => {
  const key = (name ?? '').replace(/(^|-)([a-z])/g, (_, _dash, letter) => letter.toUpperCase());
  return ICONS[key]?.icon ?? fallback;
};
