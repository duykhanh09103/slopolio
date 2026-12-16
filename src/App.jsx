import React, { useState, useEffect } from 'react';
import {
  Mail,
  Copy,
  Check,
  Sun,
  Moon,
  ExternalLink,
  Terminal,
  Server,
  Cpu,
  Code2,
  Wrench,
  Users,
  GraduationCap,
  ShieldCheck,
  FolderGit2,
  Sparkles,
  ArrowUpRight,
  Menu,
  X,
  CheckCircle2,
  MapPin
} from 'lucide-react';

const Github = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);


// Dữ liệu hồ sơ cá nhân chuẩn hóa (Master Data)
const PROFILE_DATA = {
  fullName: 'Võ Thành Khánh Duy',
  brand: 'duykhanh09103.dev',
  status: 'Sẵn sàng cho vị trí Thực tập sinh Backend (Node.js / JS)',
  headline: 'Sinh viên CNTT | Lập trình viên Node.js & JavaScript | Xây dựng Web API và ứng dụng thời gian thực',
  avatarUrl: 'https://github.com/duykhanh09103.png',
  initials: 'KD',
  email: 'me@duykhanh09103.dev',
  githubUrl: 'https://github.com/duykhanh09103',
  githubHandle: '@duykhanh09103',
  location: 'Đà Nẵng, Việt Nam',
  bio: 'Là sinh viên chuyên ngành Công nghệ thông tin tại Đại học Sư phạm Kỹ thuật Đà Nẵng, tôi tập trung phát triển kỹ năng lập trình với nền tảng cốt lõi là JavaScript và Node.js. Thông qua việc tự xây dựng các dự án cá nhân từ Web API đến giao tiếp thời gian thực qua WebSocket, tôi rèn luyện tư duy giải quyết vấn đề và khả năng triển khai sản phẩm từ ý tưởng đến mã nguồn hoàn chỉnh. Tôi đang tìm kiếm cơ hội thực tập ở vị trí Backend Developer để áp dụng kiến thức thực tế, học hỏi quy trình phát triển phần mềm chuyên nghiệp và đóng góp giá trị cho đội ngũ kỹ thuật.',
  education: {
    school: 'Đại học Sư phạm Kỹ thuật Đà Nẵng (UTE)',
    major: 'Chuyên ngành Công nghệ thông tin (CNTT)',
    verificationNote: 'Toàn bộ mã nguồn dự án được lưu trữ công khai và có thể kiểm chứng trực tiếp qua lịch sử commit trên GitHub (@duykhanh09103).'
  }
};

// Dữ liệu nhóm kỹ năng
const SKILL_GROUPS = [
  {
    id: 'core',
    title: 'Kỹ năng chuyên môn',
    description: 'Kiến thức nền tảng và phát triển hệ thống phía máy chủ',
    icon: Server,
    skills: [
      'Lập trình Backend',
      'Xây dựng RESTful API',
      'Giao tiếp thời gian thực (WebSocket)',
      'Xử lý bất đồng bộ (Async/Await)'
    ]
  },
  {
    id: 'tools',
    title: 'Công cụ & Công nghệ',
    description: 'Ngôn ngữ lập trình, runtime và hệ sinh thái phát triển',
    icon: Wrench,
    skills: [
      'Node.js',
      'JavaScript (ES6+)',
      'Git & GitHub',
      'Web APIs'
    ]
  },
  {
    id: 'soft',
    title: 'Kỹ năng mềm',
    description: 'Tư duy làm việc và khả năng thích ứng kỹ thuật',
    icon: Users,
    skills: [
      'Tự nghiên cứu tài liệu kỹ thuật',
      'Giải quyết vấn đề qua dự án thực tế',
      'Quản lý mã nguồn & làm việc nhóm'
    ]
  }
];

