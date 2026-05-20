export default function App() {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a0e27 0%, #12082e 50%, #0a1628 100%)",
      }}
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -bottom-40 -left-40 w-150 h-150 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-0 left-1/3 w-125 h-100 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-137.5 h-137.5 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.35) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-1/4 -right-20 w-87.5 h-87.5 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(20,184,166,0.25) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-white font-bold text-2xl tracking-widest mb-2">
            2026
          </p>
          <p
            className="text-white font-black leading-tight flex items-center justify-center gap-3"
            style={{ fontSize: "4.5rem" }}
          >
            <span>Digi</span>
            <span
              className="inline-flex items-center px-3 py-1 rounded-xl font-black"
              style={{
                background:
                  "linear-gradient(135deg, #6366f1, #06b6d4, #10b981)",
                color: "#ffffff",
                fontSize: "inherit",
              }}
            >
              Dh
            </span>
            <span>ay campe schedule</span>
          </p>
        </div>

        {/* Schedule grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {/* ── Day 1 ── */}
          <div className="bg-white rounded-2xl p-6 order-1 lg:order-1 shadow-2xl flex flex-col gap-5">
            <div>
              <p
                className="font-bold text-lg mb-0.5"
                style={{ color: "#22d3ee" }}
              >
                Day 1
              </p>
              <p className="font-black text-gray-900 text-xl">Monday, May 18</p>
              <div
                className="mt-3 h-0.5 w-full rounded-full"
                style={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">Morning circle</p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">9:30 AM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  How to make friends at camp: LinkedIn edition with Jenny and
                  Kaelynn
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Afternoon adventure keynote
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">12:00 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  AI and multi-cultural considerations with the DEI Collab
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Campfire connections
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">3:30 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  WTF are pixels?! with Baileigh
                </p>
              </div>
            </div>
          </div>

          {/* ── Day 2 ── */}
          <div className="bg-white rounded-2xl mb-12.5 lg:mb-0 hide-me order-3 lg:order-2 p-6 shadow-2xl flex flex-col gap-5">
            <div>
              <p
                className="font-bold text-lg mb-0.5"
                style={{ color: "#22d3ee" }}
              >
                Day 2
              </p>
              <p className="font-black text-gray-900 text-xl">
                Tuesday, May 19
              </p>
              <div
                className="mt-3 h-0.5 w-full rounded-full"
                style={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">Morning circle</p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">10AM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Creative asset trafficking with Katie, Jared & Dean
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Afternoon adventure keynote
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">1:00 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Influencers: A trail guide for trusted voices with Baileigh
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Campfire connections
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">3:30 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Build-your-own-bot with Kaelynn
                </p>
              </div>
            </div>
          </div>

          {/* ── Day 3 ── */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl order-2 lg:order-3 flex flex-col gap-5">
            <div>
              <p
                className="font-bold text-lg mb-0.5"
                style={{ color: "#22d3ee" }}
              >
                Day 3
              </p>
              <p className="font-black text-gray-900 text-xl">
                Wednesday, May 20
              </p>
              <div
                className="mt-3 h-0.5 w-full rounded-full"
                style={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">Afternoon circle</p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">9:30 AM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Research and field notes findings with Jenny and Mallory
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Afternoon adventure keynote
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">1:00 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Staff meeting keynote
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Campfire connections
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">3:30 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Email campaigns with Baileigh
                </p>
              </div>
            </div>
          </div>

          {/* ── Day 4 ── */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl flex order-4 lg:order-4 flex-col gap-5">
            <div>
              <p
                className="font-bold text-lg mb-0.5"
                style={{ color: "#22d3ee" }}
              >
                Day 4
              </p>
              <p className="font-black text-gray-900 text-xl">
                Thursday, May 21
              </p>
              <div
                className="mt-3 h-0.5 w-full rounded-full"
                style={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">Morning circle</p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">9:30 AM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Social media content: What's working with Jenny
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Afternoon adventure keynote
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">1:00 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Catching bugs with Alex C.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-black text-sm font-medium">
                Campfire connections
              </p>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: "#8b5cf6" }}
              >
                <p className="font-bold text-sm text-white">3:30 PM</p>
                <p
                  className="text-sm mt-0.5 leading-snug"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  AI after hours: weird shit we've done with AI feat. Matt C.
                  and Kaelynn
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
