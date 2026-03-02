import catSvg from '../assets/images/cat.svg';
import styles from './DancingCat.module.css';

export default function DancingCat({ isPlaying, speed, danceStyle }) {
  const duration = (1 / speed).toFixed(2);

  return (
    <div className={styles.stage}>
      <div className={styles.spotlight} />
      <div
        className={`${styles.catWrapper} ${isPlaying ? styles[danceStyle] : ''}`}
        style={{ '--duration': `${duration}s` }}
        aria-label="춤추는 강아지"
        role="img"
      >
        <img src={catSvg} alt="강아지" className={styles.catImage} />
        {isPlaying && (
          <>
            <div className={styles.note1}>♪</div>
            <div className={styles.note2}>♫</div>
            <div className={styles.note3}>♩</div>
          </>
        )}
      </div>
      <div className={styles.shadow} />
    </div>
  );
}
