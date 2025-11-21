// src/layouts/MainLayout.jsx
import ProfileCard from '../components/ProfileCard'

const MainLayout = ({ children }) => {
  return (
    <section className="hero-bg min-h-[calc(100vh-140px)] px-6 py-12 flex items-center">
      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 md:gap-10 overflow-hidden">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">{children}</div>

        {/* RIGHT PROFILE */}
        <div className="flex justify-center md:justify-end items-center">
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}

export default MainLayout
