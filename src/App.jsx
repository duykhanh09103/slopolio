import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Copy,
  Check,
  Code2,
  Server,
  Terminal,
  GraduationCap,
  Trophy,
  FolderGit2,
  ArrowUpRight,
  MapPin,
  Cpu,
  Users,
  Sparkles,
} from 'lucide-react';

// Custom GitHub SVG Icon (tránh lỗi thiếu export ở các bản lucide-react mới)
const Github = ({ className = 'w-4 h-4' }) => (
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

const PROJECTS = [
  {
    id: 'ytdlp-web-api',
    title: 'ytdlp-web-api',
    category: 'Backend & API',
    repoUrl: 'https://github.com/duykhanh09103/ytdlp-web-api',
    tags: ['Node.js', 'JavaScript', 'REST API', 'yt-dlp'],
    summary:
      'Hệ thống Web API và giao diện web bao bọc công cụ dòng lệnh yt-dlp, hỗ trợ trích xuất và tải dữ liệu đa phương tiện trực tuyến.',
    bullets: [
      {
        verb: 'Xây dựng',
        text: 'hệ thống Web API bằng Node.js và JavaScript giúp trích xuất, tải dữ liệu đa phương tiện qua giao diện web thay vì thao tác dòng lệnh.',
      },
      {
        verb: 'Tối ưu hóa',
        text: 'luồng xử lý yêu cầu và phản hồi dữ liệu',
        placeholder: '[Cần bổ sung: định dạng hỗ trợ hoặc tốc độ xử lý]',
        suffix: ', giúp đơn giản hóa việc tích hợp cho ứng dụng phía client.',
      },
      {
        verb: 'Đóng gói',
        text: 'và công khai mã nguồn mở trên GitHub với cấu trúc rõ ràng, hỗ trợ cài đặt và triển khai cục bộ nhanh chóng.',
      },
    ],
  },
  {
    id: 'minecraft-wschat',
    title: 'Minecraft_wsChat',
    category: 'Realtime & Game',
    repoUrl: 'https://github.com/duykhanh09103/Minecraft_wsChat',
    tags: ['Node.js', 'WebSocket', 'JavaScript', 'Realtime'],
    summary:
      'Cầu nối giao tiếp trò chuyện thời gian thực giữa môi trường bên ngoài và máy chủ Minecraft thông qua giao thức WebSocket.',
    bullets: [
      {
        verb: 'Phát triển',
        text: 'cầu nối giao tiếp thời gian thực giữa ứng dụng bên ngoài và máy chủ Minecraft sử dụng WebSocket và Node.js.',
      },
      {
        verb: 'Thiết lập',
        text: 'cơ chế lắng nghe và truyền tải sự kiện hai chiều với độ trễ thấp',
        placeholder: '[Cần bổ sung: tính năng lọc tin nhắn hoặc số kết nối]',
        suffix: ', hỗ trợ quản lý tương tác người chơi hiệu quả.',
      },
      {
        verb: 'Xử lý',
        text: 'các kịch bản ngắt kết nối và đồng bộ dữ liệu sự kiện trong game, đảm bảo hệ thống vận hành ổn định.',
      },
    ],
  },
  {
    id: 'cool-usb-hub',
    title: 'CoolUsbHub',
    category: 'Tiện ích',
    repoUrl: 'https://github.com/duykhanh09103/CoolUsbHub',
    tags: ['JavaScript', 'Hardware Utility', 'Open Source'],
    summary:
      'Giải pháp tiện ích hỗ trợ quản lý và tương tác với các thiết bị kết nối qua cổng USB.',
    bullets: [
      {
        verb: 'Thiết kế & phát triển',
        text: 'công cụ tiện ích quản lý và tương tác thiết bị USB',
        placeholder: '[Cần bổ sung: công nghệ/thư viện chính sử dụng]',
        suffix: '.',
      },
      {
        verb: 'Giải quyết',
        text: 'bài toán',
        placeholder: '[Cần bổ sung: vấn đề cụ thể mà dự án xử lý]',
        suffix: ', mang lại trải nghiệm thao tác trực quan và thuận tiện hơn cho người dùng.',
      },
    ],
  },
  {
    id: 'item-randomizer',
    title: 'Item_randomizer',
    category: 'Realtime & Game',
    repoUrl: 'https://github.com/duykhanh09103/Item_randomizer',
    tags: ['JavaScript', 'Logic & Algorithm', 'Game Tool'],
    summary:
      'Công cụ ngẫu nhiên hóa vật phẩm giúp tạo sự đa dạng và kịch tính trong quá trình trải nghiệm trò chơi.',
    bullets: [
      {
        verb: 'Xây dựng',
        text: 'thuật toán và công cụ ngẫu nhiên hóa vật phẩm',
        placeholder: '[Cần bổ sung: trò chơi/nền tảng áp dụng]',
        suffix: '.',
      },
      {
        verb: 'Triển khai',
        text: 'cơ chế phân phối ngẫu nhiên có kiểm soát',
        placeholder: '[Cần bổ sung: quy tắc hoặc kết quả đạt được]',
        suffix: ', đảm bảo tính cân bằng và khả năng tùy biến.',
      },
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: 'Kỹ năng chuyên môn',
    icon: Server,
    description: 'Nền tảng phát triển hệ thống phía máy chủ và xử lý dữ liệu.',
    skills: [
      'Lập trình Backend',
      'Thiết kế RESTful API',
      'Giao tiếp thời gian thực (WebSocket)',
      'Xử lý bất đồng bộ (Async/Await)',
      'Tư duy thuật toán & giải quyết bài toán',
    ],
  },
  {
    title: 'Công cụ & Công nghệ',
    icon: Cpu,
    description: 'Hệ sinh thái ngôn ngữ và công cụ phát triển phần mềm.',
    skills: [
      'JavaScript (ES6+)',
      'Node.js',
      'Git & GitHub',
      'Web APIs & JSON',
      'HTTP / WebSocket Protocols',
    ],
  },
  {
    title: 'Kỹ năng mềm',
    icon: Users,
    description: 'Phương pháp học tập và phối hợp trong môi trường kỹ thuật.',
    skills: [
      'Tự nghiên cứu tài liệu kỹ thuật',
      'Phân tích & giải quyết vấn đề độc lập',
      'Quản lý mã nguồn có hệ thống',
      'Chủ động học hỏi công nghệ mới',
    ],
  },
];

export function App() {
  const [dark, setDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const categories = ['Tất cả', 'Backend & API', 'Realtime & Game', 'Tiện ích'];

  const filteredProjects =
    activeCategory === 'Tất cả'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('me@duykhanh09103.dev');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Token màu chuẩn shadcn/ui cho cả Light & Dark mode
  const theme = {
    bg: dark ? 'bg-zinc-950 text-zinc-50' : 'bg-zinc-50/70 text-zinc-900',
    header: dark
      ? 'bg-zinc-950/80 border-zinc-800'
      : 'bg-white/80 border-zinc-200',
    card: dark
      ? 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
      : 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-xs',
    mutedText: dark ? 'text-zinc-400' : 'text-zinc-600',
    subtleText: dark ? 'text-zinc-500' : 'text-zinc-500',
    badge: dark
      ? 'bg-zinc-800/80 text-zinc-300 border-zinc-700/80'
      : 'bg-zinc-100 text-zinc-700 border-zinc-200/80',
    primaryBtn: dark
      ? 'bg-zinc-50 text-zinc-900 hover:bg-zinc-200'
      : 'bg-zinc-900 text-white hover:bg-zinc-800',
    outlineBtn: dark
      ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800'
      : 'bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-100',
    sectionBorder: dark ? 'border-zinc-800/80' : 'border-zinc-200/80',
  };

  const navItems = [
    { label: 'Giới thiệu', href: '#about' },
    { label: 'Kỹ năng', href: '#skills' },
    { label: 'Dự án', href: '#projects' },
    { label: 'Học vấn & Thành tích', href: '#credentials' },
    { label: 'Liên hệ', href: '#contact' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme.bg}`}>
      {/* STICKY NAVBAR */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md ${theme.header}`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
              <Terminal className="h-4 w-4" />
            </span>
            <span>
              duykhanh09103<span className="text-blue-600">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${theme.mutedText}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              aria-label="Chuyển giao diện Sáng/Tối"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${theme.outlineBtn}`}
            >
              {dark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-zinc-700" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Mở menu"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border md:hidden ${theme.outlineBtn}`}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className={`border-t px-4 py-3 md:hidden ${theme.header}`}>
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium ${theme.mutedText} hover:bg-blue-600/10 hover:text-blue-600`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* KHỐI 1: HERO SECTION (ĐỊNH DANH CÁ NHÂN) */}
        <section className={`border-b py-16 sm:py-24 ${theme.sectionBorder}`}>
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600"></span>
                </span>
                Sẵn sàng cho cơ hội Thực tập sinh Backend (Node.js / JS)
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                  Võ Thành Khánh Duy
                </h1>
                <p className="text-lg font-medium text-blue-600 dark:text-blue-400 sm:text-xl">
                  Sinh viên CNTT • Lập trình viên Node.js & JavaScript • Xây
                  dựng Web API & Ứng dụng thời gian thực
                </p>
              </div>

              <div
                className={`flex flex-wrap items-center gap-4 text-sm ${theme.mutedText}`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-blue-600" />
                  Đại học Sư phạm Kỹ thuật Đà Nẵng
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  Đà Nẵng, Việt Nam
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${theme.primaryBtn}`}
                >
                  <FolderGit2 className="h-4 w-4" />
                  Xem dự án tiêu biểu
                </a>

                <a
                  href="https://github.com/duykhanh09103"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${theme.outlineBtn}`}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${theme.outlineBtn}`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      Đã sao chép Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      me@duykhanh09103.dev
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Avatar từ GitHub với fallback Monogram */}
            <div className="shrink-0">
              <div
                className={`relative h-32 w-32 overflow-hidden rounded-2xl border-2 sm:h-40 sm:w-40 ${
                  dark
                    ? 'border-zinc-800 bg-zinc-900'
                    : 'border-white bg-blue-50 shadow-md'
                }`}
              >
                {!avatarError ? (
                  <img
                    src="https://github.com/duykhanh09103.png"
                    alt="Võ Thành Khánh Duy"
                    onError={() => setAvatarError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-600 text-3xl font-bold text-white">
                    KD
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* KHỐI 2: GIỚI THIỆU & HỆ THỐNG KỸ NĂNG */}
        <section
          id="about"
          className={`border-b py-16 ${theme.sectionBorder}`}
        >
          <div className="space-y-12">
            {/* Giới thiệu bản thân */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <Sparkles className="h-3.5 w-3.5" />
                Giới thiệu bản thân
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Tập trung vào giải pháp thực tế & mã nguồn sạch
              </h2>
              <div
                className={`rounded-xl border p-6 leading-relaxed ${theme.card} ${theme.mutedText}`}
              >
                <p>
                  Là sinh viên chuyên ngành Công nghệ thông tin tại{' '}
                  <strong className={dark ? 'text-zinc-200' : 'text-zinc-900'}>
                    Đại học Sư phạm Kỹ thuật Đà Nẵng
                  </strong>
                  , tôi tập trung phát triển kỹ năng lập trình với nền tảng cốt
                  lõi là{' '}
                  <strong className={dark ? 'text-zinc-200' : 'text-zinc-900'}>
                    JavaScript và Node.js
                  </strong>
                  . Thông qua việc tự xây dựng các dự án cá nhân từ Web API đến
                  giao tiếp thời gian thực qua WebSocket, tôi rèn luyện tư duy
                  giải quyết vấn đề và khả năng triển khai sản phẩm từ ý tưởng
                  đến mã nguồn hoàn chỉnh. Tôi đang tìm kiếm cơ hội thực tập ở
                  vị trí{' '}
                  <strong className="text-blue-600 dark:text-blue-400">
                    Backend Developer
                  </strong>{' '}
                  để áp dụng kiến thức thực tế, học hỏi quy trình phát triển
                  phần mềm chuyên nghiệp và đóng góp giá trị cho đội ngũ kỹ
                  thuật.
                </p>
              </div>
            </div>

            {/* Phân nhóm kỹ năng */}
            <div id="skills" className="space-y-6 pt-2">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <Code2 className="h-3.5 w-3.5" />
                  Hệ thống năng lực
                </div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Kỹ năng & Công nghệ
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {SKILL_GROUPS.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div
                      key={group.title}
                      className={`flex flex-col justify-between rounded-xl border p-6 transition-all ${theme.card}`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="font-semibold">{group.title}</h3>
                        </div>
                        <p className={`text-xs ${theme.subtleText}`}>
                          {group.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {group.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${theme.badge}`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* KHỐI 3: DỰ ÁN & KHO MINH CHỨNG (CÔNG THỨC X-Y-Z) */}
        <section
          id="projects"
          className={`border-b py-16 ${theme.sectionBorder}`}
        >
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Kho minh chứng (Artifacts)
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Dự án tiêu biểu trên GitHub
                </h2>
              </div>

              {/* Bộ lọc danh mục */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeCategory === cat
                        ? 'bg-blue-600 text-white'
                        : `${theme.outlineBtn} border`
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-all ${theme.card}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                          {project.category}
                        </span>
                        <h3 className="mt-0.5 font-mono text-lg font-bold">
                          {project.title}
                        </h3>
                      </div>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${theme.outlineBtn}`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        Mã nguồn
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <p className={`text-sm ${theme.mutedText}`}>
                      {project.summary}
                    </p>

                    {/* Gạch đầu dòng theo công thức X-Y-Z */}
                    <ul className="space-y-2.5 pt-1 text-sm">
                      {project.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span className={theme.mutedText}>
                            <strong
                              className={
                                dark ? 'text-zinc-200' : 'text-zinc-900'
                              }
                            >
                              {b.verb}
                            </strong>{' '}
                            {b.text}
                            {b.placeholder && (
                              <span className="mx-1 inline-block rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-xs font-medium text-amber-700 dark:text-amber-300">
                                {b.placeholder}
                              </span>
                            )}
                            {b.suffix || ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t pt-4 border-zinc-200/60 dark:border-zinc-800/80">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${theme.badge}`}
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

        {/* KHỐI 4: XÁC THỰC NĂNG LỰC (HỌC VẤN & THÀNH TÍCH) + LIÊN HỆ */}
        <section id="credentials" className="py-16">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <Trophy className="h-3.5 w-3.5" />
                  Xác thực năng lực
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Học vấn & Thành tích
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* Thẻ Học vấn Đại học */}
                <div
                  className={`rounded-xl border p-6 transition-all ${theme.card}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          Đại học Sư phạm Kỹ thuật Đà Nẵng
                        </h3>
                        <span className="inline-flex items-center rounded-md bg-blue-600/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                          Đại học
                        </span>
                      </div>
                      <p className={`text-sm font-medium ${theme.mutedText}`}>
                        Chuyên ngành: Công nghệ thông tin (CNTT)
                      </p>
                      <p className={`pt-1 text-sm ${theme.subtleText}`}>
                        Tập trung vào phát triển phần mềm, cấu trúc dữ liệu,
                        mạng máy tính và lập trình ứng dụng Web/Backend.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Thẻ Thành tích Học sinh giỏi cấp Thành phố */}
                <div
                  className={`rounded-xl border p-6 transition-all ${theme.card}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          Giải Khuyến khích Học sinh giỏi cấp Thành phố
                        </h3>
                        <span className="inline-flex items-center rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                          Cấp THPT
                        </span>
                      </div>
                      <p className={`text-sm font-medium ${theme.mutedText}`}>
                        Môn{' '}
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-xs text-amber-700 dark:text-amber-300">
                          [Cần bổ sung: Môn thi]
                        </span>{' '}
                        • Năm{' '}
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-xs text-amber-700 dark:text-amber-300">
                          [Cần bổ sung: Năm đạt giải]
                        </span>
                      </p>
                      <p className={`pt-1 text-sm ${theme.subtleText}`}>
                        Minh chứng cho nền tảng tư duy logic, khả năng phân tích
                        bài toán và giải quyết vấn đề độc lập.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Khối Liên hệ nhanh */}
            <div
              id="contact"
              className={`rounded-2xl border p-8 sm:p-10 ${theme.card}`}
            >
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold tracking-tight">
                    Kết nối & Trao đổi cơ hội thực tập
                  </h2>
                  <p className={`max-w-xl text-sm ${theme.mutedText}`}>
                    Nếu anh/chị đang tìm kiếm thực tập sinh Node.js / JavaScript
                    ham học hỏi và có kinh nghiệm xây dựng dự án thực tế, hãy
                    liên hệ với tôi qua email hoặc GitHub bên dưới.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:me@duykhanh09103.dev"
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${theme.primaryBtn}`}
                  >
                    <Mail className="h-4 w-4" />
                    Gửi Email trực tiếp
                  </a>
                  <a
                    href="https://github.com/duykhanh09103"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${theme.outlineBtn}`}
                  >
                    <Github className="h-4 w-4" />
                    github.com/duykhanh09103
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={`border-t py-8 ${theme.sectionBorder}`}>
        <div
          className={`mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 ${theme.subtleText}`}
        >
          <p>
            © {new Date().getFullYear()} Võ Thành Khánh Duy • Hồ sơ năng lực số
            (Digital Portfolio)
          </p>
          <p>Xây dựng với React & Tailwind CSS • Lưu trữ trên GitHub Pages</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
