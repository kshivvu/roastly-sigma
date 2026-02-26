"use client";

import { useState ,useEffect} from "react";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";
import { Rubik_Glitch, Orbitron } from "next/font/google";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { FlipWords } from "@/components/ui/flip-words";
import FlipWordsDemo from "@/components/flip-words-demo";
import BackgroundGradientDemo from "@/components/background-gradient-demo";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { motion } from "framer-motion";
const glitch = Rubik_Glitch({
  subsets: ["latin"],
  weight: "400",
});
const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});




const Home = () => {
  
  const loadingMessages = [
    "Scanning your link...",
    "Judging your life choices...",
    "Analyzing cringe levels...",
    "Measuring desperation...",
    "Consulting the roast council...",
    "Evaluating your decision-making...",
    "Checking for embarrassment...",
    "Calibrating sarcasm engine...",
    "Charging humiliation module...",
    "Preparing emotional damage...",
    "Running cringe detection...",
    "Reading between the lines...",
    "Checking how down bad this is...",
    "Estimating secondhand embarrassment...",
    "Loading savage mode...",
    "Warming up the insult generator...",
    "Summoning digital disappointment...",
    "Cross-checking with clown database...",
    "Fetching unnecessary confidence...",
    "Analyzing overconfidence...",
    "Preparing mild disrespect...",
    "Reviewing questionable taste...",
    "Fact-checking your choices...",
    "Auditing your personality...",
    "Running vibe check...",
    "Inspecting main character syndrome...",
    "Calculating delusion levels...",
    "Estimating regret potential...",
    "Compiling roast script...",
    "Evaluating internet behavior...",
    "Looking for self-awareness...",
    "Checking emotional stability...",
    "Processing risky click...",
    "Detecting attention seeking...",
    "Analyzing productivity guilt...",
    "Assessing side-quest behavior...",
    "Checking for overthinking...",
    "Consulting sarcasm AI...",
    "Downloading disappointment...",
    "Generating subtle disrespect...",
    "Reviewing questionable ambition...",
    "Checking for LinkedIn energy...",
    "Detecting fake productivity...",
    "Measuring hustle delusion...",
    "Scanning for coping mechanisms...",
    "Checking vibe authenticity...",
    "Calculating roast intensity...",
    "Activating mockery protocol...",
    "Loading sarcasm kernel...",
    "Revisiting your browser history (just kidding)...",
    "Scanning for overconfidence...",
    "Reviewing daily life decisions...",
    "Checking for main character energy...",
    "Loading reality check...",
    "Applying emotional tax...",
    "Simulating life audit...",
    "Estimating unnecessary drama...",
    "Running clown detection...",
    "Preparing digital slap...",
    "Warming sarcasm circuits...",
    "Checking for late-night decisions...",
    "Analyzing impulsive behavior...",
    "Estimating overhype levels...",
    "Checking meme compatibility...",
    "Inspecting soft ego...",
    "Cross-verifying confidence...",
    "Running chaos algorithm...",
    "Checking for validation addiction...",
    "Loading roast enhancer...",
    "Analyzing cope patterns...",
    "Evaluating questionable clicks...",
    "Checking attention span...",
    "Preparing gentle disrespect...",
    "Simulating embarrassment forecast...",
    "Estimating cringe radius...",
    "Loading personality patch...",
    "Checking humor tolerance...",
    "Activating subtle violence...",
    "Reviewing internet presence...",
    "Checking delulu index...",
    "Analyzing ambition vs reality...",
    "Detecting cope strategy...",
    "Running emotional audit...",
    "Preparing ego nudge...",
    "Scanning confidence levels...",
    "Checking post-worthy potential...",
    "Simulating regret...",
    "Loading character development...",
    "Analyzing questionable motivation...",
    "Checking self-awareness module...",
    "Running self-reflection...",
    "Evaluating internet decisions...",
    "Activating roast protocol...",
    "Applying sarcasm layer...",
    "Finalizing humiliation..."
  ];


  const [uri, setUri] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const words = ["emotional damage", "custom", "funny", "sarcastic"];
  const [loadingText, setLoadingText] = useState("");

useEffect(() => {
  if (!loading) return;

  setLoadingText(
    loadingMessages[Math.floor(Math.random() * loadingMessages.length)]
  );

  const interval = setInterval(() => {
    const randomIndex = Math.floor(
      Math.random() * loadingMessages.length
    );
    setLoadingText(loadingMessages[randomIndex]);
  }, 1200);

  return () => clearInterval(interval);
}, [loading]);
  const handleSubmit = async () => {
    if (!uri) return;

    setResult("");
    setLoading(true);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/shorten`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ originalUrl: uri }),
    });
    const data = await res.json();
    setResult(data.shortUrl);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center relative pb-24 px-4">
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <h1
          className={`${glitch.className} font-bold text-4xl sm:text-5xl md:text-6xl text-purple-500 text-center tracking-wider`}
        >
          ROASTLY
        </h1>
      </motion.header>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="my-16 flex justify-center"
      >
        <div
          className={`text-center text-2xl sm:text-3xl md:text-4xl text-cyan-400 font-semibold px-4 ${orbitron.className}`}
        >
          Turn your boring links into{" "}
          <FlipWords words={words} className="text-purple-400 font-bold mx-2" />
          links.
        </div>
      </motion.section>
      <BackgroundGradient className="p-5 lg:px-32 lg:py-20 flex flex-col items-center justify-center bg-black rounded-[22px]">
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Drop the link you regret sharing..."
            value={uri}
            onChange={(e) => setUri(e.target.value)}
            className="w-full text-sm sm:text-base lg:text-xl px-3 py-2 border-2 border-gray-500 rounded-lg text-white bg-transparent hover:border-cyan-300 focus:border-cyan-400 outline-none transition-all duration-300"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-4 text-xl bg-linear-to-r from-indigo-600 to-violet-500 hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.8)] flex items-center justify-center gap-2 w-full px-4 py-2 rounded-lg text-white transition-all duration-300"
          >
            {loading ? loadingText: "Generate Emotional Damage 😈"}
          </button>

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 bg-black border border-cyan-400 p-4 rounded-md"
            >
              <p className="text-gray-400 text-sm mb-2">Your roasted link:</p>
              <p className="text-cyan-400 wrap-break-word font-mono">{result}</p>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="mt-3 text-sm text-purple-400 hover:text-purple-300"
              >
                Copy link
              </button>
            </motion.div>
          )}
        </div>
      </BackgroundGradient>

      <ShootingStars />
      <StarsBackground />
      <footer className="mt-16 text-center text-sm text-gray-500">
        Made with 💖 by{" "}
        <a
          href="https://instagram.com/kshivvu"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-400 relative z-50 hover:text-purple-300 cursor-pointer transition-colors duration-300"
        >
          @kshivvu
        </a>
      </footer>
    </main>
  );
};

export default Home;
