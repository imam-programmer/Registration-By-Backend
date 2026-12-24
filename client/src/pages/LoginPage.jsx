
// import axios from "axios";
// import React, { useState } from "react";
// import toast, { Toaster } from 'react-hot-toast';
// import { Link, useNavigate } from "react-router";
// import { Eye,EyeClosed } from 'lucide-react';


// const LoginPage = () => {
//     const [showPassword, setShowPassword] = useState(false);
//     const navigate=useNavigate()

//     const [formData, setFormData] = useState({
//         email: "",
//         password: "",

//     });

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//    const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//         const res = await axios.post("http://localhost:5000/login", formData);
//         localStorage.setItem("token", res.data.data); // token
//         toast.success(res.data.message);
//         setFormData({ email: "", password: "" });
//         setTimeout(() => {
//             navigate("/profile");
//         }, 1000);
//     } catch (error) {
//         console.log(error);
//         toast.error(error.response?.data?.message || "Something went wrong");
//     }
// };

//     const inputStyle =
//         "w-full rounded-xl border border-cyan-500/30 bg-slate-950/70 px-4 py-4 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20";

//     return (
//         <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-12">
//             <Toaster
//                 position="top-center"
//                 reverseOrder={false}
//             />
          
//             {/* Background Effects */}
//             <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

//             <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

//             <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />

//             {/* Login Card */}
//             <div className="relative z-10 w-full max-w-md rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-7 shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-xl sm:p-10">

//                 {/* Logo */}
//                 <div className="mb-8 text-center">

//                     <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.25)]">

//                         <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             strokeWidth="1.5"
//                             stroke="currentColor"
//                             className="h-9 w-9 text-cyan-300"
//                         >
//                             <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75a17.9 17.9 0 0 1-7.5-1.65Z"
//                             />
//                         </svg>

//                     </div>

//                     <h1 className="text-3xl font-extrabold tracking-wider text-white">
//                         WELCOME <span className="text-cyan-400">BACK</span>
//                     </h1>

//                     <p className="mt-2 text-sm text-slate-400">
//                         Login to continue your journey.
//                     </p>

//                 </div>

//                 {/* Login Form */}
//                 <form onSubmit={handleSubmit} className="space-y-6">

//                     {/* Email */}
//                     <div>

//                         <label className="mb-2 block text-sm font-semibold tracking-wide text-cyan-300">
//                             EMAIL ADDRESS
//                         </label>

//                         <div className="relative">
//                             <input
//                                 type="email"
//                                 name="email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 placeholder="you@example.com"
//                                 className={`${inputStyle} pl-6`}
//                                 required
//                             />
//                         </div>

//                     </div>

//                     {/* Password */}
//                     <div>

//                         <label className="mb-2 block text-sm font-semibold tracking-wide text-cyan-300">
//                             PASSWORD
//                         </label>

//                         <div className="relative">
//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 name="password"
//                                 value={formData.password}
//                                 onChange={handleChange}
//                                 placeholder="Enter your password"
//                                 className={`${inputStyle} pl-6 pr-20`}
//                                 required
//                             />

//                             <button
//                                 type="button"
//                                 onClick={() => setShowPassword(!showPassword)}
//                                 className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-cyan-400 transition hover:text-white"
//                             >
//                                 {showPassword ? <EyeClosed /> : <Eye />}
//                             </button>

//                         </div>

//                     </div>

//                     {/* Remember & Forgot Password */}
//                     <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

//                         <label className="flex cursor-pointer items-center gap-2 text-slate-400">
//                             <input
//                                 type="checkbox"

//                                 className="h-4 w-4 accent-cyan-400"
//                             />
//                             Remember me
//                         </label>

//                         <Link
//                             to="/forgot-password"
//                             className="font-semibold text-cyan-400 transition hover:text-cyan-200 hover:underline"
//                         >
//                             Forgot Password?
//                         </Link>

//                     </div>

//                     {/* Login Button */}
//                     <button
//                         type="submit"
//                         className="group relative w-full overflow-hidden rounded-xl bg-cyan-500 py-4 font-bold tracking-widest text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] active:scale-[0.98]"
//                     >
//                         SIGN IN
//                         <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
//                             →
//                         </span>
//                     </button>

//                 </form>

//                 {/* Register Link */}
//                 <div className="mt-8 text-center">

//                     <p className="text-sm text-slate-400">
//                         Don't have an account?{" "}
//                         <Link
//                             to="/"
//                             className="font-bold text-cyan-400 transition hover:text-cyan-200 hover:underline"
//                         >
//                             Create Account
//                         </Link>
//                     </p>

