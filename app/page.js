"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const sections = [
    "Home",
    "Sculptures",
    "Gallery",
    "Icons & Manuscripts",
    "Artworks",
    "Exhibition",
    "About Us",
  ];

  const [activeSection, setActiveSection] = useState("Home");
  const [displaySection, setDisplaySection] = useState("Home");
  const [fade, setFade] = useState(true);
  const [bgIndex, setBgIndex] = useState(0);

  // Background images for crossfade
  const bgImages = ["/bg1.jpg", "/bg2.jpg", "/bg3.jpg", "/bg4.jpg", "/bg5.jpg"];

  // Background slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 7000); // every 7s
    return () => clearInterval(interval);
  }, []);

  // Smooth fade between sections
  const handleSectionChange = (section) => {
    if (section === displaySection) return;
    setFade(false);
    setTimeout(() => {
      setDisplaySection(section);
      setFade(true);
    }, 300);
  };

  const sculptures = [
    { title: "Eternal Form", dimensions: "120 cm", price: 4500, currencyPrices: { USD: 4500, ETB: 4500*55 }, status: "For Sale", image: "/sculpture1.jpg" },
    { title: "Stone Dream", dimensions: "95 cm", price: 5000, currencyPrices: { USD: 5000, ETB: 5000*55 }, status: "Sold", image: "/sculpture2.jpg" },
  ];
  const paintings = [
    { title: "Morning Light", dimensions: "60 × 80 cm", price: 1200, currencyPrices: { USD: 1200, ETB: 1200*55 }, status: "For Sale", image: "/painting1.jpg" },
    { title: "Silent Depth", dimensions: "70 × 100 cm", price: 2500, currencyPrices: { USD: 2500, ETB: 2500*55 }, status: "Sold", image: "/painting2.jpg" },
  ];
  const icons = [
    { title: "Ancient Saint Icon", image: "/icon1.jpg" },
    { title: "Manuscript of Wisdom", image: "/manuscript1.jpg" },
  ];
  const artworks = [
    { title: "Abstract Flow", dimensions: "50 × 50 cm", price: 900, currencyPrices: { USD: 900, ETB: 900*55 }, status: "For Sale", image: "/artwork1.jpg" },
  ];
  const exhibitions = [
    { title: "Modern Sculptures Expo", date: "2025-12-01", location: "Addis Ababa Art Center", image: "/exhibition1.jpg" },
  ];

  return (
    <div className="relative min-h-screen text-black overflow-hidden">
      {/* ===== LIGHT BACKGROUND CROSSFADE ===== */}
      <div className="absolute inset-0 -z-10">
        {bgImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms]"
            style={{
              backgroundImage: `url(${img})`,
              opacity: i === bgIndex ? 1 : 0,
            }}
          ></div>
        ))}
        <div className="absolute inset-0 bg-white/80"></div> {/* White overlay */}
      </div>

      {/* ===== NAVIGATION BAR ===== */}
      <nav className="fixed top-0 left-0 w-full flex justify-center gap-6 py-4 z-50 bg-white/70 backdrop-blur-sm shadow">
        {sections.map((sec) => (
          <button
            key={sec}
            onClick={() => handleSectionChange(sec)}
            className={`px-4 py-2 font-semibold hover:text-[#FF6B00] transition ${
              displaySection === sec ? "underline text-[#FF6B00]" : "text-black"
            }`}
          >
            {sec}
          </button>
        ))}
      </nav>

      {/* ===== SECTIONS ===== */}
      <div className={`pt-24 px-8 space-y-16 transition-opacity duration-300 ${fade ? "opacity-100" : "opacity-0"}`}>
        {/* HOME */}
        {displaySection === "Home" && (
          <section className="text-center py-32">
            <h1 className="text-5xl font-bold text-[#FF6B00]">Welcome to [Brother’s Name] Art</h1>
            <p className="mt-4 text-gray-700 text-lg max-w-2xl mx-auto">
              Explore sculptures, paintings, icons, manuscripts, artworks, and exhibitions.
            </p>
          </section>
        )}

        {/* SCULPTURES */}
        {displaySection === "Sculptures" && (
          <section>
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-8 text-center">Sculptures</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {sculptures.map((item, i) => (
                <div key={i} className="relative bg-white rounded-2xl overflow-hidden shadow-lg group border border-gray-200">
                  <Image src={item.image} alt={item.title} width={400} height={300} className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-white/70 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-center p-4 transition duration-500">
                    <h3 className="text-2xl font-semibold text-[#FF6B00] mb-2">{item.title}</h3>
                    <p>Dimensions: {item.dimensions}</p>
                    <p>Status: <span className={item.status==="Sold"?"text-red-500":"text-green-600"}>{item.status}</span></p>
                    <p className="mt-2 text-lg">Price: {Object.entries(item.currencyPrices).map(([cur,val],idx)=><span key={cur}>{cur} {val.toLocaleString()}{idx < Object.keys(item.currencyPrices).length-1 ? " / " : ""}</span>)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY (PAINTINGS) */}
        {displaySection === "Gallery" && (
          <section>
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-8 text-center">Paintings</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {paintings.map((item, i) => (
                <div key={i} className="relative bg-white rounded-2xl overflow-hidden shadow-lg group border border-gray-200">
                  <Image src={item.image} alt={item.title} width={400} height={300} className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-white/70 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-center p-4 transition duration-500">
                    <h3 className="text-2xl font-semibold text-[#FF6B00] mb-2">{item.title}</h3>
                    <p>Dimensions: {item.dimensions}</p>
                    <p>Status: <span className={item.status==="Sold"?"text-red-500":"text-green-600"}>{item.status}</span></p>
                    <p className="mt-2 text-lg">Price: {Object.entries(item.currencyPrices).map(([cur,val],idx)=><span key={cur}>{cur} {val.toLocaleString()}{idx < Object.keys(item.currencyPrices).length-1 ? " / " : ""}</span>)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ICONS & MANUSCRIPTS */}
        {displaySection === "Icons & Manuscripts" && (
          <section>
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-8 text-center">Icons & Manuscripts</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {icons.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col items-center border border-gray-200">
                  <Image src={item.image} alt={item.title} width={400} height={300} className="object-cover w-full h-64" />
                  <div className="p-6 flex flex-col items-center">
                    <h3 className="text-2xl font-semibold text-[#FF6B00] mb-4">{item.title}</h3>
                    <a href="mailto:yourbrother@example.com" className="inline-block px-5 py-2 bg-[#FF6B00] text-white font-semibold rounded-lg hover:bg-[#FFD166] transition">Contact Us</a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ARTWORKS */}
        {displaySection === "Artworks" && (
          <section>
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-8 text-center">Artworks</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {artworks.map((item,i)=>(
                <div key={i} className="relative bg-white rounded-2xl overflow-hidden shadow-lg group border border-gray-200">
                  <Image src={item.image} alt={item.title} width={400} height={300} className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-white/70 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-center p-4 transition duration-500">
                    <h3 className="text-2xl font-semibold text-[#FF6B00] mb-2">{item.title}</h3>
                    <p>Dimensions: {item.dimensions}</p>
                    <p>Status: <span className={item.status==="Sold"?"text-red-500":"text-green-600"}>{item.status}</span></p>
                    <p className="mt-2 text-lg">Price: {Object.entries(item.currencyPrices).map(([cur,val],idx)=><span key={cur}>{cur} {val.toLocaleString()}{idx < Object.keys(item.currencyPrices).length-1 ? " / " : ""}</span>)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EXHIBITION */}
        {displaySection==="Exhibition" && (
          <section>
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-8 text-center">Exhibitions</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {exhibitions.map((item,i)=>(
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg p-6 text-center border border-gray-200">
                  <Image src={item.image} alt={item.title} width={400} height={300} className="object-cover w-full h-64 mb-4" />
                  <h3 className="text-2xl font-semibold text-[#FF6B00]">{item.title}</h3>
                  <p>{item.date}</p>
                  <p>{item.location}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABOUT US */}
        {displaySection==="About Us" && (
          <section className="text-center">
            <h2 className="text-3xl font-semibold text-[#FF6B00] mb-4">About the Artist</h2>
            <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
              [Insert your brother’s biography or artist statement here...]
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
