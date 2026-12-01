'use client';
import GetDailyGenre from './GetDailyGenre';
import 'swiper/css'; // 기본 스타일

function Genre() {
  const { dailyGenre } = GetDailyGenre();

  return (
    <div className="mood-container">
      <span>today is...</span>

      {dailyGenre ? (
        <>
          <span>{dailyGenre.icon}</span>
          <b>{dailyGenre.name}</b>
        </>
      ) : (
        <>
          <span>🎧</span>
          <b>loading</b>
        </>
      )}
    </div>
  )
}

export default Genre