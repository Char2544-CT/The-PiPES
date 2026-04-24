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
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div
              className="text-2xl font-bold text-white"
              style={{
                textShadow:
                  "2px 2px 0px #dc2626, 4px 4px 0px #991b1b, 6px 6px 8px rgba(0,0,0,0.8)",
              }}
            >
              THE PiPES
            </div>
            <div className="flex gap-8">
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
        className="flex items-start justify-center px-6 pt-24 pb-12"
      >
        <div className="text-center">
          <img
            src={bandPic}
            alt="PiPES band pic"
            className="max-w-3xl mx-auto mb-8 rounded-lg shadow-2xl"
          />
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto pt-6">
            Original Rock n Roll from the heart. Electric. Raw. Unstoppable.
          </p>
        </div>
      </section>

      {/* Meet The Band */}
      <section id="band" className="py-20 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 text-white">
            MEET THE BAND
          </h2>
          <p className="text-center text-zinc-400 mb-16 text-lg">
            Hover over the cards to learn more about each member
          </p>
          <div className="flex flex-wrap justify-center gap-8">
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
      <section id="music" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 text-white">
            LISTEN NOW
          </h2>
          <p className="text-center text-zinc-400 mb-16 text-lg">
            Sample our latest tracks
          </p>
          <MusicPlayer />
        </div>
      </section>

      {/* Promotional Video */}
      <section id="video" className="py-20 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 text-white">
            WATCH US ROCK
          </h2>
          <p className="text-center text-zinc-400 mb-16 text-lg">
            Promotional video coming soon
          </p>
          <div className="aspect-video bg-zinc-900 border-2 border-zinc-700 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <p className="text-zinc-500 text-xl mb-4">Video Player</p>
              <p className="text-zinc-600">Attach your .mp4 file here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Shows */}
      <section id="shows" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-white">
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
                className="bg-zinc-900 border border-zinc-700 rounded-lg p-6 hover:border-red-700 transition-colors"
              >
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <p className="text-red-500 font-bold text-lg">
                      {show.date}
                    </p>
                    <p className="text-white text-xl">{show.venue}</p>
                    <p className="text-zinc-400">{show.city}</p>
                  </div>
                  <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition-colors">
                    GET TICKETS
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-zinc-500">
            &copy; {new Date().getFullYear()} THE PiPES. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