// Dữ liệu dự án tiêu biểu theo công thức X-Y-Z
const PROJECTS = [
  {
    id: 'ytdlp-web-api',
    title: 'ytdlp-web-api',
    category: 'Backend & API',
    link: 'https://github.com/duykhanh09103/ytdlp-web-api',
    tags: ['Node.js', 'JavaScript', 'REST API', 'yt-dlp'],
    bullets: [
      'Xây dựng hệ thống Web API bao bọc công cụ yt-dlp bằng Node.js và JavaScript, cho phép trích xuất và tải dữ liệu đa phương tiện qua giao diện web thay vì dòng lệnh.',
      'Tối ưu hóa luồng xử lý yêu cầu và phản hồi dữ liệu , giúp đơn giản hóa thao tác tích hợp cho ứng dụng phía client.',
      'Đóng gói và công khai mã nguồn mở trên GitHub với cấu trúc thư mục rõ ràng, dễ dàng cài đặt và triển khai cục bộ.'
    ]
  },
  {
    id: 'minecraft-wschat',
    title: 'Minecraft_wsChat',
    category: 'Realtime & Game',
    link: 'https://github.com/duykhanh09103/Minecraft_wsChat',
    tags: ['Node.js', 'JavaScript', 'WebSocket', 'Minecraft'],
    bullets: [
      'Phát triển cầu nối giao tiếp trò chuyện thời gian thực giữa môi trường bên ngoài và máy chủ Minecraft thông qua giao thức WebSocket và Node.js.',
      'Thiết lập cơ chế lắng nghe và truyền tải sự kiện hai chiều với độ trễ thấp , hỗ trợ quản lý tương tác người chơi hiệu quả.',
      'Xử lý các kịch bản ngắt kết nối và đồng bộ dữ liệu sự kiện trong game, đảm bảo hệ thống hoạt động ổn định xuyên suốt phiên chạy.'
    ]
  },
  {
    id: 'cool-usb-hub',
    title: 'CoolUsbHub',
    category: 'Tiện ích',
    link: 'https://github.com/duykhanh09103/CoolUsbHub',
    tags: ['JavaScript', 'Node.js', 'Hardware Utility'],
    bullets: [
      'Thiết kế và phát triển giải pháp tiện ích quản lý và tương tác thiết bị USB .',
      'Giải quyết bài toán kết nối/điều khiển thiết bị ngoại vi, mang lại trải nghiệm thao tác trực quan và thuận tiện hơn.'
    ]
  },
  {
    id: 'item-randomizer',
    title: 'Item_randomizer',
    category: 'Realtime & Game',
    link: 'https://github.com/duykhanh09103/Item_randomizer',
    tags: ['JavaScript', 'Game Logic'],
    bullets: [
      'Xây dựng công cụ ngẫu nhiên hóa vật phẩm (Item Randomizer) phục vụ tùy biến trải nghiệm chơi game minecraft.',
      'Tối ưu thuật toán phân phối ngẫu nhiên đảm bảo tính công bằng và khả năng tái sử dụng cấu hình dễ dàng.'
    ]
  }
];

const PROJECT_TABS = ['Tất cả', 'Backend & API', 'Realtime & Game', 'Tiện ích'];

const NAV_LINKS = [
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Học vấn & Liên hệ', href: '#contact' }
];

