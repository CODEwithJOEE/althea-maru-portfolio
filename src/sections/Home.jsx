import MainLayout from '../layouts/MainLayout'

const Home = ({ onChangeSection }) => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Small greeting */}
        <p className="font-body text-sm md:text-base text-slate-300 mb-1">
          Hi, I&apos;m
        </p>

        {/* Title */}
        <h1 className="font-display text-6xl md:text-7xl font-bold leading-tight">
          Althea <br /> Maru.{` `}
          <span className="wave inline-block text-6xl align-middle">👋</span>
        </h1>

        {/* Badge */}
        <div className="flex items-center gap-2 w-fit px-5 py-2.5 rounded-full border border-slate-700 bg-slate-900/60">
          <span className="h-2.5 w-2.5 rounded-full bg-primary"></span>
          <span className="text-sm md:text-base text-slate-300">
            A first year Civil Engineering student
          </span>
        </div>

        {/* Paragraph */}
        <p className="max-w-lg font-body text-lg md:text-xl text-slate-300 leading-relaxed">
          I'm passionate about designing and building sustainable structures
          while learning the fundamentals of engineering and modern
          infrastructure.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 pt-2">
          <button
            onClick={() => onChangeSection('about')}
            className="px-8 py-3 rounded-full bg-primary text-white 
               text-base md:text-lg font-medium 
               shadow-xl shadow-primary/40 hover:opacity-90 
               transition"
          >
            About Me
          </button>

          <button
            onClick={() => onChangeSection('contact')}
            className="px-8 py-3 rounded-full border border-slate-600 
               text-slate-200 text-base md:text-lg font-medium 
               hover:bg-slate-800/60 hover:text-white transition"
          >
            Contact Me
          </button>
        </div>
      </div>
    </MainLayout>
  )
}

export default Home