//                 </div>

//                 {/* Footer */}
//                 <div className="mt-8 border-t border-slate-700/60 pt-5 text-center">

//                     <p className="text-xs tracking-widest text-slate-600">
//                         SECURE LOGIN • NEON EXPERIENCE
//                     </p>

//                 </div>

//             </div>
//         </div>
//     );
// };

// export default LoginPage;


import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { ArrowRight, Check, Eye, EyeClosed, LoaderCircle, Lock, Mail, ShieldCheck } from "lucide-react";

// Speed: only transform and opacity are animated, and there are no blur filters.
const css = `
@keyframes lg-drift { 50% { transform: translate3d(12vw, 10vh, 0) scale(1.2); } }
@keyframes lg-grid { to { transform: translate3d(0, 48px, 0); } }
@keyframes lg-rise {
    0% { transform: translate3d(0, 0, 0); opacity: 0; }
    15%, 80% { opacity: 1; }
    100% { transform: translate3d(0, -110vh, 0); opacity: 0; }
}
@keyframes lg-spin { to { transform: rotate(360deg); } }
@keyframes lg-enter { from { opacity: 0; transform: translate3d(0, 28px, 0) scale(0.96); } }
@keyframes lg-float { 50% { transform: translate3d(0, -7px, 0); } }
@keyframes lg-ring { from { transform: scale(1); opacity: 0.8; } to { transform: scale(1.7); opacity: 0; } }
@keyframes lg-sweep { 0% { transform: translateX(-150%) skewX(-12deg); } 60%, 100% { transform: translateX(450%) skewX(-12deg); } }
@keyframes lg-shake {
    20%, 60% { transform: translateX(-10px); }
    40%, 80% { transform: translateX(10px); }
}
.lg-enter { animation: lg-enter 0.7s cubic-bezier(0.2, 0.9, 0.25, 1.15) backwards; }
.lg-shake { animation: lg-shake 0.45s ease; }
.lg-tilt {
    transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    transition: transform 0.2s ease-out;
}
@media (prefers-reduced-motion: reduce) {
    .lg-page * { animation: none !important; transition: none !important; }
}
`;

// Created once, so typing in the form never re-renders the background
const background = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-60 -top-60 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.3),transparent_65%)] [animation:lg-drift_16s_ease-in-out_infinite]" />
        <div className="absolute -bottom-60 -right-60 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.35),transparent_65%)] [animation:lg-drift_20s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-x-0 -top-12 bottom-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [animation:lg-grid_3s_linear_infinite]" />
        {Array.from({ length: 18 }, (_, i) => (
            <span
                key={i}
                className="absolute -bottom-2 h-1 w-1 rounded-full bg-cyan-300"
                style={{
                    left: `${(i * 37) % 100}%`,
                    animation: `lg-rise ${9 + (i % 6) * 2}s linear ${-((i * 7) % 18)}s infinite`,
                }}
            />
        ))}
    </div>
);

const inputStyle =
    "peer w-full rounded-xl border border-cyan-500/30 bg-slate-950/70 py-3.5 pl-12 text-base text-white placeholder-slate-500 outline-none transition-colors duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 sm:py-4";

const iconStyle =
    "pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 transition duration-300 peer-focus:scale-110 peer-focus:text-cyan-300";