// Hàm hỗ trợ làm nổi bật phần [Cần bổ sung...] nếu có trong mô tả
function renderFormattedBullet(text) {
  const parts = text.split(/(\[Cần bổ sung[^\]]*\])/g);
  return parts.map((part, index) => {
    if (part.startsWith('[Cần bổ sung') && part.endsWith(']')) {
      return (
        <span
          key={index}
          className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
        >
          {part}
        </span>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null); // 'hero-email' | 'contact-email' | 'contact-github'
  const [activeTab, setActiveTab] = useState('Tất cả');
  const [avatarError, setAvatarError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Nạp Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono) và khởi tạo theme
  useEffect(() => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);

    // Kiểm tra tùy chọn giao diện hệ thống
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  // Đồng bộ class 'dark' lên thẻ html để hỗ trợ Tailwind dark:
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Hàm sao chép văn bản vào clipboard an toàn
  const handleCopy = async (text, key) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey(null);
      }, 2200);
    } catch (err) {
      console.error('Không thể sao chép:', err);
    }
  };

  // Lọc dự án theo tab đang chọn
  const filteredProjects =
    activeTab === 'Tất cả'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeTab);

  return (
    <div
      className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-200 selection:bg-zinc-900 selection:text-zinc-50 dark:selection:bg-zinc-100 dark:selection:text-zinc-900"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* THANH ĐIỀU HƯỚNG CỐ ĐỊNH (STICKY NAVBAR) */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-2 text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 font-mono text-xs font-semibold">
              &gt;_
            </span>
            <span>{PROFILE_DATA.brand}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Điều hướng chính">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Theme Toggle & GitHub */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Mở menu điều hướng"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-50"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* 1. KHỐI MỞ ĐẦU (HERO SECTION) */}
        <section className="py-14 sm:py-20 border-b border-zinc-200/80 dark:border-zinc-800/80">
          <div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-8 md:gap-12">
            {/* Nội dung bên trái */}
            <div className="flex-1 space-y-5">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/40 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-800 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{PROFILE_DATA.status}</span>
              </div>

              {/* Full Name (H1) */}
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {PROFILE_DATA.fullName}
              </h1>

              {/* Positioning Headline */}
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
                {PROFILE_DATA.headline}
              </p>

              {/* Metadata nhanh */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                  Đại học Sư phạm Kỹ thuật Đà Nẵng
                </span>
                <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                  {PROFILE_DATA.location}
                </span>
              </div>

              {/* Action Buttons (shadcn/ui Button Variants) */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {/* Primary Button */}
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-50 shadow-sm hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Gửi Email</span>
                </a>

                {/* Secondary Button */}
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.email, 'hero-email')}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-200/80 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700/80 transition-colors cursor-pointer"
                >
                  {copiedKey === 'hero-email' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">Đã sao chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Sao chép Email</span>
                    </>
                  )}
                </button>

                {/* Outline Button */}
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 shadow-xs hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            {/* Avatar bên phải */}
            <div className="shrink-0">
              <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 shadow-sm">
                {!avatarError ? (
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt={PROFILE_DATA.fullName}
                    onError={() => setAvatarError(true)}
                    className="h-full w-full rounded-xl object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-2xl sm:text-3xl font-bold text-zinc-700 dark:text-zinc-200 select-none"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {PROFILE_DATA.initials}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. KHỐI GIỚI THIỆU & KỸ NĂNG (ABOUT & CATEGORIZED SKILLS) */}
        <section id="about" className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16">
          <div className="space-y-10">
            {/* Giới thiệu bản thân */}
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  01 / Tổng quan
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Giới thiệu & Kỹ năng
                </h2>
              </div>

              {/* Bio Card */}
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-7 shadow-xs">
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {PROFILE_DATA.bio}
                </p>
              </div>
            </div>

            {/* Lưới 3 cột kỹ năng phân nhóm */}
            <div id="skills" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-3 gap-5">
              {SKILL_GROUPS.map((group) => {
                const IconComponent = group.icon;
                return (
                  <div
                    key={group.id}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 shadow-xs flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <h3
                          className="text-base font-bold text-zinc-900 dark:text-zinc-50"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          {group.title}
                        </h3>
                      </div>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">
                        {group.description}
                      </p>

                      <ul className="space-y-2.5">
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                          >
                            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. KHỐI DỰ ÁN & MINH CHỨNG (FEATURED PROJECTS) */}
        <section id="projects" className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16">
          <div className="space-y-8">
            {/* Header & Filter Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  02 / Kho minh chứng
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Dự án & Minh chứng
                </h2>
              </div>

              {/* shadcn-style TabsList */}
              <div
                role="tablist"
                aria-label="Lọc dự án theo danh mục"
                className="inline-flex flex-wrap items-center rounded-lg bg-zinc-200/70 dark:bg-zinc-900 p-1 border border-zinc-200/80 dark:border-zinc-800"
              >
                {PROJECT_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top row: Repo title, category badge & GitHub link */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <FolderGit2 className="h-4 w-4 text-zinc-500 dark:text-zinc-400 shrink-0" />
                          <h3
                            className="text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:underline underline-offset-4"
                            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                          >
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {project.title}
                            </a>
                          </h3>
                        </div>
                        <span className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-800/80 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                          {project.category}
                        </span>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Xem mã nguồn ${project.title} trên GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Mã nguồn</span>
                        <ExternalLink className="h-3 w-3 text-zinc-400" />
                      </a>
                    </div>

                    {/* X-Y-Z Achievement Bullet Points */}
                    <ul className="space-y-2.5 mb-6 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
                          <span>{renderFormattedBullet(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. KHỐI HỌC VẤN, XÁC THỰC & LIÊN HỆ (EDUCATION & CONTACT) */}
        <section id="contact" className="py-14 sm:py-16 scroll-mt-16">
          <div className="space-y-8">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                03 / Xác thực & Kết nối
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Học vấn & Liên hệ
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Education & Verification Card */}
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 shadow-xs flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold text-zinc-900 dark:text-zinc-50"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {PROFILE_DATA.education.school}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {PROFILE_DATA.education.major}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900 p-4 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        Xác thực năng lực thực tế
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {PROFILE_DATA.education.verificationNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 shadow-xs flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <h3
                    className="text-base font-bold text-zinc-900 dark:text-zinc-50"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Thông tin liên hệ trực tiếp
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Kết nối qua Email hoặc GitHub để trao đổi về cơ hội thực tập Backend / JavaScript.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Email Row */}
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900 px-3.5 py-2.5">
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="flex items-center gap-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:underline truncate"
                    >
                      <Mail className="h-4 w-4 text-zinc-500 shrink-0" />
                      <span className="truncate font-mono text-xs sm:text-sm">
                        {PROFILE_DATA.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE_DATA.email, 'contact-email')}
                      aria-label="Sao chép địa chỉ email"
                      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'contact-email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300">Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub Row */}
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900 px-3.5 py-2.5">
                    <a
                      href={PROFILE_DATA.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:underline truncate"
                    >
                      <Github className="h-4 w-4 text-zinc-500 shrink-0" />
                      <span className="truncate font-mono text-xs sm:text-sm">
                        github.com/duykhanh09103
                      </span>
                    </a>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE_DATA.githubUrl, 'contact-github')}
                        aria-label="Sao chép liên kết GitHub"
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'contact-github' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <a
                        href={PROFILE_DATA.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Mở GitHub trong tab mới"
                        className="inline-flex items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-1.5 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMALIST FOOTER */}
      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-8 mt-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <p>© 2026 Võ Thành Khánh Duy</p>
          <p className="font-mono text-xs">
            Built with React, Tailwind CSS &amp; shadcn/ui aesthetics
          </p>
        </div>
      </footer>
    </div>
  );
}