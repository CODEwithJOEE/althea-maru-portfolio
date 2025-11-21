import profile from '../assets/image/profile.png'

const ProfileCard = () => {
  return (
    <div className="relative flex flex-col items-center">
      {/* Highlight Ring */}
      <div
        className="
          absolute 
          h-[16rem] w-[16rem]         /* Mobile size */
          md:h-[28rem] md:w-[28rem]   /* Desktop size */
          rounded-full 
          border-[4px] md:border-[8px] border-primary
          shadow-[0_0_25px_6px_rgba(99,164,255,0.3)]
          md:shadow-[0_0_50px_12px_rgba(99,164,255,0.45)]
          -z-10
        "
      />

      {/* Profile Image */}
      <div
        className="
          h-[12rem] w-[12rem]         /* Mobile */
          md:h-[22rem] md:w-[22rem]   /* Desktop */
          rounded-full overflow-hidden bg-slate-900
          shadow-xl md:shadow-2xl shadow-black/50
          flex items-end justify-center
        "
      >
        <img
          src={profile}
          alt="profile"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Info Card */}
      <div
        className="
          relative 
          -mt-6 md:-mt-10            /* Overlap more on desktop */
          w-[15rem] md:w-[22rem]      /* Responsive width */
          rounded-2xl 
          bg-slate-900/90 px-6 py-4 
          text-center border border-slate-700/60 
          shadow-lg shadow-black/40 backdrop-blur-sm
        "
      >
        <p className="font-semibold text-sm md:text-lg">
          Civil Engineering Student
        </p>

        <p className="mt-1 text-[11px] md:text-sm text-slate-300 leading-snug">
          First year • Loves bridges, buildings & sustainable design.
        </p>
      </div>
    </div>
  )
}

export default ProfileCard
