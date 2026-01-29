"use client";

import {
  Sparkles,
  BookText,
  Wand2,
  Download,
  Palette,
  Users,
  LayoutDashboard,
  Check,
  Image as ImageIcon,
  Video,
  Scissors,
  BrainCircuit,
  FileText,
  SearchCode,
  ArrowRight,
  Clapperboard,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function LingJingAILandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0e1a] text-gray-200 font-sans overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#00f5d4]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#00f5d4]/5 rounded-full blur-[120px]" />
      </div>

      <Header />
      <main>
        <HeroSection />
        <CoreWorkflowsSection />
        <ToolsGridSection />
        <HowItWorksSection />
        <FeaturesSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[#0a0e1a]/70 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-7 w-7 text-[#00f5d4]" />
          <span className="text-xl font-bold tracking-wider text-white">
            灵境AI
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#workflows" className="hover:text-[#00f5d4] transition-colors">功能</a>
          <a href="#pricing" className="hover:text-[#00f5d4] transition-colors">定价</a>
          <a href="#features" className="hover:text-[#00f5d4] transition-colors">特色</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-gray-300 hover:text-[#00f5d4] transition-colors text-sm">
            登录
          </button>
          <button className="rounded-full bg-[#00f5d4] px-5 py-2 font-semibold text-black text-sm hover:shadow-[0_0_20px_rgba(0,245,212,0.4)] transition-all">
            免费试用
          </button>
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-white/5 bg-[#0a0e1a]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-4 text-sm">
          <a href="#workflows" className="hover:text-[#00f5d4]" onClick={() => setOpen(false)}>功能</a>
          <a href="#pricing" className="hover:text-[#00f5d4]" onClick={() => setOpen(false)}>定价</a>
          <a href="#features" className="hover:text-[#00f5d4]" onClick={() => setOpen(false)}>特色</a>
        </nav>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section className="container mx-auto px-4 py-24 md:py-36 text-center">
      <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/5 text-[#00f5d4] text-sm font-medium">
        AI驱动的下一代动漫创作平台
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
        灵境AI
      </h1>
      <h2 className="mt-2 text-2xl md:text-4xl font-bold text-white/80">
        AI动漫创作工作台
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
        将你的创意灵感，一键转化为精美动漫短片。从小说到剧本，从创意到成片，全流程AI赋能。
      </p>
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="w-full sm:w-auto rounded-full bg-[#00f5d4] px-8 py-3.5 font-semibold text-black hover:shadow-[0_0_30px_rgba(0,245,212,0.5)] transition-all hover:scale-105">
          免费试用
        </button>
        <button className="w-full sm:w-auto rounded-full border border-white/20 px-8 py-3.5 font-semibold text-white hover:bg-white/5 hover:border-[#00f5d4]/40 transition-all">
          了解更多
        </button>
      </div>
    </section>
  );
}

function CoreWorkflowsSection() {
  const workflows = [
    {
      title: "快速成片",
      tag: "推荐",
      tagColor: "bg-[#00f5d4]/10 text-[#00f5d4]",
      desc: "快速将灵感创意落地为动画短片。上传剧本或小说，选择视觉风格，AI自动生成分镜与画面，分钟级产出高质量动漫短片。",
      gradient: "from-[#00f5d4]/60 to-[#00f5d4]/10",
    },
    {
      title: "精品动漫",
      tag: null,
      tagColor: "",
      desc: "基于导演视角的精细创作。支持灵感、小说、剧本三种输入方式，内容解析→设定生成→分镜配置，打造专业级AI动漫。",
      gradient: "from-purple-500/40 to-purple-500/5",
    },
    {
      title: "短剧转绘",
      tag: "即将升级",
      tagColor: "bg-gray-700/60 text-gray-300",
      desc: "将真人短剧内容快速转化为动漫形式。导入真人短剧视频，一键转绘为日漫、国风等多种动漫风格，保留原片动态。",
      gradient: "from-orange-500/40 to-orange-500/5",
    },
  ];

  return (
    <section id="workflows" className="container mx-auto px-4 py-20">
      <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
        核心工作流
      </h2>
      <p className="mb-12 text-center text-gray-400 max-w-xl mx-auto">
        三大核心创作流水线，覆盖从快速出片到精品动漫的全场景需求
      </p>
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {workflows.map((w) => (
          <div
            key={w.title}
            className="group relative rounded-2xl p-px bg-gradient-to-b from-white/20 to-transparent hover:from-[#00f5d4]/60 transition-all duration-500"
          >
            <div className="h-full rounded-[15px] bg-[#0d1225] p-8 flex flex-col">
              <div className={`absolute top-0 left-0 right-0 h-32 rounded-t-[15px] bg-gradient-to-b ${w.gradient} opacity-30`} />
              <div className="relative flex items-center gap-3 mb-4">
                <h3 className="text-xl font-bold text-white">{w.title}</h3>
                {w.tag && (
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${w.tagColor}`}>
                    {w.tag}
                  </span>
                )}
              </div>
              <p className="relative text-gray-400 text-sm leading-relaxed flex-grow">
                {w.desc}
              </p>
              <div className="relative mt-6 flex items-center gap-2 text-[#00f5d4] text-sm font-medium group-hover:gap-3 transition-all">
                去创作 <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ToolsGridSection() {
  const tools = [
    { name: "图片生成", icon: ImageIcon, desc: "即梦4.0模型，2K高清" },
    { name: "视频生成", icon: Video, desc: "即梦3.0，720P/5s" },
    { name: "图像编辑", icon: Scissors, desc: "画布工具+AI编辑" },
    { name: "LoRA训练", icon: BrainCircuit, desc: "自定义风格模型" },
    { name: "小说拆解", icon: BookText, desc: "AI自动结构化拆解" },
    { name: "剧本创作", icon: FileText, desc: "AI辅助剧本撰写" },
    { name: "视频解析", icon: SearchCode, desc: "视频内容智能分析" },
  ];

  return (
    <section className="container mx-auto px-4 py-20">
      <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
        强大的AI工具箱
      </h2>
      <p className="mb-12 text-center text-gray-400 max-w-xl mx-auto">
        7大专业AI工具，覆盖图片、视频、文本全链路创作需求
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {tools.map((t) => (
          <div
            key={t.name}
            className="group flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/5 transition-all duration-300 cursor-pointer"
          >
            <t.icon className="h-8 w-8 text-[#00f5d4] group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-white text-sm">{t.name}</h3>
            <p className="text-xs text-gray-500 text-center">{t.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { icon: BookText, title: "上传创意", desc: "输入文本、上传小说/剧本，支持.txt .doc .docx格式" },
    { icon: Clapperboard, title: "AI智能解析", desc: "AI自动拆解内容，生成分镜、场景和角色设定" },
    { icon: Wand2, title: "风格生成", desc: "选择日漫、国漫、CG等视觉风格，AI生成高质量画面" },
    { icon: Download, title: "一键成片", desc: "编辑微调画面，添加配音字幕，导出完整动漫作品" },
  ];

  return (
    <section className="container mx-auto px-4 py-20">
      <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
        创作只需四步
      </h2>
      <p className="mb-16 text-center text-gray-400 max-w-xl mx-auto">
        从文字到动漫，极简创作流程
      </p>
      <div className="relative grid gap-8 md:grid-cols-4 max-w-5xl mx-auto">
        {/* Connection line */}
        <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#00f5d4]/50 via-[#00f5d4]/20 to-[#00f5d4]/50" />
        {steps.map((s, i) => (
          <div key={s.title} className="relative text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#00f5d4]/30 bg-[#0a0e1a] relative z-10">
              <s.icon className="h-8 w-8 text-[#00f5d4]" />
            </div>
            <span className="inline-block mb-2 text-[#00f5d4] text-xs font-bold">
              STEP {i + 1}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
            <p className="text-sm text-gray-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: BrainCircuit,
      title: "即梦4.0 AI模型",
      desc: "业界领先的AI图像与视频生成模型，支持2K分辨率输出，精准理解中文语义",
    },
    {
      icon: Palette,
      title: "多风格支持",
      desc: "日漫踪世界、奇幻卡通、国漫仙侠、CG史诗、极细线条韩漫等多种风格一键切换",
    },
    {
      icon: Users,
      title: "团队协作",
      desc: "支持多人协作创作，项目管理、用户角色分配、资产管理，适配专业动漫制作团队",
    },
    {
      icon: LayoutDashboard,
      title: "数据看板",
      desc: "实时监控项目进度、积分消耗、素材产出排行榜，让创作管理一目了然",
    },
  ];

  return (
    <section id="features" className="container mx-auto px-4 py-20">
      <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
        为什么选择灵境AI
      </h2>
      <p className="mb-12 text-center text-gray-400 max-w-xl mx-auto">
        专业级动漫创作平台，从个人创作者到专业团队全覆盖
      </p>
      <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 hover:border-[#00f5d4]/30 transition-colors"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#00f5d4]/10">
              <f.icon className="h-6 w-6 text-[#00f5d4]" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "体验版",
      price: "免费",
      unit: "",
      desc: "适合个人体验用户",
      features: ["100积分赠送", "图片生成", "基础工具", "社区支持"],
      cta: "立即体验",
      highlight: false,
    },
    {
      name: "专业版",
      price: "¥99",
      unit: "/月",
      desc: "适合独立创作者",
      features: [
        "5000积分/月",
        "全部工具解锁",
        "LoRA模型训练",
        "优先渲染队列",
        "专属客服支持",
      ],
      cta: "立即订阅",
      highlight: true,
    },
    {
      name: "企业版",
      price: "定制",
      unit: "",
      desc: "适合专业团队与工作室",
      features: [
        "无限积分",
        "团队协作管理",
        "数据看板",
        "私有模型部署",
        "专属技术支持",
        "API接入",
      ],
      cta: "联系我们",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="container mx-auto px-4 py-20">
      <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
        灵活的积分定价
      </h2>
      <p className="mb-12 text-center text-gray-400 max-w-xl mx-auto">
        按需购买积分，用多少付多少
      </p>
      <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-2xl p-px ${
              p.highlight
                ? "bg-gradient-to-b from-[#00f5d4] to-[#00f5d4]/20"
                : "bg-gradient-to-b from-white/20 to-transparent"
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#00f5d4] text-black text-xs font-bold px-3 py-1 rounded-full">
                最受欢迎
              </span>
            )}
            <div className="h-full rounded-[15px] bg-[#0d1225] p-8 flex flex-col">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{p.desc}</p>
              <div className="mt-6 mb-6">
                <span className="text-4xl font-extrabold text-white">
                  {p.price}
                </span>
                {p.unit && (
                  <span className="text-gray-400 text-sm">{p.unit}</span>
                )}
              </div>
              <ul className="space-y-3 flex-grow">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="h-4 w-4 text-[#00f5d4] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-full py-3 font-semibold text-sm transition-all ${
                  p.highlight
                    ? "bg-[#00f5d4] text-black hover:shadow-[0_0_20px_rgba(0,245,212,0.4)]"
                    : "border border-white/20 text-white hover:bg-white/5"
                }`}
              >
                {p.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080b16]">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-[#00f5d4]" />
              <span className="text-lg font-bold text-white">灵境AI</span>
            </div>
            <p className="text-sm text-gray-500">
              AI驱动的下一代动漫创作工作台
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">产品</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">快速成片</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">精品动漫</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">素材创作</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">LoRA训练</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">支持</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">帮助中心</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">客服指引</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">商务合作</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">法律</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-[#00f5d4] transition-colors">服务条款</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          © 2026 灵境AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
