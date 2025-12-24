export default function Navbar() {
    return (
        <nav className="fixed top-6 inset-x-0 z-50 px-6">
            <div className="
        max-w-7xl mx-auto 
        flex items-center justify-between
        px-8 py-3
        rounded-2xl
        border border-white/10
        bg-white/5 backdrop-blur-md
      ">

                <div className="flex items-center gap-2 pl-30  ">
                    <img src="./logo.png" className="h-10 w-10" />
                </div>
                <div className="
  hidden md:flex 
  rounded-4xl
  border border-white/10
  bg-white/1
  px-9 py-3
">
                    <ul className="hidden  md:flex gap-10 text-[16px] font-normal tracking-wide text-gray-300">

                        {['Features', 'Developers', 'Company', 'Blog', 'Changelog'].map(link => (
                            <li
                                key={link}
                                className="relative cursor-pointer hover:text-white transition-colors
              after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 
              after:bg-purple-500 hover:after:w-full after:transition-all"
                            >
                                {link}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="pr-30">
                    <div className="
  hidden md:flex 
  rounded-xl
  border border-white/10
  bg-white/1
  px-3 py-2.5
">
            <button className="
                relative
                px-6 py-2
                text-[15px] font-semibold tracking-wide
                rounded-xl
                text-white
                bg-[#8C45FF66]
                cursor-pointer
                shadow-[0_0_0_1px_#8C45FF,0_8px_20px_rgba(0,0,0,0.6),0_0_30px_rgba(140,69,255,0.4),0_0_50px_rgba(140,69,255,0.2)]
                hover:shadow-[0_0_0_1px_#8C45FF,0_12px_28px_rgba(0,0,0,0.7),0_0_40px_rgba(140,69,255,0.6),0_0_70px_rgba(140,69,255,0.3)]
                transition-all duration-300 active:scale-95
                overflow-hidden
                before:absolute before:inset-0 before:rounded-xl
                before:bg-gradient-to-b before:from-white/20 before:to-transparent
                before:pointer-events-none
                ">
                            <span className="relative z-10">Join waitlist</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
