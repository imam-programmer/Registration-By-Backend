import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

// Floating particles (fixed values, so they don't jump on re-render)
const particles = Array.from({ length: 40 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    size: 2 + (i % 4),
    duration: 8 + (i % 7) * 2,
    delay: -((i * 13) % 20),
    color: i % 3 === 0 ? "#c084fc" : "#22d3ee",
}));

const css = `
@keyframes aurora {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(18vw, 12vh) scale(1.3); }
    66% { transform: translate(-10vw, 18vh) scale(0.85); }
}
@keyframes grid-move { to { background-position: 0 48px; } }
@keyframes rise {
    0% { transform: translateY(0); opacity: 0; }
    15%, 80% { opacity: 1; }
    100% { transform: translateY(-110vh); opacity: 0; }
}
@keyframes spin-slow { to { transform: rotate(360deg); } }
@keyframes enter {
    from { opacity: 0; transform: translateY(60px) scale(0.85); filter: blur(12px); }
    to { opacity: 1; transform: none; filter: blur(0); }
}
@keyframes float { 50% { transform: translateY(-8px); } }
@keyframes shimmer { to { background-position: 200% center; } }
@keyframes sweep { 0% { left: -40%; } 60%, 100% { left: 140%; } }
@keyframes blink { 50% { opacity: 0; } }

.enter { animation: enter 0.9s cubic-bezier(0.2, 0.9, 0.3, 1.2) both; }
.shimmer {
    background: linear-gradient(90deg, #fff, #22d3ee, #c084fc, #f472b6, #fff);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 4s linear infinite;
}
.tilt {
    transform: perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    transition: transform 0.15s ease-out;
}
@media (prefers-reduced-motion: reduce) {
    .profile-page * { animation: none !important; transition: none !important; }
}
`;

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [typed, setTyped] = useState("");
    const [leaving, setLeaving] = useState(false);
    const cardRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        const controller = new AbortController();

        const fetchProfile = async () => {
            try {
                const { data } = await axios.get("https://auth-backend-en87.vercel.app/profile", {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                setUser(data.user);
            } catch (error) {
                if (axios.isCancel(error)) return;

                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/login", { replace: true });
                    return;
                }

                toast.error(error.response?.data?.message || "Could not load profile");
            }
            setLoading(false);
        };

        fetchProfile();

        return () => controller.abort();
    }, [navigate]);

    // Typing effect
    useEffect(() => {
        if (!user?.name) return;

        const text = `Welcome back, ${user.name} ✨`;
        let i = 0;
        const timer = setInterval(() => {
            i += 1;
            setTyped(text.slice(0, i));
            if (i >= text.length) clearInterval(timer);
        }, 60);

        return () => clearInterval(timer);
    }, [user]);

    // 3D tilt + spotlight that follows the mouse
    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;

        card.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
    };

    const handleMouseLeave = () => {
        cardRef.current.style.setProperty("--rx", "0deg");
        cardRef.current.style.setProperty("--ry", "0deg");
    };

    const isVerified = user?.verify === true || user?.verify === "verified";

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(user.email);
            toast.success("Email copied");
        } catch {
            toast.error("Could not copy");
        }
    };

    const handleLogout = () => {
        setLeaving(true);
        localStorage.removeItem("token");
        toast.success("Logged out successfully");
        setTimeout(() => {
            navigate("/login", { replace: true });
        }, 1000);
    };

    const details = [
        { label: "FULL NAME", value: user?.name, icon: "👤" },
        { label: "EMAIL ADDRESS", value: user?.email, icon: "✉️" },
    ];

    return (
        <div className="profile-page relative flex min-h-screen items-center justify-center overflow-hidden bg-[#03040f] px-4 py-12">
            <style>{css}</style>
            <Toaster position="top-center" reverseOrder={false} />

            {/* Aurora blobs */}
            <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-cyan-500/30 blur-[120px] [animation:aurora_14s_ease-in-out_infinite]" />
            <div className="absolute -bottom-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-purple-600/30 blur-[120px] [animation:aurora_18s_ease-in-out_infinite_reverse]" />
            <div className="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-pink-500/15 blur-[100px] [animation:aurora_12s_ease-in-out_infinite]" />

            {/* Moving grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:48px_48px] animate-[grid-move_3s_linear_infinite] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />

            {/* Particles */}
            {particles.map((p, i) => (
                <span
                    key={i}
                    className="pointer-events-none absolute -bottom-3 rounded-full"
                    style={{
                        left: p.left,
                        width: p.size,
                        height: p.size,
                        background: p.color,
                        boxShadow: `0 0 10px ${p.color}`,
                        animation: `rise ${p.duration}s linear ${p.delay}s infinite`,
                    }}
                />
            ))}

            {loading ? (
                <div className="relative z-10 flex flex-col items-center gap-5">
                    <div className="h-20 w-20 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.6)]" />
                    <p className="animate-pulse text-sm tracking-[0.4em] text-cyan-300">LOADING</p>
                </div>
            ) : (
                <div className="enter relative z-10 w-full max-w-md">
                    <div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="tilt relative overflow-hidden rounded-4xl p-0.5 shadow-[0_0_80px_rgba(139,92,246,0.35)]"
                    >
                        {/* Rotating neon border */}
                        <div className="absolute -inset-full bg-[conic-gradient(from_0deg,#22d3ee,transparent_25%,#a855f7_50%,transparent_75%,#22d3ee)] animate-[spin-slow_5s_linear_infinite]" />

                        <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-slate-950/90 p-7 backdrop-blur-2xl sm:p-10">
                            {/* Mouse spotlight */}
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,0%),rgba(34,211,238,0.18),transparent_70%)]" />

                            <div className="relative">
                                {/* Avatar with orbit rings */}
                                <div className="relative mx-auto mb-8 h-36 w-36 animate-[float_4s_ease-in-out_infinite]">
                                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/50 animate-[spin-slow_12s_linear_infinite]" />
                                    <div className="absolute inset-2 animate-[spin-slow_3s_linear_infinite]">
                                        <span className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_15px_#22d3ee]" />
                                        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-pink-400 shadow-[0_0_15px_#f472b6]" />
                                    </div>
                                    <div className="absolute inset-4 animate-ping rounded-full bg-cyan-400/20 [animation-duration:2.5s]" />
                                    <div className="absolute inset-4 flex items-center justify-center rounded-full bg-linear-to-br from-cyan-400 via-blue-500 to-purple-600 text-5xl font-black text-white shadow-[0_0_45px_rgba(34,211,238,0.7)]">
                                        {user?.name?.charAt(0).toUpperCase() || "?"}
                                    </div>
                                </div>

                                {/* Header */}
                                <div className="mb-8 text-center">
                                    <h1 className="shimmer text-4xl font-black tracking-widest">
                                        MY PROFILE
                                    </h1>
                                    <p className="mt-3 min-h-5 text-sm text-slate-300">
                                        {typed}
                                        <span className="text-cyan-400 [animation:blink_1s_step-end_infinite]">|</span>
                                    </p>

                                    {/* Verified / Not verified badge */}
                                    {user && (
                                        <div
                                            className={`mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-[0.2em] ${
                                                isVerified
                                                    ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
                                                    : "border-rose-400/50 bg-rose-400/10 text-rose-300 shadow-[0_0_20px_rgba(251,113,133,0.4)]"
                                            }`}
                                        >
                                            <span className="relative flex h-2 w-2">
                                                <span
                                                    className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
                                                        isVerified ? "bg-emerald-400" : "bg-rose-400"
                                                    }`}
                                                />
                                                <span
                                                    className={`relative inline-flex h-2 w-2 rounded-full ${
                                                        isVerified ? "bg-emerald-400" : "bg-rose-400"
                                                    }`}
                                                />
                                            </span>
                                            {isVerified ? "VERIFIED" : "NOT VERIFIED"}
                                        </div>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="space-y-4">
                                    {details.map(({ label, value, icon }, i) => (
                                        <div
                                            key={label}
                                            className="enter"
                                            style={{ animationDelay: `${0.35 + i * 0.2}s` }}
                                        >
                                            <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]">
                                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-xl transition duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
                                                    {icon}
                                                </span>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-[11px] font-bold tracking-[0.2em] text-cyan-300">
                                                        {label}
                                                    </p>
                                                    <p className="break-words font-medium text-white">
                                                        {value || "Not available"}
                                                    </p>
                                                </div>
                                                {label === "EMAIL ADDRESS" && value && (
                                                    <button
                                                        type="button"
                                                        onClick={handleCopy}
                                                        className="text-xs font-bold text-cyan-400 transition hover:scale-110 hover:text-white"
                                                    >
                                                        COPY
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}

                                    <div className="enter pt-2" style={{ animationDelay: "0.8s" }}>
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            disabled={leaving}
                                            className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 py-4 font-black tracking-[0.3em] text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(168,85,247,0.8)] active:scale-95 disabled:opacity-60"
                                        >
                                            <span className="absolute top-0 h-full w-1/3 -skew-x-12 bg-white/30 blur-md [animation:sweep_2.5s_ease-in-out_infinite]" />
                                            <span className="relative">
                                                {leaving ? "LOGGING OUT..." : "LOG OUT"}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;