const delay = (seconds) => ({ animationDelay: `${seconds}s` });

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [status, setStatus] = useState("idle"); // idle | loading | success
    const [formData, setFormData] = useState({ email: "", password: "" });
    const shakeRef = useRef(null);
    const frame = useRef(0);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const shake = () => {
        const el = shakeRef.current;
        if (!el) return;
        el.classList.remove("lg-shake");
        void el.offsetWidth; // restarts the animation
        el.classList.add("lg-shake");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status !== "idle") return;
        setStatus("loading");

        try {
            const res = await axios.post("http://localhost:5000/login", formData);
            localStorage.setItem("token", res.data.data);
            setStatus("success");
            toast.success(res.data.message);
            setTimeout(() => navigate("/profile"), 1000);
        } catch (error) {
            setStatus("idle");
            shake();
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    // 3D tilt without any React re-render (mouse only)
    const handlePointerMove = (e) => {
        if (e.pointerType !== "mouse") return;
        const card = e.currentTarget;
        const { clientX, clientY } = e;

        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
            const box = card.getBoundingClientRect();
            const x = (clientX - box.left) / box.width - 0.5;
            const y = (clientY - box.top) / box.height - 0.5;
            card.style.setProperty("--rx", `${-y * 7}deg`);
            card.style.setProperty("--ry", `${x * 7}deg`);
        });
    };

    const handlePointerLeave = (e) => {
        cancelAnimationFrame(frame.current);
        e.currentTarget.style.setProperty("--rx", "0deg");
        e.currentTarget.style.setProperty("--ry", "0deg");
    };

    return (
        <div className="lg-page relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#03040f] px-3 py-6 sm:px-4 sm:py-12">
            <style>{css}</style>
            <Toaster position="top-center" reverseOrder={false} />
            {background}

            <div className="lg-enter relative z-10 w-full max-w-md">
                <div ref={shakeRef}>
                    <div
                        onPointerMove={handlePointerMove}
                        onPointerLeave={handlePointerLeave}
                        className="lg-tilt relative overflow-hidden rounded-3xl p-[2px] shadow-[0_0_60px_rgba(34,211,238,0.25)]"
                    >
                        {/* Rotating neon border */}
                        <div className="absolute -inset-[100%] bg-[conic-gradient(#22d3ee,transparent_25%,#a855f7_50%,transparent_75%,#22d3ee)] [animation:lg-spin_6s_linear_infinite]" />

                        <div className="relative rounded-[calc(1.5rem-2px)] bg-slate-950/95 px-5 py-7 sm:p-10">
                            {/* Header */}
                            <div className="mb-6 text-center sm:mb-8">
                                <div className="relative mx-auto mb-5 h-16 w-16 [animation:lg-float_4s_ease-in-out_infinite]">
                                    <div className="absolute inset-0 rounded-2xl border border-cyan-400 [animation:lg-ring_2s_ease-out_infinite]" />
                                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-white shadow-[0_0_35px_rgba(34,211,238,0.6)]">
                                        <ShieldCheck className="h-9 w-9" />
                                    </div>
                                </div>

                                <h1 className="lg-enter whitespace-nowrap text-2xl font-black tracking-wider text-white sm:text-3xl" style={delay(0.1)}>
                                    WELCOME{" "}
                                    <span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                                        BACK
                                    </span>
                                </h1>
                                <p className="lg-enter mt-2 text-sm text-slate-400" style={delay(0.18)}>
                                    Login to continue your journey.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="lg-enter" style={delay(0.26)}>
                                    <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-widest text-cyan-300">
                                        EMAIL ADDRESS
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className={`${inputStyle} pr-4`}
                                            required
                                        />
                                        <Mail className={iconStyle} />
                                    </div>
                                </div>

                                <div className="lg-enter" style={delay(0.34)}>
                                    <label htmlFor="password" className="mb-2 block text-xs font-semibold tracking-widest text-cyan-300">
                                        PASSWORD
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            autoComplete="current-password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            className={`${inputStyle} pr-14`}
                                            required
                                        />
                                        <Lock className={iconStyle} />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 transition hover:scale-110 hover:text-white"
                                        >
                                            {showPassword ? <EyeClosed className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="lg-enter flex flex-wrap items-center justify-between gap-3 text-sm" style={delay(0.42)}>
                                    <label className="flex cursor-pointer items-center gap-2 text-slate-400">
                                        <input type="checkbox" className="h-4 w-4 accent-cyan-400" />
                                        Remember me
                                    </label>
                                    <Link to="/forgot-password" className="font-semibold text-cyan-400 transition hover:text-cyan-200 hover:underline">
                                        Forgot Password?
                                    </Link>
                                </div>

                                <div className="lg-enter" style={delay(0.5)}>
                                    <button
                                        type="submit"
                                        disabled={status !== "idle"}
                                        className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 py-3.5 font-black tracking-widest text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 disabled:cursor-wait sm:py-4"
                                    >
                                        <span className="absolute inset-y-0 left-0 w-1/4 bg-white/25 [animation:lg-sweep_2.8s_ease-in-out_infinite]" />
                                        <span className="relative flex items-center justify-center gap-2">
                                            {status === "idle" && (
                                                <>
                                                    SIGN IN
                                                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                                </>
                                            )}
                                            {status === "loading" && (
                                                <>
                                                    <LoaderCircle className="h-5 w-5 animate-spin" />
                                                    SIGNING IN...
                                                </>
                                            )}
                                            {status === "success" && (
                                                <>
                                                    <Check className="lg-enter h-5 w-5" />
                                                    SUCCESS
                                                </>
                                            )}
                                        </span>
                                    </button>
                                </div>
                            </form>

                            <p className="lg-enter mt-7 text-center text-sm text-slate-400" style={delay(0.58)}>
                                Don't have an account?{" "}
                                <Link to="/" className="font-bold text-cyan-400 transition hover:text-cyan-200 hover:underline">
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;