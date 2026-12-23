import { Code2 } from "lucide-react";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-[#11152B] flex items-center justify-center p-4 sm:p-8">
      <div className="grid w-full max-w-6xl min-h-[650px] overflow-hidden rounded-3xl border border-white/10 bg-[#070B19] shadow-2xl lg:grid-cols-2">
        {/* Left artwork panel */}
        <div
          className="auth-art-panel relative hidden overflow-hidden lg:block"
          style={{
            backgroundImage: "url('/src/assets/auth-neon-bg.png')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#080B20]/20 via-transparent to-[#080B20]/60" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10">
            <div className="flex items-center gap-3">
              <Code2 size={30} className="text-cyan-300" />
              <span className="text-2xl font-bold text-white">
                Dev<span className="text-fuchsia-400">Track</span>
              </span>
            </div>

            <div>
              <h1 className="max-w-md text-4xl font-bold leading-tight text-white">
                Build your skills.
                <br />
                Track your journey.
                <br />
                Own your progress.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                One workspace to manage your coding practice, projects and
                developer portfolio.
              </p>
            </div>

            <p className="text-xs tracking-wider text-slate-400">
              YOUR DEVELOPER JOURNEY STARTS HERE
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-md auth-form-enter">
            <div className="mb-9 lg:hidden">
              <div className="flex items-center gap-2">
                <Code2 size={28} className="text-cyan-400" />
                <span className="text-2xl font-bold text-white">
                  Dev<span className="text-fuchsia-400">Track</span>
                </span>
              </div>
            </div>

            <h2 className="text-3xl font-semibold text-white">{title}</h2>

            <p className="mt-2 text-sm text-slate-400">{subtitle}</p>

            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
