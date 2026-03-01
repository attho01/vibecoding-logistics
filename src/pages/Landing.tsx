/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  TreePine,
  LayoutDashboard,
  AlertCircle,
  Table2,
  Clock,
  UploadCloud,
  BrainCircuit,
  Settings2,
  MousePointer2,
  RefreshCw,
  Cpu,
  Quote
} from "lucide-react";

function Counter({ value, suffix = "", decimals = 0, duration = 2 }: { value: number; suffix?: string; decimals?: number; duration?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return latest.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration: duration, ease: "easeOut" });
    }
  }, [isInView, value, count, duration]);

  return <span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</span>;
}

import { Link } from "react-router-dom";

// ... existing code ...

export default function Landing() {
  return (
    <div className="font-display bg-background-light text-slate-900 selection:bg-primary/10 selection:text-primary">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <TreePine size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-primary">VibeCoding</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a className="hover:text-primary transition-colors" href="#">서비스소개</a>
            <a className="hover:text-primary transition-colors" href="#">주요기능</a>
            <a className="hover:text-primary transition-colors" href="#">성공사례</a>
            <a className="hover:text-primary transition-colors" href="#">요금제</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-all">로그인</Link>
            <button className="px-5 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all">시작하기</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 wave-bg">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Logistics Automation AI
            </div>
            <h2 className="text-5xl lg:text-6xl font-black leading-[1.15] text-slate-900">
              엑셀 업로드 1분,<br />
              <span className="text-primary">AI가 당신의 물류 지도</span>를<br /> 완성합니다.
            </h2>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              수작업 정산과 배차 고민은 이제 AI에게 맡기세요. <br className="hidden md:block" />단 몇 번의 클릭으로 물류 프로세스를 최적화합니다.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="h-14 px-8 bg-primary text-white rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-primary/20">
                지금 무료로 시작하기
              </button>
              <button className="h-14 px-8 border-2 border-primary/20 text-primary rounded-xl font-bold text-lg hover:bg-primary/5 transition-all">
                데모 비디오 보기
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/20 transform lg:rotate-[-5deg] lg:translate-x-10 hover:rotate-0 transition-transform duration-700">
              <img
                alt="Dashboard Preview"
                className="w-full h-auto"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBenPIuy-tC6kM5T3szAako2mndNXyuiSQfrvv7Gdr00NJnVHIXMbS41lCx6j1fxp1vZwuo1QUnNIqNI_ae4I-_60IrI5EQD9LZp_IYHVFj_ZkyXWeSWNEv5ZumphNeIvLCyZiiaWbyz7IIFfonJLhKRn44ASmUKndJQQOt72JYnrHj9r-oE5V_fQjz7wSYjLSt4jBuph6-xy_Cp0GHKhrXsWEfr8lndQst3-gcZDAGw2onGWQLiNocxiBZi5TBe1HBRI3bueil8rI"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Stats Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -left-4 md:-left-12 top-1/4 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/50 z-20 flex items-center gap-4 hidden sm:flex"
            >
              <div className="size-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
                <ArrowRight size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-0.5">최적화 경로</p>
                <p className="text-3xl font-black text-slate-900 tracking-tight"><Counter value={142} suffix="개" duration={2.5} /></p>
              </div>
            </motion.div>

            {/* Floating Stats Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="absolute -right-4 md:-right-8 bottom-1/4 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/50 z-20 flex items-center gap-4 hidden sm:flex"
            >
              <div className="size-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-inner">
                <Table2 size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-0.5">절감된 물류비</p>
                <p className="text-3xl font-black text-slate-900 tracking-tight">₩<Counter value={12.4} suffix="억" decimals={1} duration={2.5} /></p>
              </div>
            </motion.div>

            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h3 className="text-3xl font-bold">물류 현장의 고질적인 문제, 더 이상 방치하지 마세요</h3>
            <p className="text-slate-500">수동 프로세스의 한계가 성장을 가로막고 있습니다.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <AlertCircle className="text-red-500" size={32} />,
                title: "Manual data errors",
                desc: "수작업으로 인한 데이터 기입 오류와 정산 불일치 문제를 해결합니다."
              },
              {
                icon: <Table2 className="text-amber-500" size={32} />,
                title: "Complex Excel",
                desc: "복잡한 엑셀 수식과 파편화된 데이터 관리의 한계를 넘어섭니다."
              },
              {
                icon: <Clock className="text-primary" size={32} />,
                title: "Delivery delays",
                desc: "비효율적인 경로 설계로 발생하는 배송 지연과 유류비 낭비를 방지합니다."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-background-light border border-slate-100 l-border"
              >
                <div className="size-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Visualization */}
      <section className="py-24 wave-bg border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h3 className="text-3xl font-bold text-primary">VibeCoding의 3단계 자동화 프로세스</h3>
          </motion.div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="size-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 border-4 border-primary/10">
                <UploadCloud className="text-primary" size={40} />
              </div>
              <h5 className="text-lg font-bold mb-2">데이터 업로드</h5>
              <p className="text-sm text-slate-500">기존에 사용하던 엑셀이나 CSV 파일을 그대로 드래그 앤 드롭하세요.</p>
            </motion.div>
            {/* Connector 1 */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3, duration: 0.6 }}
              style={{ transformOrigin: "left" }}
              className="hidden md:block absolute top-12 left-[25%] right-[60%] h-0.5 bg-gradient-to-r from-primary/5 via-primary/40 to-primary/5"
            ></motion.div>
            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="size-24 rounded-full bg-primary shadow-xl shadow-primary/30 flex items-center justify-center mb-6">
                <BrainCircuit className="text-white" size={40} />
              </div>
              <h5 className="text-lg font-bold mb-2 text-primary">AI 로직 설계</h5>
              <p className="text-sm text-slate-500">AI가 데이터를 분석하여 최적의 배차 경로와 물동량을 예측합니다.</p>
            </motion.div>
            {/* Connector 2 */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.7, duration: 0.6 }}
              style={{ transformOrigin: "left" }}
              className="hidden md:block absolute top-12 left-[60%] right-[25%] h-0.5 bg-gradient-to-r from-primary/5 via-primary/40 to-primary/5"
            ></motion.div>
            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="size-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 border-4 border-primary/10">
                <LayoutDashboard className="text-primary" size={40} />
              </div>
              <h5 className="text-lg font-bold mb-2">최적화 대시보드</h5>
              <p className="text-sm text-slate-500">완성된 물류 지도를 통해 실시간 가시성을 확보하고 즉시 실행하세요.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div className="space-y-4">
                <h3 className="text-4xl font-bold">코딩 한 줄 없이 만드는<br />나만의 물류 시스템</h3>
                <p className="text-slate-600">현장 관리자가 직접 설계하고 운영하는 노코드 워크플로우를 경험해 보세요.</p>
              </div>
              <ul className="space-y-6">
                {[
                  { icon: <MousePointer2 size={20} />, title: "Drag-and-drop Builder", desc: "복잡한 배차 로직을 마우스 클릭만으로 구성할 수 있습니다." },
                  { icon: <RefreshCw size={20} />, title: "Instant Excel Sync", desc: "엑셀 데이터가 수정되면 실시간으로 대시보드에 반영됩니다." },
                  { icon: <Cpu size={20} />, title: "ERP API Compatibility", desc: "기존 사용 중인 모든 ERP 시스템과 간편하게 연동됩니다." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h6 className="font-bold">{item.title}</h6>
                      <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl border border-slate-200 bg-background-light p-4 shadow-2xl">
                <img
                  alt="Feature Preview"
                  className="rounded-lg w-full h-auto"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6KvokTP05aJfqHNClCdeuI5RXnGpAGiUiApCsGuxLdj33zDlWcaPza7q1XDpzrEPxYfRrF62jJ1DkNh5AwP7289Xuebq3umJO_5couj5kjbYkGuzKgzCmfR_Pk6Ku8CNVBowuPqI1di3mc37Tg64o9Hi_9Ym6vwmKxrtjQmfqqCGI2fYRDpGiP5PETydE86m5Emt2y4CvSeeboZjQ8x867cPdlxNfxRRPgOvblOYiLXJRU8kMb_2lTIE6le3SXmCbUEwUJ9B8lQ8"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-xl max-w-[200px]">
                <p className="text-2xl font-bold"><Counter value={100} suffix="+" /></p>
                <p className="text-xs opacity-80 uppercase tracking-wider font-medium">Pre-built Automation Modules</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl font-bold">이미 앞서가는 기업들이 VibeCoding과 함께합니다</h3>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-10 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={64} />
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="size-16 rounded-full bg-slate-200 overflow-hidden">
                  <img
                    alt="User"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo1yM3kV0wfquj4lRY6ZbYTulmVdXxNPRwb5-KgLzA8FLO1wqP5LONrtASYNY0e9n-90JsP46E6UZAkx66cgY4QRtzmgkDvzeeIi_mYVVOZ6jfQEj7Lrgj8L4HIsnj5-DsTf6E3MSzRM6FhZS_dFu1LmOs512mUSQro8sSF0cAfqz3vZsaUIIGyACf1HWbsRykMmT_G5uFZm8719a5EABB8kcpABMv5oR0GMfVk9dwenZpD_QRJT0tapoQJMJI0VlcHzAM0QSJo1g"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-bold text-lg">김태훈 실장</p>
                  <p className="text-sm text-slate-500">OO물류 시스템 운영팀</p>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic">
                "수작업으로 하던 배차 시간이 80% 단축되었습니다. 특히 AI가 제안하는 최적 경로 덕분에 운송 비용이 몰라보게 줄었습니다."
              </p>
              <div className="flex items-center gap-6 pt-6 border-t border-primary/5">
                <div>
                  <p className="text-primary text-2xl font-black"><Counter value={15} suffix="%" /></p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Lead Time Reduction</p>
                </div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div>
                  <p className="text-primary text-2xl font-black"><Counter value={2.4} suffix="억" decimals={1} /></p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Annual Savings</p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="glass-card p-10 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={64} />
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="size-16 rounded-full bg-slate-200 overflow-hidden">
                  <img
                    alt="User"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBILaWtVs_T0JF79sQeJ9zyAe0hQ48WyPOtz1UWbs1wHCQiWoHn1N3oFAyDsV_81WXhHSebmeicg5d7nYctV1tDM5d1k277Bhj-NyCUdlMItq7-E6Z-tgKS15o7dvd7q_gu5KqDEmQF54uMaJ0L2Qg6AEuNLyMorp-ZMo09aXT08zpGuF-p0SmlX6a0_8h5ZIZtPn3sfb2g5VbsMW8aaF2yE4S3oMICIkwmbNSzmxrtH1tjiFpboqQtP6wtRfr7LsKG6yb58BwVa1w"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-bold text-lg">이민서 팀장</p>
                  <p className="text-sm text-slate-500">Global Supply Chain Manager</p>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic">
                "코딩을 모르는 물류 현장 전문가들이 직접 시스템을 고도화할 수 있다는 점이 가장 큰 혁신이었습니다."
              </p>
              <div className="flex items-center gap-6 pt-6 border-t border-primary/5">
                <div>
                  <p className="text-primary text-2xl font-black"><Counter value={99.9} suffix="%" decimals={1} /></p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Inventory Accuracy</p>
                </div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div>
                  <p className="text-primary text-2xl font-black"><Counter value={300} suffix="h" /></p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Monthly Work Saved</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor"></path>
          </svg>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8"
        >
          <h3 className="text-4xl md:text-5xl font-black leading-tight">귀사의 물류 현장을 혁신할<br />준비가 되셨나요?</h3>
          <p className="text-primary/20 bg-white/10 inline-block px-4 py-1 rounded-full text-sm font-bold">Risk-Free • No Coding Required • Start in 5 Minutes</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-primary rounded-xl font-bold text-xl hover:scale-105 transition-transform shadow-2xl">
              무료 데모 신청하기
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border-2 border-white/30 text-white rounded-xl font-bold text-xl hover:bg-white/10 transition-all">
              전문가 상담 예약
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="size-6 bg-primary rounded flex items-center justify-center text-white">
                  <TreePine size={14} />
                </div>
                <span className="text-lg font-bold text-primary">VibeCoding</span>
              </div>
              <p className="text-sm text-slate-500 max-w-xs">AI와 노코드로 물류의 미래를 설계합니다. 우리는 현장 전문가의 경험을 기술로 증폭시킵니다.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h6 className="font-bold text-sm">Product</h6>
                <ul className="text-sm text-slate-500 space-y-2">
                  <li><a className="hover:text-primary" href="#">Features</a></li>
                  <li><a className="hover:text-primary" href="#">Integrations</a></li>
                  <li><a className="hover:text-primary" href="#">Pricing</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="font-bold text-sm">Company</h6>
                <ul className="text-sm text-slate-500 space-y-2">
                  <li><a className="hover:text-primary" href="#">About Us</a></li>
                  <li><a className="hover:text-primary" href="#">Careers</a></li>
                  <li><a className="hover:text-primary" href="#">Blog</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h6 className="font-bold text-sm">Contact</h6>
                <ul className="text-sm text-slate-500 space-y-2">
                  <li><a className="hover:text-primary" href="#">Support</a></li>
                  <li><a className="hover:text-primary" href="#">Sales</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between text-xs text-slate-400">
            <p>© 2024 VibeCoding Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a className="hover:text-primary" href="#">Privacy Policy</a>
              <a className="hover:text-primary" href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
