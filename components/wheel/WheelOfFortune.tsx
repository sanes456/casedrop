'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { WheelSegment } from '@/types';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import Button from '@/components/ui/Button';
import { formatGold } from '@/lib/utils';
import { WHEEL_SPIN_COST } from '@/lib/constants';

const SEGMENTS: WheelSegment[] = [
  { label: '50 Gold', reward: 50, color: '#8f9bb3', probability: 0.25 },
  { label: '100 Gold', reward: 100, color: '#3dc724', probability: 0.2 },
  { label: '150 Gold', reward: 150, color: '#4b7bec', probability: 0.15 },
  { label: '200 Gold', reward: 200, color: '#a55eea', probability: 0.12 },
  { label: '300 Gold', reward: 300, color: '#f7b731', probability: 0.1 },
  { label: '500 Gold', reward: 500, color: '#eb3b5a', probability: 0.08 },
  { label: '1000 Gold', reward: 1000, color: '#ff6b6b', probability: 0.05 },
  { label: 'JACKPOT', reward: 5000, color: '#ffd700', probability: 0.05 },
];

const SEGMENT_COUNT = SEGMENTS.length;
const ARC = (2 * Math.PI) / SEGMENT_COUNT;

export default function WheelOfFortune() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { userData, dispatch, checkAndUnlockAchievements } = useGame();
  const { t } = useLocale();
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ label: string; reward: number } | null>(null);
  const rotationRef = useRef(0);
  const spinSpeedRef = useRef(0);
  const animationIdRef = useRef<number | null>(null);
  const [freeSpin, setFreeSpin] = useState(false);

  const currentDate = new Date().toDateString();
  const [wheelUsedToday, setWheelUsedToday] = useState(false);

  useEffect(() => {
    if (userData.wheelLastSpinDate === currentDate) {
      setWheelUsedToday(true);
    }
  }, [userData.wheelLastSpinDate, currentDate]);

  const drawWheel = useCallback((rotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = canvas.offsetWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 10;

    ctx.clearRect(0, 0, size, size);

    // Draw segments
    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const startAngle = rotation + i * ARC - Math.PI / 2;
      const endAngle = startAngle + ARC;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();

      ctx.fillStyle = SEGMENTS[i].color;
      ctx.fill();

      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      const textAngle = startAngle + ARC / 2;
      const textRadius = radius * 0.65;
      const tx = cx + Math.cos(textAngle) * textRadius;
      const ty = cy + Math.sin(textAngle) * textRadius;

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(textAngle + Math.PI / 2);
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.max(10, size * 0.045)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 2;
      ctx.fillText(SEGMENTS[i].label, 0, 0);
      ctx.restore();
    }

    // Center circle
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.2);
    gradient.addColorStop(0, '#ffd700');
    gradient.addColorStop(1, '#b8860b');
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.15, 0, 2 * Math.PI);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pointer triangle (top)
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius - 5);
    ctx.lineTo(cx - 12, cy - radius - 25);
    ctx.lineTo(cx + 12, cy - radius - 25);
    ctx.closePath();
    ctx.fillStyle = '#ffd700';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, []);

  useEffect(() => {
    drawWheel(rotationRef.current);
  }, [drawWheel]);

  const handleSpin = useCallback(() => {
    if (spinning || (!freeSpin && userData.gold < WHEEL_SPIN_COST)) return;

    setSpinning(true);
    setResult(null);

    if (!freeSpin) {
      dispatch({ type: 'SPEND_GOLD', payload: { amount: WHEEL_SPIN_COST } });
    }

    // Determine winning segment
    const totalProb = SEGMENTS.reduce((s, seg) => s + seg.probability, 0);
    let roll = Math.random() * totalProb;
    let winIndex = 0;
    for (let i = 0; i < SEGMENTS.length; i++) {
      roll -= SEGMENTS[i].probability;
      if (roll <= 0) { winIndex = i; break; }
    }

    const spinDuration = 3000;
    const startTime = performance.now();
    const startRotation = rotationRef.current;
    const extraRotations = 5 + Math.random() * 3;
    const targetRotation = startRotation + extraRotations * 2 * Math.PI + (winIndex * ARC);

    function animateSpin(time: number) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / spinDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentRotation = startRotation + (targetRotation - startRotation) * eased;

      rotationRef.current = currentRotation;
      drawWheel(currentRotation);

      if (progress < 1) {
        animationIdRef.current = requestAnimationFrame(animateSpin);
      } else {
        setSpinning(false);
        const won = SEGMENTS[winIndex];
        setResult({ label: won.label, reward: won.reward });
        setWheelUsedToday(true);

        dispatch({
          type: 'SPIN_WHEEL',
          payload: { reward: won.reward, isJackpot: won.label === 'JACKPOT', date: currentDate },
        });
        setTimeout(() => checkAndUnlockAchievements(), 300);
      }
    }

    animationIdRef.current = requestAnimationFrame(animateSpin);
  }, [spinning, freeSpin, userData, dispatch, drawWheel, currentDate, checkAndUnlockAchievements]);

  useEffect(() => {
    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, []);

  const canSpin = !spinning && (freeSpin || userData.gold >= WHEEL_SPIN_COST) && !wheelUsedToday;

  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      <div className="relative w-72 h-72 md:w-80 md:h-80">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ filter: 'drop-shadow(0 0 30px rgba(255,215,0,0.15))' }}
        />
      </div>

      <div className="flex-1 text-center md:text-left space-y-4">
        <h2 className="text-2xl font-bold text-white">{t('wheel.title')}</h2>
        <p className="text-gray-400 text-sm">
          {t('wheel.description')}{'\n'}
          {t('wheel.firstFree')} {t('wheel.spinCost', { cost: WHEEL_SPIN_COST })}
        </p>

        <div className="space-y-2">
          {SEGMENTS.map((seg, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: seg.color }} />
              <span className="text-gray-300">{seg.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center md:items-start gap-3">
          <Button
            size="lg"
            onClick={handleSpin}
            disabled={!canSpin}
            glowColor="rgba(255,215,0,0.5)"
          >
            {spinning ? t('wheel.spinning') : wheelUsedToday ? t('wheel.alreadySpun') : freeSpin ? t('wheel.freeSpin') : t('wheel.spin')}
          </Button>

          {!wheelUsedToday && (
            <div className="flex gap-4 text-sm text-gray-500">
              <span>Free spin available: {freeSpin ? 'Yes' : 'No'}</span>
              <span>Balance: {formatGold(userData.gold)} Gold</span>
            </div>
          )}
        </div>

        {result && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center">
            <p className="text-green-400 font-bold text-lg">{t('wheel.won', { label: result.label })}</p>
            <p className="text-green-300 text-sm">{t('wheel.wonAmount', { gold: formatGold(result.reward) })}</p>
          </div>
        )}
      </div>
    </div>
  );
}
