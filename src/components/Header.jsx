const Header = () => {
  return (
    <header className="w-full border-b border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-transparent sticky top-0 z-20 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
            <span className="text-mustard">Expense</span> Tracker
          </h1>
          <p className="text-xs md:text-sm text-zinc-400">
            Track your spending, visualize categories, stay in control.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Local &amp; real-time</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
