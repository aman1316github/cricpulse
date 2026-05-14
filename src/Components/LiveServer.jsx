import React, { useEffect, useState } from "react";

const LiveServer = () => {
  const [flagUrl1, setFlagUrl1] = useState("");
  const [countryName1, setCountryName1] = useState("");
  const [flagUrl2, setFlagUrl2] = useState("");
  const [countryName2, setCountryName2] = useState("");
  const [liveScore, setLiveScore] = useState(""); // NEW

  useEffect(() => {
    // Fetch country flags
    const countryFlag = async () => {
      const res = await fetch(
        "https://api.cricapi.com/v1/countries?apikey=2a0d4c96-28b8-4835-b8ec-06e247be424f&offset="
      );
      const data = await res.json();
      data.data.forEach(flag=>{
        console.log(flag)
      })
      const randomCountry1 = data.data[Math.floor(Math.random() * data.data.length)];
      const randomCountry2 = data.data[Math.floor(Math.random() * data.data.length)];

      if (randomCountry1 && randomCountry2) {
        setFlagUrl1(randomCountry1.genericFlag);
        setCountryName1(randomCountry1.name);
        setFlagUrl2(randomCountry2.genericFlag);
        setCountryName2(randomCountry2.name);
      }
    };

    // Fetch live match scores
    const fetchLiveScore = async () => {
      try {
        const res = await fetch("http://localhost:3001/live-matches");
        const data = await res.json();
    
        if (data.matches && data.matches.length > 0) {
          const match = data.matches[0]; // First match from backend
    
          const team1 = match.teamInfo?.[0]?.name || "Team A";
          const team2 = match.teamInfo?.[1]?.name || "Team B";
    
          const score1 = match.score?.[0]
            ? `${match.score[0].r}/${match.score[0].w} (${match.score[0].o} ov)`
            : "N/A";
    
          const score2 = match.score?.[1]
            ? `${match.score[1].r}/${match.score[1].w} (${match.score[1].o} ov)`
            : "N/A";
    
          setLiveScore(`${team1}: ${score1}  |  ${team2}: ${score2}`);
        } else {
          setLiveScore("No live matches currently.");
        }
      } catch (error) {
        console.error("Error fetching live score:", error);
        setLiveScore("Error loading score.");
      }
    };
    
    

    countryFlag();
    fetchLiveScore();
  }, []);

  const now = new Date();
  const time = now.toLocaleTimeString();

  return (
    <div className="flex justify-between items-center bg-gradient-to-r from-gray-100 to-gray-300 p-10 rounded-2xl shadow-lg max-w-screen-lg mx-auto my-16 flex-wrap">
      {/* Left Side */}
      <div className="text-center flex-1 animate-fadeInLeft">
        <h1 className="text-3xl font-bold text-gray-800 mb-5 animate-pulse">
          LIVE SCORE
        </h1>

        {/* Flag Section */}
        <div className="flex items-center justify-center mb-4 gap-6">
          <div className="flex justify-center items-center flex-col">
            <div
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full animate-bounce shadow-lg"
              style={{
                backgroundImage: `url(${flagUrl1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <span className="text-[#1e1e1e] text-xl font-semibold">
              {countryName1}
            </span>
          </div>
          <span className="text-xl font-semibold text-gray-700">VS</span>
          <div className="flex justify-center items-center flex-col">
            <div
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full animate-bounce shadow-lg"
              style={{
                backgroundImage: `url(${flagUrl2})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <span className="text-[#1e1e1e] text-xl font-semibold">
              {countryName2}
            </span>
          </div>
        </div>

        {/* Live Score */}
        <p className="text-md text-black font-medium mb-2">{liveScore}</p>

        {/* Overs */}
        <p className="text-lg text-gray-600 mb-6">
          Overs <strong>17.3</strong>
        </p>

        {/* Button */}
        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg cursor-pointer shadow-md transition-all duration-300 ease-in-out hover:bg-blue-500">
          View All Live Matches
        </button>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center animate-fadeInRight">
        <div className="w-44 h-44 rounded-full border-4 border-blue-500 flex flex-col items-center justify-center text-center shadow-inner animate-spin-slow">
          <p className="text-gray-600 text-sm mb-3">Start at</p>
          <h2 className="text-2xl font-bold text-gray-800">{time}</h2>
        </div>
      </div>
    </div>
  );
};

export default LiveServer;
