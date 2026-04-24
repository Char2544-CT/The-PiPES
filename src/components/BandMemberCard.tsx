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
      className="relative w-72 h-96 cursor-pointer perspective-1000"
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
          <div className="w-full h-full flex flex-col items-center justify-center p-6">
            <div className="w-48 h-48 rounded-full bg-zinc-800 mb-4 overflow-hidden border-4 border-zinc-600">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
            <p className="text-red-500 text-lg uppercase tracking-wider">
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
          <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <h3 className="text-2xl font-bold text-white mb-4">{name}</h3>
            <p className="text-zinc-200 text-center leading-relaxed">{bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
