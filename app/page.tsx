"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const qTextOrder = [
    "Will you be my Valentine?",
    "Are you sureee?",
    "I would be upset if you say no...",
    "Please?",
    "Manda panda says yes!",
    "Say yes and make me the happiest person alive!",
  ];

  const qImageOrder = [
    "/mocha_ask.gif",
    "/mocha_ask2.gif",
    "/mocha_ask3.gif",
    "/mocha_ask4.gif",
    "/mocha_ask5.gif",
    "/mocha_ask6.gif",
  ];

  const qImageYes = [
    "/happy_valentines.gif",
    "yes1.gif",
    "yes2.gif",
    "yes3.gif",
    "yes4.gif",
  ];

  const qTogetherImages = [
    "/together1.JPEG",
    "/together2.JPG",
    "/together3.JPEG",
    "/together4.jpeg",
    "/together5.jpeg",
    "/together6.jpg",
    "/together7.jpg",
    "/together8.jpg",
  ];

  const [noHoverX, setNoHoverX] = useState(0);
  const [noHoverY, setNoHoverY] = useState(0);
  const [showYes, setShowYes] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [question, setQuestion] = useState("Will you be my Valentine?");

  const [image, setImage] = useState("/mocha_ask.gif");
  const [imageYes, setImageYes] = useState("/happy_valentines.gif");
  const [togetherImage, setTogetherImage] = useState("/together1.JPEG");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [side, setSide] = useState(0);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * 5);
    setImageYes(qImageYes[randomIndex]);
    const randomSide = Math.floor(Math.random() * 2);
    setSide(randomSide);
    const randomIndexTogether = Math.floor(
      Math.random() * qTogetherImages.length,
    );
    setTogetherImage(qTogetherImages[randomIndexTogether]);
  }, []);

  const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const distance = 200;

    setNoHoverX(Math.cos(angle) * +distance);
    setNoHoverY(Math.sin(angle) * +distance);

    const nextIndex = (questionIndex + 1) % qTextOrder.length;
    setQuestionIndex(nextIndex);
    setQuestion(qTextOrder[nextIndex]);
    setImage(qImageOrder[nextIndex]);
    setHasAnswered(true);
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center font-sans"
      style={{ backgroundColor: "#F5E6D3" }}
    >
      <main className="flex flex-col items-center justify-center gap-12 text-center px-8">
        {showYes == true ? (
          <div className="space-y-6">
            <h1 className="w-full h-fit flex flex-col items-center justify-center text-6xl text-[#2C1810] font-bold tracking-tight">
              <img src={imageYes} className="w-87.5" />
            </h1>
            <h2 className="text-5xl font-bold" style={{ color: "#2C1810" }}>
              Happy Valentine's Day! ❤️
            </h2>
            <p
              className="text-xl max-w-md mx-auto"
              style={{ color: "#A0826D" }}
            >
              🎉 I know you would say yes! 🎉
              <br />
              P.S. Try say yes again button for another surprise!
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              <h1 className="w-full h-fit flex items-center justify-center text-6xl text-[#2C1810] font-bold tracking-tight">
                {side == 0 && !hasAnswered && (
                  <img src={togetherImage} className="w-87.5" />
                )}
                <img src={image} className="w-87.5" />
                {side == 1 && !hasAnswered && (
                  <img src={togetherImage} className="w-87.5" />
                )}
              </h1>
              <h2 className="text-5xl font-bold" style={{ color: "#2C1810" }}>
                {question}
              </h2>
              <p
                className="text-xl max-w-md mx-auto"
                style={{ color: "#A0826D" }}
              >
                Like milk and mocha, we're a perfect blend
              </p>
            </div>

            <div className="w-full gap-6 flex justify-around flex-wrap h-24">
              <button
                onClick={() => setShowYes(true)}
                className="w-fit h-fit px-7 py-5 rounded-md text-2xl font-bold bg-[#8B5A3C] text-white transition-all duration-200 hover:scale-110"
              >
                Yes! ❤️
              </button>
              <div className="w-[120px] h-fit relative">
                <button
                  onClick={handleNoHover}
                  style={{
                    transform: `translate(${noHoverX}px, ${noHoverY}px)`,
                    position: "absolute",
                    left: "calc(50% - 50px)",
                  }}
                  className="w-fit h-fit px-7 py-5 text-white bg-[#8B5A3C] rounded-md text-2xl text-nowrap font-bold transition-all duration-100"
                >
                  No 💔
                </button>
              </div>
            </div>

            <div className="w-full flex justify-center items-center">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-transparent text-[#8B5A3C] rounded-md font-normal cursor-pointer hover:underline"
              >
                ↻ Refresh the page to see surprise!
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
