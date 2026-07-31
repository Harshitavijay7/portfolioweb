export function FloatingBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 -left-24 h-[26rem] w-[26rem] animate-blob rounded-full bg-indigo-400/25 blur-[90px]" />
      <div
        className="absolute top-10 right-[-8rem] h-[24rem] w-[24rem] animate-blob rounded-full bg-violet-400/25 blur-[90px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-10rem] left-1/3 h-[22rem] w-[22rem] animate-blob rounded-full bg-sky-400/20 blur-[100px]"
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}
