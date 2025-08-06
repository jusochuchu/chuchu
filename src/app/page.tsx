import Image from "next/image";

// 플로팅 이모지 컴포넌트
function FloatingEmojis() {
  const emojis = [
    { emoji: "💖", style: "left-10 top-20 animate-float1" },
    { emoji: "⭐", style: "right-16 top-32 animate-float2" },
    { emoji: "🍡", style: "left-1/2 top-10 animate-float3" },
    { emoji: "💜", style: "right-8 bottom-20 animate-float4" },
    { emoji: "🍬", style: "left-20 bottom-10 animate-float5" },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {emojis.map((e, i) => (
        <span
          key={i}
          className={`absolute text-4xl opacity-60 ${e.style}`}
          style={{ filter: "drop-shadow(0 0 8px #fff)" }}
        >
          {e.emoji}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-yellow-50 flex flex-col items-center font-[var(--font-nanum-pen)]">
      <FloatingEmojis />
      {/* 상단 누끼 이미지 데코 */}
      <div className="w-full flex justify-between items-start px-2 sm:px-8 md:px-16 relative z-20 mt-2 mb-[-40px]">
        <div className="relative">
          <Image
            src="/a915e371a13d71d6971ed343b3d7972c.jpg"
            alt="행복하게 먹는 여성"
            width={220}
            height={220}
            className="rounded-3xl shadow-2xl border-4 border-white object-cover -rotate-6 bg-white"
            style={{maxWidth:'40vw', maxHeight:'220px'}} 
            priority
          />
        </div>
        <div className="relative">
          <Image
            src="/b0a358bc9197677a89b42475b59c4a40.jpg"
            alt="강아지 발바닥 아이스크림"
            width={200}
            height={200}
            className="rounded-3xl shadow-2xl border-4 border-white object-cover rotate-6 bg-white"
            style={{maxWidth:'36vw', maxHeight:'200px'}} 
            priority
          />
        </div>
      </div>
      {/* Hero Section */}
      <header className="w-full flex flex-col items-center py-16 gap-4 z-10">
        <h1 className="text-5xl sm:text-7xl font-extrabold text-pink-500 drop-shadow-lg flex items-center gap-2 [text-shadow:_0_0_8px_#fff,0_0_16px_#ff69b4]">
          츄츄chuchu <span className="animate-bounce">🍡💕</span>
        </h1>
        <p className="text-xl sm:text-2xl text-pink-700 font-semibold">
          귀엽고 맛있는 신상 퓨전떡, 매일 새로운 즐거움!
        </p>
        {/* 가운데 동그라미와 문구 복원 */}
        <div className="rounded-full shadow-lg border-4 border-pink-200 bg-white flex items-center justify-center w-[180px] h-[180px] relative">
          <span className="text-pink-500 text-center text-lg sm:text-xl font-extrabold font-[var(--font-nanum-pen)] px-4 leading-tight">한입에 행복,<br/>츄츄chuchu 퓨전떡</span>
          <span className="absolute bottom-4 right-4 text-2xl animate-wiggle">✨</span>
        </div>
        <button className="mt-6 px-8 py-3 bg-pink-400 text-white text-lg font-bold rounded-full shadow-md hover:scale-110 transition-transform hover:bg-pink-500 [text-shadow:_0_0_8px_#fff,0_0_16px_#ff69b4] hover:[text-shadow:_0_0_16px_#fff,0_0_32px_#ff69b4]">
          지금 주문하기
        </button>
      </header>

      {/* Service Features - Bento Grid */}
      <section className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-6 px-4 py-10 z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-2 border-2 border-pink-100 hover:scale-105 transition-transform hover:bg-pink-50">
          <span className="text-3xl animate-wiggle">🍡</span>
          <h2 className="font-bold text-lg text-pink-600">매일 새롭게, 오늘만의 떡을 만나보세요!</h2>
          <p className="text-center text-pink-500 text-sm">다양한 레시피로 매일 새로운 떡을 경험하세요.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-2 border-2 border-pink-100 hover:scale-105 transition-transform hover:bg-pink-50">
          <span className="text-3xl animate-wiggle2">🎁</span>
          <h2 className="font-bold text-lg text-pink-600">선물하기 좋은 사랑스러운 패키지</h2>
          <p className="text-center text-pink-500 text-sm">받는 순간 미소가 번지는 러블리 포장!</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-2 border-2 border-pink-100 hover:scale-105 transition-transform hover:bg-pink-50">
          <span className="text-3xl animate-wiggle3">🚚</span>
          <h2 className="font-bold text-lg">신선함을 그대로, 빠른 배송</h2>
          <p className="text-center text-pink-500 text-sm">전국 어디든 신선하게 당일배송!</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-2 border-2 border-pink-100 hover:scale-105 transition-transform hover:bg-pink-50">
          <span className="text-3xl animate-wiggle4">📸</span>
          <h2 className="font-bold text-lg">귀여움 폭발! 인증샷 이벤트 진행 중</h2>
          <p className="text-center text-pink-500 text-sm">SNS에 인증샷 올리고 다양한 혜택을 받아보세요.</p>
        </div>
      </section>

      {/* 후기/인증샷 */}
      <section className="w-full max-w-3xl py-8 px-4 z-10">
        <h3 className="text-2xl font-bold text-pink-600 mb-4 flex items-center gap-2">
          고객 후기 <span>💬</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-pink-100 rounded-2xl p-4 shadow flex flex-col items-center relative before:content-[''] before:absolute before:-bottom-3 before:left-6 before:w-6 before:h-6 before:bg-pink-100 before:rounded-bl-2xl">
            <span className="text-lg">비주얼도 맛도 최고! 선물용으로 강추해요💕</span>
            <span className="text-xs text-pink-500 mt-2">- @lovelyuser</span>
          </div>
          <div className="bg-pink-100 rounded-2xl p-4 shadow flex flex-col items-center relative before:content-[''] before:absolute before:-bottom-3 before:left-6 before:w-6 before:h-6 before:bg-pink-100 before:rounded-bl-2xl">
            <span className="text-lg">인증샷 이벤트 덕분에 할인도 받고 기분 최고예요!</span>
            <span className="text-xs text-pink-500 mt-2">- @sweettooth</span>
          </div>
        </div>
      </section>

      {/* 하단 CTA */}
      <footer className="w-full py-10 flex flex-col items-center gap-4 bg-pink-200 mt-8 z-10">
        <h4 className="text-xl font-bold text-pink-700">츄츄chuchu와 함께 달콤한 하루를 시작하세요!</h4>
        <button className="px-8 py-3 bg-pink-500 text-white text-lg font-bold rounded-full shadow-md hover:scale-110 transition-transform hover:bg-pink-600 [text-shadow:_0_0_8px_#fff,0_0_16px_#ff69b4] hover:[text-shadow:_0_0_16px_#fff,0_0_32px_#ff69b4]">
          상담/주문 문의하기 💌
        </button>
      </footer>
      {/* 누끼 이미지 데코 */}
      <Image
        src="/b0a358bc9197677a89b42475b59c4a40.jpg"
        alt="강아지 발바닥 아이스크림"
        width={140}
        height={140}
        className="hidden sm:block absolute left-4 bottom-4 z-20 rounded-2xl shadow-xl rotate-[-8deg] object-cover border-4 border-white"
        style={{background: 'white'}}
        priority
      />
      <Image
        src="/a915e371a13d71d6971ed343b3d7972c.jpg"
        alt="행복하게 먹는 여성"
        width={120}
        height={120}
        className="hidden sm:block absolute right-6 bottom-8 z-20 rounded-2xl shadow-xl rotate-[7deg] object-cover border-4 border-white"
        style={{background: 'white'}}
        priority
      />
    </div>
  );
}
