import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_CALLOUTS, BUILDING_STAGES } from '../data/sriJayamData';

export const BlueprintStagesSection: React.FC = () => {
  const [activeCallout, setActiveCallout] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(5);

  const selectedCallout =
    BLUEPRINT_CALLOUTS.find((c) => c.id === activeCallout) ?? BLUEPRINT_CALLOUTS[0];
  const currentStage = BUILDING_STAGES[activeStageIdx] ?? BUILDING_STAGES[0];
  const stageNum = activeStageIdx + 1;

  return (
    <section id="stages" className="bg-white text-[#121816]">
      {/* CAD Blueprint on Clean White Engineering Sheet */}
      <div className="py-20 sm:py-28 px-4 sm:px-8 border-b border-[#0F3D34]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
                Structural &amp; Elevation Engineering
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-[#121816] leading-[1.02]">
                Drawn before it is built.
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md">
              Every column, plinth beam, concealed conduit, and facade louver is engineered in
              detailed CAD drawings prior to site marking. Click callouts 1–4.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#F7F6F1] arch-grid-light border border-[#0F3D34]/12 p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 720 330"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Architectural elevation cross-section blueprint of 3-story villa"
                >
                  <line x1="30" y1="280" x2="690" y2="280" stroke="#0F3D34" strokeWidth="1.6" />
                  <line
                    x1="30"
                    y1="286"
                    x2="690"
                    y2="286"
                    stroke="#0F3D34"
                    strokeWidth="0.6"
                    strokeDasharray="4 4"
                  />

                  <g stroke="#0F3D34" strokeOpacity="0.45" strokeWidth="0.8">
                    <line x1="65" y1="55" x2="65" y2="280" />
                    <line x1="56" y1="55" x2="74" y2="55" />
                    <line x1="56" y1="115" x2="74" y2="115" />
                    <line x1="56" y1="185" x2="74" y2="185" />
                    <line x1="56" y1="262" x2="74" y2="262" />
                  </g>
                  <g fill="#0F3D34" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    <text x="16" y="58">+9.80m</text>
                    <text x="16" y="118">+6.80m</text>
                    <text x="16" y="188">+3.60m</text>
                    <text x="16" y="265">+0.45m</text>
                  </g>

                  <motion.g
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    fill="none"
                    stroke="#0F3D34"
                  >
                    <rect x="120" y="262" width="480" height="18" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.9" />
                    <rect x="135" y="185" width="450" height="77" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.75" />
                    <rect x="155" y="198" width="125" height="64" strokeWidth="1" />
                    <rect x="330" y="196" width="60" height="66" strokeWidth="1.2" />
                    <rect x="440" y="198" width="125" height="64" strokeWidth="1" />

                    <rect x="115" y="175" width="490" height="10" strokeWidth="1.5" fill="#E6F0E9" />
                    <rect x="122" y="115" width="210" height="60" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.88" />
                    <rect x="388" y="115" width="210" height="60" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.88" />
                    <rect x="332" y="115" width="56" height="60" strokeWidth="1" strokeDasharray="3 3" />
                    {[402, 412, 422, 432, 442, 452].map((lx) => (
                      <line key={lx} x1={lx} y1="118" x2={lx} y2="172" stroke="#C8A96A" strokeWidth="1.4" />
                    ))}
                    <line x1="122" y1="154" x2="332" y2="154" stroke="#134E43" strokeWidth="1.2" />
                    <line x1="465" y1="154" x2="598" y2="154" stroke="#134E43" strokeWidth="1.2" />

                    <rect x="115" y="105" width="490" height="10" strokeWidth="1.5" fill="#E6F0E9" />
                    <rect x="150" y="55" width="420" height="50" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.8" />
                    <rect x="132" y="45" width="456" height="10" strokeWidth="1.6" fill="#E6F0E9" />
                    {[152, 168, 184, 200, 216, 232].map((px) => (
                      <line key={px} x1={px} y1="45" x2={px} y2="62" stroke="#0F3D34" strokeWidth="1.1" />
                    ))}
                  </motion.g>

                  {BLUEPRINT_CALLOUTS.map((node) => {
                    const isActive = activeCallout === node.id;
                    return (
                      <g
                        key={node.id}
                        className="cursor-pointer"
                        onClick={() => setActiveCallout(node.id)}
                      >
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={isActive ? 17 : 13}
                          fill={isActive ? '#0F3D34' : '#FFFFFF'}
                          stroke="#0F3D34"
                          strokeWidth="2"
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                          fill={isActive ? '#C8A96A' : '#0F3D34'}
                        >
                          {node.id}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="border-l-2 border-[#C8A96A] pl-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#134E43] font-bold">
                      Detail 0{selectedCallout.id}
                    </span>
                    <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#E6F0E9] text-[#0F3D34] font-semibold">
                      {selectedCallout.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#121816]">
                    {selectedCallout.label}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {selectedCallout.detail}
                  </p>
                </div>

                <div className="divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
                  {BLUEPRINT_CALLOUTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveCallout(item.id)}
                      className={`w-full text-left py-2.5 px-2 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        activeCallout === item.id
                          ? 'text-[#0F3D34]'
                          : 'text-[#121816]/65 hover:text-[#0F3D34]'
                      }`}
                    >
                      <span>
                        <span className="font-mono-tech mr-2 text-[#C8A96A]">0{item.id}</span>
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-[10px] opacity-70">{item.tag}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Animated Step-by-Step House Construction Visualizer on Warm Cream */}
      <div className="bg-[#F7F6F1] text-[#121816] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#0F3D34]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
              Step by Step · 10 Construction Stages
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816] leading-[1.03]">
              Watch all 10 stages come together.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600">
              Click or hover any stage on the right to see how your home progresses from empty plot
              to key handover.
            </p>

            <div className="mt-8 rounded-3xl bg-white border border-[#0F3D34]/12 p-6 shadow-xs">
              <div className="flex items-center justify-between text-xs font-mono-tech mb-3">
                <span className="font-bold text-[#0F3D34]">
                  STAGE {currentStage.number} / 10 — {currentStage.title.toUpperCase()}
                </span>
                <span className="font-bold text-[#134E43]">{currentStage.elevationPct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#0F3D34]/12 overflow-hidden mb-5">
                <motion.div
                  animate={{ width: `${currentStage.elevationPct}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#0F3D34] to-[#C8A96A]"
                />
              </div>

              <svg viewBox="0 0 420 230" className="w-full h-auto" aria-label="Animated house build stages">
                <line x1="20" y1="205" x2="400" y2="205" stroke="#0F3D34" strokeWidth="2" />

                {stageNum >= 4 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <line x1="70" y1="196" x2="70" y2="205" stroke="#C8A96A" strokeWidth="2.5" />
                    <line x1="350" y1="196" x2="350" y2="205" stroke="#C8A96A" strokeWidth="2.5" />
                  </motion.g>
                )}

                {stageNum >= 5 && (
                  <motion.rect
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    style={{ transformOrigin: '210px 205px' }}
                    x="78"
                    y="191"
                    width="264"
                    height="14"
                    fill="#959B98"
                    stroke="#0F3D34"
                    strokeWidth="1.2"
                  />
                )}

                {stageNum >= 6 && (
                  <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    {[90, 175, 245, 320].map((cx) => (
                      <rect key={cx} x={cx} y="55" width="10" height="136" fill="#C4CAC6" stroke="#0F3D34" strokeWidth="1" />
                    ))}
                    <rect x="78" y="138" width="264" height="8" fill="#B5BCB8" stroke="#0F3D34" strokeWidth="1" />
                    <rect x="78" y="92" width="264" height="8" fill="#B5BCB8" stroke="#0F3D34" strokeWidth="1" />
                    <rect x="72" y="47" width="276" height="9" fill="#B5BCB8" stroke="#0F3D34" strokeWidth="1" />
                  </motion.g>
                )}

                {stageNum >= 7 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <rect x="92" y="146" width="236" height="45" fill={stageNum >= 9 ? '#FFFFFF' : '#B9644B'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="86" y="100" width="110" height="38" fill={stageNum >= 9 ? '#FFFFFF' : '#B9644B'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="224" y="100" width="110" height="38" fill={stageNum >= 9 ? '#FFFFFF' : '#B9644B'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="102" y="56" width="216" height="36" fill={stageNum >= 9 ? '#FFFFFF' : '#B9644B'} stroke="#0F3D34" strokeWidth="1" />
                  </motion.g>
                )}

                {stageNum === 8 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} stroke="#0F3D34" strokeWidth="1.8" strokeDasharray="3 3" fill="none">
                    <path d="M120 185 V120 H180" />
                    <path d="M295 185 V75 H240" />
                  </motion.g>
                )}

                {stageNum >= 9 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <rect x="108" y="153" width="56" height="36" fill={stageNum === 10 ? '#F9D689' : '#DCEAE4'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="195" y="155" width="28" height="36" fill="#8B4A27" stroke="#0F3D34" strokeWidth="1" />
                    <rect x="250" y="153" width="60" height="36" fill={stageNum === 10 ? '#F9D689' : '#DCEAE4'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="98" y="106" width="82" height="26" fill={stageNum === 10 ? '#F9D689' : '#DCEAE4'} stroke="#0F3D34" strokeWidth="1" />
                    <rect x="242" y="106" width="76" height="26" fill={stageNum === 10 ? '#F9D689' : '#DCEAE4'} stroke="#0F3D34" strokeWidth="1" />
                    {[234, 240, 246, 252].map((lx) => (
                      <line key={lx} x1={lx} y1="102" x2={lx} y2="136" stroke="#C8A96A" strokeWidth="2" />
                    ))}
                  </motion.g>
                )}

                {stageNum === 10 && (
                  <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <circle cx="52" cy="186" r="16" fill="#4D7843" />
                    <circle cx="368" cy="186" r="16" fill="#4D7843" />
                    <polygon points="182,205 238,205 224,191 196,191" fill="#D5D2CC" />
                  </motion.g>
                )}
              </svg>

              <p className="mt-3 text-sm text-[#121816] font-medium">
                {currentStage.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
            {BUILDING_STAGES.map((stage, idx) => {
              const isActive = activeStageIdx === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onMouseEnter={() => setActiveStageIdx(idx)}
                  onClick={() => setActiveStageIdx(idx)}
                  className="w-full text-left py-4 px-3 flex items-center justify-between gap-4 cursor-pointer transition-colors group"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-tech text-xs font-bold ${
                        isActive ? 'text-[#0F3D34]' : 'text-neutral-400 group-hover:text-[#0F3D34]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div>
                      <div
                        className={`font-display text-lg font-bold transition-transform ${
                          isActive
                            ? 'text-[#0F3D34] translate-x-1.5'
                            : 'text-[#121816] group-hover:translate-x-1'
                        }`}
                      >
                        {stage.title}
                      </div>
                      <div className="text-xs text-neutral-500 mt-0.5">{stage.description}</div>
                    </div>
                  </div>
                  <span
                    className={`font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                      isActive ? 'bg-[#E6F0E9] text-[#0F3D34]' : 'text-neutral-400'
                    }`}
                  >
                    {stage.elevationPct}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
