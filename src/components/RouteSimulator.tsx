import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { PALETTE, ROUTE_SEGMENTS, ROUTE_STOPS, type RouteStop } from '../data/lrtData';

const TOTAL_KM = 17.59;
const TOTAL_MINUTES = 20;

export function RouteSimulator() {
  const [km, setKm] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [fleetStage, setFleetStage] = useState<'phase1' | 'max'>('phase1');

  useEffect(() => {
    if (!isPlaying) return;
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setKm((prev) => {
        const next = prev + dt * 1.45; // completes 17.59 km in ~12 seconds
        if (next >= TOTAL_KM) {
          setIsPlaying(false);
          return TOTAL_KM;
        }
        return next;
      });
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  const progressRatio = km / TOTAL_KM;
  const elapsedMinutes = Math.round(progressRatio * TOTAL_MINUTES * 10) / 10;

  // Determine current elevation profile segment:
  // 0 -> 12.1 km: Surface (ĐT.975)
  // 12.1 -> 12.88 km: Elevated (0.78 km)
  // 12.88 -> 15.59 km: Surface transition (total surface = 12.1 + 2.71 = 14.81 km)
  // 15.59 -> 17.59 km: Underground (2.00 km through APEC core)
  const currentTerrain = useMemo(() => {
    if (km >= 12.1 && km <= 12.88) {
      return {
        key: 'elevated',
        label: 'Đoạn trên cao · 0,78 km',
        color: PALETTE.sky,
        speed: 82,
        yOffset: 62,
      };
    }
    if (km >= 15.59) {
      return {
        key: 'underground',
        label: 'Đoạn đi ngầm · 2,00 km (Khu lõi APEC)',
        color: PALETTE.purple,
        speed: km > 17.2 ? 35 : 74,
        yOffset: 146,
      };
    }
    return {
      key: 'surface',
      label: 'Đoạn mặt đất · 14,81 km (Dải phân cách ĐT.975)',
      color: PALETTE.turq,
      speed: km < 0.5 ? 28 : 92,
      yOffset: 106,
    };
  }, [km]);

  // Nearest stop to display contextual editorial insight
  const activeStop: RouteStop = useMemo(() => {
    let closest = ROUTE_STOPS[0];
    let minDist = Math.abs(km - closest.km);
    for (const stop of ROUTE_STOPS) {
      const dist = Math.abs(km - stop.km);
      if (dist < minDist) {
        minDist = dist;
        closest = stop;
      }
    }
    return closest;
  }, [km]);

  // Map km to SVG coordinates (x from 40 to 960)
  const kmToX = (distance: number) => 40 + (distance / TOTAL_KM) * 920;
  const getProfileY = (distance: number) => {
    if (distance >= 12.1 && distance <= 12.88) return 64;
    if (distance > 12.0 && distance < 12.1) return 106 - ((distance - 12.0) / 0.1) * 42;
    if (distance > 12.88 && distance < 12.98) return 64 + ((distance - 12.88) / 0.1) * 42;
    if (distance >= 15.59) return 148;
    if (distance > 15.3 && distance < 15.59) return 106 + ((distance - 15.3) / 0.29) * 42;
    return 106;
  };

  const trainX = kmToX(km);
  const trainY = getProfileY(km);

  const handleTogglePlay = () => {
    if (km >= TOTAL_KM - 0.05) {
      setKm(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((v) => !v);
    }
  };

  return (
    <div className="bg-white border border-[#E5E7E4] rounded-lg p-5 md:p-8 space-y-8">
      {/* Header Row: Title + Simulator Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#ECEEEB]">
        <div>
          <p className="text-xs font-semibold text-[#24A4D3] tracking-wide">
            Trắc dọc kỹ thuật & Mô phỏng hành trình · 17,59 km đường đôi
          </p>
          <h3 className="mt-1.5 font-serif text-2xl md:text-3xl font-semibold text-[#17191A]">
            Hành trình 20 phút từ Sân bay Phú Quốc đến Trung tâm APEC
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-semibold text-white bg-[#42AE85] hover:bg-[#359470] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Tạm dừng tàu' : km >= TOTAL_KM - 0.05 ? 'Chạy lại tuyến' : 'Chạy thử đoàn tàu'}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setKm(0);
            }}
            aria-label="Đưa tàu về Ga 1"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs md:text-sm font-medium text-[#3E4448] bg-[#F3F4F2] hover:bg-[#E5E7E4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Về đầu tuyến
          </button>
        </div>
      </div>

      {/* Live Telemetry Bar (Tabular Numerals) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-md bg-[#FAFAF8] border border-[#ECEEEB]">
          <div className="text-xs text-[#646B70]">Lý trình hiện tại</div>
          <div className="mt-1 font-mono text-xl md:text-2xl font-semibold text-[#17191A] tabular-nums">
            {km.toFixed(2)} <span className="text-xs font-sans font-normal text-[#646B70]">/ 17,59 km</span>
          </div>
        </div>

        <div className="p-4 rounded-md bg-[#FAFAF8] border border-[#ECEEEB]">
          <div className="text-xs text-[#646B70]">Thời gian hành trình</div>
          <div className="mt-1 font-mono text-xl md:text-2xl font-semibold text-[#17191A] tabular-nums">
            {elapsedMinutes.toFixed(1)} <span className="text-xs font-sans font-normal text-[#646B70]">/ 20 phút</span>
          </div>
        </div>

        <div className="p-4 rounded-md bg-[#FAFAF8] border border-[#ECEEEB]">
          <div className="text-xs text-[#646B70]">Tốc độ vận hành (TK 70–100)</div>
          <div className="mt-1 font-mono text-xl md:text-2xl font-semibold text-[#17191A] tabular-nums">
            {isPlaying ? currentTerrain.speed : 0}{' '}
            <span className="text-xs font-sans font-normal text-[#646B70]">km/h</span>
          </div>
        </div>

        <div className="p-4 rounded-md bg-[#FAFAF8] border border-[#ECEEEB]">
          <div className="text-xs text-[#646B70]">Loại kết cấu tuyến</div>
          <div
            className="mt-1.5 text-xs md:text-sm font-semibold leading-snug"
            style={{ color: currentTerrain.color }}
          >
            {currentTerrain.label}
          </div>
        </div>
      </div>

      {/* Interactive SVG Elevation & Station Map */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[740px]">
          <svg
            viewBox="0 0 1000 220"
            className="w-full h-auto block"
            role="img"
            aria-label="Sơ đồ trắc dọc tuyến LRT Phú Quốc dài 17,59 km gồm 14,81 km mặt đất, 0,78 km trên cao và 2 km đi ngầm"
          >
            {/* Subtle ground elevation reference line */}
            <line
              x1="30"
              y1="112"
              x2="970"
              y2="112"
              stroke="#DCE0DC"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text x="32" y="130" fill="#7A8287" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Cốt mặt đất trục ĐT.975
            </text>

            {/* Underground zone subtle fill */}
            <rect
              x={kmToX(15.45)}
              y="112"
              width={kmToX(17.59) - kmToX(15.45) + 18}
              height="74"
              rx="6"
              fill="#AB69CE"
              fillOpacity="0.08"
            />
            <text
              x={kmToX(16.5)}
              y="177"
              textAnchor="middle"
              fill="#7A3D9E"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Hầm ngầm 2 km · Khu lõi APEC
            </text>

            {/* Elevated viaduct piers */}
            {[12.22, 12.44, 12.66, 12.84].map((pKm) => (
              <line
                key={pKm}
                x1={kmToX(pKm)}
                y1="68"
                x2={kmToX(pKm)}
                y2="112"
                stroke="#24A4D3"
                strokeWidth="2.5"
                strokeOpacity="0.45"
              />
            ))}
            <text
              x={kmToX(12.5)}
              y="46"
              textAnchor="middle"
              fill="#197FA6"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Trên cao 0,78 km
            </text>

            {/* Green grass & bougainvillea surface ribbon */}
            <rect
              x={kmToX(0)}
              y="108"
              width={kmToX(12.0) - kmToX(0)}
              height="6"
              fill="#98C44C"
              fillOpacity="0.35"
            />
            <text
              x={kmToX(6.0)}
              y="46"
              textAnchor="middle"
              fill="#2E8564"
              fontSize="11"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              14,81 km trên mặt đất · Dải phân cách ĐT.975 (Thảm cỏ xanh & hoa giấy)
            </text>

            {/* Track segments */}
            {/* Surface 1 */}
            <path
              d={`M ${kmToX(0)} 106 L ${kmToX(12.0)} 106`}
              fill="none"
              stroke={PALETTE.turq}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Elevated ramp + viaduct */}
            <path
              d={`M ${kmToX(12.0)} 106 L ${kmToX(12.1)} 64 L ${kmToX(12.88)} 64 L ${kmToX(12.98)} 106`}
              fill="none"
              stroke={PALETTE.sky}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Surface 2 */}
            <path
              d={`M ${kmToX(12.98)} 106 L ${kmToX(15.3)} 106`}
              fill="none"
              stroke={PALETTE.turq}
              strokeWidth="5"
            />
            {/* Underground descent + tunnel */}
            <path
              d={`M ${kmToX(15.3)} 106 L ${kmToX(15.59)} 148 L ${kmToX(17.59)} 148`}
              fill="none"
              stroke={PALETTE.purple}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Station & Depot Interactive Nodes */}
            {ROUTE_STOPS.map((stop) => {
              const sx = kmToX(stop.km);
              const sy = getProfileY(stop.km);
              const isSelected = activeStop.id === stop.id;
              const isDepot = stop.id === 'depot';
              const labelY =
                stop.elevation === 'elevated'
                  ? sy - 16
                  : stop.elevation === 'underground'
                    ? sy - 14
                    : sy + 26;

              return (
                <g
                  key={stop.id}
                  onClick={() => {
                    setIsPlaying(false);
                    setKm(stop.km);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={sx}
                    cy={sy}
                    r={isSelected ? 10 : 7}
                    fill="#FFFFFF"
                    stroke={stop.color}
                    strokeWidth={isSelected ? 3.5 : 2.5}
                  />
                  <text
                    x={sx}
                    y={labelY}
                    textAnchor={stop.km === 0 ? 'start' : stop.km === TOTAL_KM ? 'end' : 'middle'}
                    fill={isSelected ? '#17191A' : '#52585D'}
                    fontSize={isSelected ? '11.5' : '10.5'}
                    fontWeight={isSelected ? '700' : '500'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {isDepot ? 'Depot' : `Ga ${stop.index}`}
                  </text>
                  <text
                    x={sx}
                    y={labelY + 13}
                    textAnchor={stop.km === 0 ? 'start' : stop.km === TOTAL_KM ? 'end' : 'middle'}
                    fill="#7A8287"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {stop.km.toFixed(stop.km === 0 ? 0 : 1)}km
                  </text>
                </g>
              );
            })}

            {/* Animated LRT Train Indicator */}
            <g transform={`translate(${trainX}, ${trainY - 12})`}>
              <rect
                x="-22"
                y="-8"
                width="44"
                height="13"
                rx="4"
                fill={PALETTE.orange}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <rect x="-15" y="-5" width="8" height="4.5" rx="1" fill="#FFFFFF" fillOpacity="0.92" />
              <rect x="-4" y="-5" width="8" height="4.5" rx="1" fill="#FFFFFF" fillOpacity="0.92" />
              <rect x="7" y="-5" width="9" height="4.5" rx="1" fill="#FFCC00" />
            </g>
          </svg>
        </div>
      </div>

      {/* Scrubbing Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#646B70]">
          <span>Kéo thanh trượt hoặc nhấp từng nhà ga trên sơ đồ để khảo sát tuyến</span>
          <span className="font-mono tabular-nums font-semibold text-[#17191A]">
            {Math.round(progressRatio * 100)}% hành trình
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={TOTAL_KM}
          step={0.05}
          value={km}
          aria-label="Vị trí đoàn tàu theo km"
          onChange={(e) => {
            setIsPlaying(false);
            setKm(parseFloat(e.target.value));
          }}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#42AE85] bg-[#ECEEEB]"
        />
      </div>

      {/* Active Stop Contextual Brief + Fleet Scale Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#ECEEEB]">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span style={{ color: activeStop.color }}>{activeStop.elevationLabel}</span>
            <span aria-hidden="true" className="text-[#9CA3AF]">·</span>
            <span className="font-mono tabular-nums text-[#646B70]">
              Km {activeStop.km.toFixed(2)} · Phút thứ {activeStop.minute}
            </span>
          </div>
          <h4 className="font-serif text-xl font-semibold text-[#17191A]">{activeStop.name}</h4>
          <p className="text-xs font-medium text-[#52585D]">{activeStop.role}</p>
          <p className="text-sm text-[#3E4448] leading-relaxed pt-1">{activeStop.detail}</p>
        </div>

        {/* Fleet Stage Selector */}
        <div className="lg:col-span-5 bg-[#FAFAF8] border border-[#ECEEEB] rounded-md p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#17191A]">Quy mô đoàn tàu năng lượng sạch</span>
            <div className="inline-flex p-0.5 rounded bg-[#ECEEEB]">
              <button
                type="button"
                onClick={() => setFleetStage('phase1')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  fleetStage === 'phase1' ? 'bg-white text-[#17191A] shadow-xs' : 'text-[#52585D]'
                }`}
              >
                Giai đoạn 1
              </button>
              <button
                type="button"
                onClick={() => setFleetStage('max')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  fleetStage === 'max' ? 'bg-white text-[#17191A] shadow-xs' : 'text-[#52585D]'
                }`}
              >
                Tối đa
              </button>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#17191A] tabular-nums">
              {fleetStage === 'phase1' ? '6 – 10' : '14'}
            </span>
            <span className="text-xs text-[#52585D]">đoàn tàu vận hành đồng thời</span>
          </div>

          {/* Train fleet visual bar */}
          <div className="grid grid-cols-14 gap-1" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, idx) => {
              const active = fleetStage === 'max' ? true : idx < 10;
              const phaseMin = idx < 6;
              return (
                <div
                  key={idx}
                  className="h-2.5 rounded-xs transition-colors duration-200"
                  style={{
                    backgroundColor: !active
                      ? '#E5E7E4'
                      : fleetStage === 'max'
                        ? PALETTE.orange
                        : phaseMin
                          ? PALETTE.turq
                          : PALETTE.lime,
                  }}
                />
              );
            })}
          </div>
          <p className="text-xs text-[#646B70] leading-relaxed">
            {fleetStage === 'phase1'
              ? 'Tỉnh An Giang và Tập đoàn Sun Group dự kiến đưa vào vận hành 6–10 đoàn tàu chạy bằng năng lượng sạch trong giai đoạn 1.'
              : 'Theo quy mô đầu tư xây dựng toàn tuyến, hệ thống có khả năng vận hành lên đến 14 đoàn tàu cùng một lúc.'}
          </p>
        </div>
      </div>

      {/* 3-Segment Structural Proportions Strip */}
      <div className="pt-4 border-t border-[#ECEEEB]">
        <div className="h-2.5 w-full rounded-sm overflow-hidden flex gap-0.5 bg-[#ECEEEB]">
          {ROUTE_SEGMENTS.map((seg) => (
            <div
              key={seg.id}
              style={{ width: `${seg.share}%`, backgroundColor: seg.color }}
              title={`${seg.label}: ${seg.km} km (${seg.share}%)`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {ROUTE_SEGMENTS.map((seg) => (
            <div key={seg.id} className="space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold" style={{ color: seg.color }}>
                  {seg.label}
                </span>
                <span className="font-mono text-sm font-semibold text-[#17191A] tabular-nums">
                  {seg.km.toFixed(2).replace('.', ',')} km ({seg.share}%)
                </span>
              </div>
              <p className="text-xs text-[#52585D] leading-relaxed">{seg.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
