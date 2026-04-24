import { BandMemberCard } from "./components/BandMemberCard";
import { MusicPlayer } from "./components/MusicPlayer";
import bandPic from "./assets/Band_Pic.png";

export default function App() {
  const bandMembers = [
    {
      name: "Johnny Baba",
      role: "Guitar & Vocals",
      bio: "Fronting the band with raw energy and passion, Johnny brings the thunder to every performance.",
      image:
        "https://images.unsplash.com/photo-1589436983457-4e939d701f78?w=400&h=400&fit=crop",
    },
    {
      name: "Brian Carney",
      role: "Bass",
      bio: "Shredding since age 12, Brian's killer riffs define THE PiPES sound.",
      image:
        "https://images.unsplash.com/photo-1771616555188-c07f022c7a16?w=400&h=400&fit=crop",
    },
    {
      name: "RJ Rizzo",
      role: "Drums",
      bio: "Explosive power behind the kit, RJ's precision and intensity drive the band forward.",
      image:
        "https://images.unsplash.com/photo-1738236043491-4bdd7d76ce0b?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm border-b border-zinc-800 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="text-center text-xl font-bold text-white sm:text-left sm:text-2xl"
              style={{
                textShadow:
                  "2px 2px 0px #dc2626, 4px 4px 0px #991b1b, 6px 6px 8px rgba(0,0,0,0.8)",
              }}
            >
              THE PiPES
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:gap-8 sm:text-base">
              <a href="#home" className="hover:text-red-500 transition-colors">
                Home
              </a>
              <a href="#band" className="hover:text-red-500 transition-colors">
                Meet The Band
              </a>
              <a href="#music" className="hover:text-red-500 transition-colors">
                Music
              </a>
              <a href="#shows" className="hover:text-red-500 transition-colors">
                Shows
              </a>
              <a href="#video" className="hover:text-red-500 transition-colors">
                Video
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex items-start justify-center px-4 pt-32 pb-10 sm:px-6 sm:pt-28 sm:pb-12"
      >
        <div className="text-center">
          <img
            src={bandPic}
            alt="PiPES band pic"
            className="mx-auto mb-6 w-full max-w-3xl rounded-lg shadow-2xl sm:mb-8"
          />
          <p className="mx-auto max-w-2xl pt-4 text-base text-zinc-400 sm:pt-6 sm:text-xl">
            Original Rock n Roll from the heart. Electric. Raw. Unstoppable.
          </p>
        </div>
      </section>

      {/* Meet The Band */}
      <section id="band" className="bg-zinc-950 px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 text-center text-3xl font-bold text-white sm:text-5xl">
            MEET THE BAND
          </h2>
          <p className="mb-10 text-center text-base text-zinc-400 sm:mb-16 sm:text-lg">
            Hover over the cards to learn more about each member
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {bandMembers.map((member, index) => (
              <BandMemberCard
                key={index}
                name={member.name}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Music Player */}
      <section id="music" className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 text-center text-3xl font-bold text-white sm:text-5xl">
            LISTEN NOW
          </h2>
          <p className="mb-10 text-center text-base text-zinc-400 sm:mb-16 sm:text-lg">
            Sample our latest tracks
          </p>
          <MusicPlayer />
        </div>
      </section>

      {/* Promotional Video */}
      <section id="video" className="bg-zinc-950 px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-4 text-center text-3xl font-bold text-white sm:text-5xl">
            WATCH US ROCK
          </h2>
          <p className="mb-10 text-center text-base text-zinc-400 sm:mb-16 sm:text-lg">
            Promotional video coming soon
          </p>
          <div className="aspect-video rounded-lg border-2 border-zinc-700 bg-zinc-900 flex items-center justify-center px-4">
            <div className="text-center">
              <p className="mb-3 text-lg text-zinc-500 sm:mb-4 sm:text-xl">
                Video Player
              </p>
              <p className="text-sm text-zinc-600 sm:text-base">
                Attach your .mp4 file here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Shows */}
      <section id="shows" className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-10 text-center text-3xl font-bold text-white sm:mb-16 sm:text-5xl">
            UPCOMING SHOWS
          </h2>
          <div className="space-y-4">
            {[
              {
                date: "May 15, 2026",
                venue: "The Roxy Theater",
                city: "Los Angeles, CA",
              },
              {
                date: "May 22, 2026",
                venue: "Red Rocks Amphitheatre",
                city: "Morrison, CO",
              },
              {
                date: "June 5, 2026",
                venue: "The Fillmore",
                city: "San Francisco, CA",
              },
              {
                date: "June 12, 2026",
                venue: "House of Blues",
                city: "Chicago, IL",
              },
            ].map((show, index) => (
              <div
                key={index}
                className="rounded-lg border border-zinc-700 bg-zinc-900 p-4 transition-colors hover:border-red-700 sm:p-6"
              >
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div>
                    <p className="text-lg font-bold text-red-500">
                      {show.date}
                    </p>
                    <p className="text-lg text-white sm:text-xl">
                      {show.venue}
                    </p>
                    <p className="text-zinc-400">{show.city}</p>
                  </div>
                  <button className="w-full rounded-lg bg-red-600 px-6 py-3 font-bold transition-colors hover:bg-red-700 sm:w-auto">
                    GET TICKETS
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black px-4 py-8 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-zinc-500 sm:text-base">
            &copy; {new Date().getFullYear()} THE PiPES. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
