import { useState } from "react";

interface BandMemberCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export function BandMemberCard({
  name,
  role,
  bio,
  image,
}: BandMemberCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-[26rem] w-full max-w-72 cursor-pointer perspective-1000 sm:h-96"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full backface-hidden bg-zinc-900 border-2 border-zinc-700 rounded-lg overflow-hidden shadow-2xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center p-5 sm:p-6">
            <div className="mb-4 h-36 w-36 overflow-hidden rounded-full border-4 border-zinc-600 bg-zinc-800 sm:h-48 sm:w-48">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
              {name}
            </h3>
            <p className="text-center text-base uppercase tracking-wider text-red-500 sm:text-lg">
              {role}
            </p>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full backface-hidden bg-gradient-to-br from-red-900 to-black border-2 border-red-700 rounded-lg overflow-hidden shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center p-6 sm:p-8">
            <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              {name}
            </h3>
            <p className="text-center text-sm leading-relaxed text-zinc-200 sm:text-base">
              {bio}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
