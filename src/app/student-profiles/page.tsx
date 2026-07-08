// ponytail: Simple under construction page for Student Profiles
export default function StudentProfilesPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70dvh] pt-28 text-center px-6 selection:bg-[#1C1C1C] selection:text-[#F9F8F6] font-sans">
      <div className="max-w-md w-full bg-white/40 backdrop-blur-md rounded-[2rem] border border-gray-300/50 p-12 shadow-sm">
        <h1 className="text-3xl sm:text-4xl font-serif tracking-tight mb-4 text-[#1C1C1C]">Page is under construction</h1>
        <p className="text-[#1C1C1C] opacity-60 font-light text-base leading-relaxed">
          The Student Profiles section is currently undergoing development. Please check back later.
        </p>
      </div>
    </div>
  );
}
