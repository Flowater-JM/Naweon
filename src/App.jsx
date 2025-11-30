import React, { useState } from 'react';
import {
  AlertTriangle,
  GitMerge,
  Layers,
  Target,
  ArrowRight,
  Users,
  Sprout,
  Coins,
  Home,
  Network,
} from 'lucide-react';

const SmartFarmDiagram = () => {
  const [activeTab, setActiveTab] = useState('problem');

  // 데이터 구조
  const content = {
    problem: {
      id: 'problem',
      title: '① 문제 진단',
      subtitle: '왜 청년은 떠나는가?',
      color: 'red',
      icon: <AlertTriangle className="w-6 h-6" />,
      summary: '진입 장벽과 정주 여건 부족으로 인한 이탈',
      details: [
        { label: '농지·부지', text: '감당 불가능한 초기 토지/시설 비용' },
        { label: '금융 위험', text: '5~10억 대출 구조 (성공 아니면 파산)' },
        { label: '정주 여건', text: '주거·교통·문화 인프라 부족' },
        { label: '관계망', text: '또래 커뮤니티 및 멘토 네트워크 부재' },
      ],
      insight:
        '임대 기간(5~10년) 종료 후 지역 내 기반이 없어 타지로 이탈하는 현상 반복',
    },
    strategy: {
      id: 'strategy',
      title: '② 전략 축',
      subtitle: 'Two-Track & 파이프라인',
      color: 'emerald',
      icon: <GitMerge className="w-6 h-6" />,
      summary: '대상별 맞춤형 진입 경로 설계 (안착 vs 성장)',
      tracks: [
        {
          name: 'Track A: 안전 안착 (Safe-Landing)',
          target: '기반 없는 비승계 청년',
          goal: '실패해도 인생이 망가지지 않는 진입·학습 기회 제공',
        },
        {
          name: 'Track B: 스케일업 (Scale-Up)',
          target: '역량 있는 청년·승계농',
          goal: '주변 토지·금융·기술 패키지로 규모화 및 법인화 지원',
        },
      ],
      steps: [
        '모집',
        '선발/진단',
        '교육/실습',
        '임대입주',
        '스케일업',
        '지역정착',
      ],
    },
    tools: {
      id: 'tools',
      title: '③ 정책 수단',
      subtitle: '4대 핵심 패키지',
      color: 'blue',
      icon: <Layers className="w-6 h-6" />,
      summary: '토지·금융·정주·관계망의 통합 지원',
      items: [
        {
          icon: <Sprout size={18} />,
          title: '토지·공간',
          desc: '임대 종료 후 중장기 토지 확보 플랜(토지은행, REITs)',
        },
        {
          icon: <Coins size={18} />,
          title: '금융·투자',
          desc: '매출 연계 상환, 정주 펀드, 보증 지원 (대출 리스크 완화)',
        },
        {
          icon: <Home size={18} />,
          title: '정주·생활',
          desc: '직주근접 기숙형/공유주택, 육아·교육 패키지',
        },
        {
          icon: <Network size={18} />,
          title: '관계망',
          desc: '또래 네트워킹, 전문가 멘토링, 협동조합',
        },
      ],
    },
    outcome: {
      id: 'outcome',
      title: '④ 거버넌스 & 성과',
      subtitle: '지속 가능한 생태계',
      color: 'amber',
      icon: <Target className="w-6 h-6" />,
      summary: '남원형 거버넌스와 최종 목표',
      governance: '남원시(정책) + 농식품부(재원) + 민간(운영/투자) 협력 모델',
      goals: [
        '청년농의 실질적 소득 및 자산 형성',
        '임대 종료 후 남원 정착 비율 증가',
        '스마트팜의 지역 장기 성장 동력화',
      ],
    },
  };

  const renderActiveContent = () => {
    const data = content[activeTab];

    // 문제 진단 뷰
    if (activeTab === 'problem') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
            <h3 className="text-red-400 font-bold text-lg mb-2 flex items-center gap-2">
              <AlertTriangle size={20} /> 핵심 4대 제약
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.details.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-800 p-3 rounded border border-gray-700"
                >
                  <span className="text-red-300 font-bold block mb-1">
                    {item.label}
                  </span>
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-red-500/20 text-sm text-gray-300">
              <span className="font-bold text-red-400">Insight:</span>{' '}
              {data.insight}
            </div>
          </div>
        </div>
      );
    }

    // 전략 축 뷰
    if (activeTab === 'strategy') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.tracks.map((track, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border ${
                  idx === 0
                    ? 'bg-emerald-900/20 border-emerald-500/30'
                    : 'bg-teal-900/20 border-teal-500/30'
                }`}
              >
                <h4
                  className={`font-bold text-lg mb-2 ${
                    idx === 0 ? 'text-emerald-400' : 'text-teal-400'
                  }`}
                >
                  {track.name}
                </h4>
                <div className="text-sm text-gray-300 mb-2">
                  <span className="font-semibold text-white">대상:</span>{' '}
                  {track.target}
                </div>
                <div className="text-sm text-gray-400">{track.goal}</div>
              </div>
            ))}
          </div>

          <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <h4 className="text-emerald-400 font-bold text-sm mb-3">
              청년농 파이프라인 6단계
            </h4>
            <div className="flex flex-wrap items-center gap-2 justify-center">
              {data.steps.map((step, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="px-3 py-1 bg-gray-900 border border-emerald-500/40 rounded-full text-xs text-emerald-100 whitespace-nowrap">
                    {step}
                  </span>
                  {idx < data.steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-gray-600 mx-1" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 정책 수단 뷰
    if (activeTab === 'tools') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.items.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-3 p-3 bg-blue-900/10 border border-blue-500/20 rounded-lg hover:bg-blue-900/20 transition-colors"
              >
                <div className="mt-1 text-blue-400">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-blue-300 text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 성과 뷰
    if (activeTab === 'outcome') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="bg-amber-900/20 border border-amber-500/30 p-4 rounded-lg mb-4">
            <h4 className="text-amber-400 font-bold mb-2 flex items-center gap-2">
              <Users size={18} /> 남원형 거버넌스
            </h4>
            <p className="text-sm text-gray-300">{data.governance}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-amber-200 font-bold text-sm">최종 기대 효과</h4>
            {data.goals.map((goal, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-gray-800 p-3 rounded border border-gray-700"
              >
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-gray-200 text-sm">{goal}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans selection:bg-emerald-500/30">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">
            남원 스마트팜 육성지구 고도화 모델
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            청년 유입에서 정착(정주)까지 이어지는 순환 구조 시각화
          </p>
        </header>

        {/* Main Flow Navigation (Desktop) */}
        <div className="hidden md:flex justify-between items-center mb-8 relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 transform -translate-y-1/2"></div>

          {Object.values(content).map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section.id)}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 w-48 group bg-slate-950 ${
                activeTab === section.id
                  ? `scale-110 border-2 border-${section.color}-500 shadow-lg shadow-${section.color}-900/20`
                  : 'border border-slate-700 hover:border-slate-500 opacity-70 hover:opacity-100'
              }`}
            >
              <div
                className={`
                p-3 rounded-full 
                ${
                  activeTab === section.id
                    ? `bg-${section.color}-500 text-white`
                    : 'bg-slate-800 text-slate-400'
                }
              `}
              >
                {section.icon}
              </div>
              <div className="text-center">
                <div
                  className={`font-bold text-sm ${
                    activeTab === section.id
                      ? `text-${section.color}-400`
                      : 'text-slate-300'
                  }`}
                >
                  {section.title}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {section.subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide">
          {Object.values(content).map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                activeTab === section.id
                  ? `bg-${section.color}-500/20 border-${section.color}-500 text-${section.color}-400`
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>

        {/* Content Display Area */}
        <div className="grid md:grid-cols-12 gap-6">
          {/* Left Panel: Summary & Context */}
          <div className="md:col-span-4 space-y-4">
            <div
              className={`h-full p-6 rounded-2xl border bg-slate-900/50 backdrop-blur border-${content[activeTab].color}-500/20 flex flex-col justify-center`}
            >
              <div
                className={`inline-block p-3 rounded-lg bg-${content[activeTab].color}-500/10 mb-4 w-fit`}
              >
                <div className={`text-${content[activeTab].color}-400`}>
                  {content[activeTab].icon}
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {content[activeTab].title}
              </h2>
              <h3
                className={`text-lg text-${content[activeTab].color}-400 font-medium mb-4`}
              >
                {content[activeTab].subtitle}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {content[activeTab].summary}
              </p>
            </div>
          </div>

          {/* Right Panel: Detailed View */}
          <div className="md:col-span-8">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 min-h-[300px]">
              {renderActiveContent()}
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 text-center text-sm text-slate-400">
          이 모델은 <strong>"단순 유입"</strong>을 넘어{' '}
          <strong>"지역 내 완전한 정착"</strong>을 목표로 하는 순환형 생태계를
          그립니다.
        </div>
      </div>
    </div>
  );
};

export default SmartFarmDiagram;
