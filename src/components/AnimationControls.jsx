import styles from './AnimationControls.module.css';

const DANCE_STYLES = [
  { id: 'bounce', label: '바운스', emoji: '🎵' },
  { id: 'spin', label: '스핀', emoji: '🌀' },
  { id: 'wave', label: '웨이브', emoji: '🌊' },
  { id: 'shake', label: '쉐이크', emoji: '🎸' },
];

const SPEEDS = [
  { value: 0.5, label: '느리게' },
  { value: 1, label: '보통' },
  { value: 2, label: '빠르게' },
];

export default function AnimationControls({ isPlaying, speed, danceStyle, onToggle, onSpeedChange, onStyleChange }) {
  return (
    <div className={styles.controls} role="group" aria-label="애니메이션 컨트롤">
      <button
        className={`${styles.playBtn} ${isPlaying ? styles.playing : styles.paused}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className={styles.btnIcon}>{isPlaying ? '⏸' : '▶'}</span>
        <span>{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>춤 스타일</p>
        <div className={styles.styleGrid}>
          {DANCE_STYLES.map(({ id, label, emoji }) => (
            <button
              key={id}
              className={`${styles.styleBtn} ${danceStyle === id ? styles.active : ''}`}
              onClick={() => onStyleChange(id)}
              aria-pressed={danceStyle === id}
            >
              <span>{emoji}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionLabel}>속도</p>
        <div className={styles.speedGroup}>
          {SPEEDS.map(({ value, label }) => (
            <button
              key={value}
              className={`${styles.speedBtn} ${speed === value ? styles.active : ''}`}
              onClick={() => onSpeedChange(value)}
              aria-pressed={speed === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
