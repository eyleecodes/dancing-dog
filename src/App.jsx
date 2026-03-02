import './styles/global.css';
import styles from './App.module.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import { useEffect } from 'react';

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  left: `${8 + (i * 7.5) % 90}%`,
  animationDuration: `${6 + (i * 1.3) % 8}s`,
  animationDelay: `${(i * 0.7) % 8}s`,
  fontSize: `${0.7 + (i % 3) * 0.3}rem`,
  color: ['#ff6b9d', '#c084fc', '#fbbf24', '#34d399'][i % 4],
}));

export default function App() {
  const { isPlaying, speed, danceStyle, toggle, changeSpeed, changeDanceStyle } = useAnimation();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toggle]);

  return (
    <main className={styles.app}>
      <div className={styles.particles} aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div key={i} className={styles.particle} style={p} />
        ))}
      </div>

      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            <span>🐶</span>
            댄싱 독
            <span>🐶</span>
          </h1>
          <p className={styles.subtitle}>춤추는 강아지를 만나보세요!</p>
        </header>

        <DancingCat isPlaying={isPlaying} speed={speed} danceStyle={danceStyle} />

        <AnimationControls
          isPlaying={isPlaying}
          speed={speed}
          danceStyle={danceStyle}
          onToggle={toggle}
          onSpeedChange={changeSpeed}
          onStyleChange={changeDanceStyle}
        />

        <footer className={styles.footer}>
          <p>Space 키로 시작/정지 · 클릭하여 스타일 선택</p>
        </footer>
      </div>
    </main>
  );
}
