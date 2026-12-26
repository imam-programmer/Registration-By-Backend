import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import { LoaderCircle, LockKeyhole, LockKeyholeOpen, RefreshCw, ShieldCheck } from "lucide-react";

const css = `
@keyframes ev-rain { from { transform: translate3d(0, -100%, 0); } to { transform: translate3d(0, 110vh, 0); } }
@keyframes ev-scan { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(var(--h)); } }
@keyframes ev-spin { to { transform: rotate(360deg); } }
@keyframes ev-enter { from { opacity: 0; transform: translate3d(0, 40px, 0) scale(0.9); } }
@keyframes ev-drop { from { opacity: 0; transform: translate3d(0, -30px, 0) rotate(-12deg); } }
@keyframes ev-pop { 40% { transform: scale(1.18) translateY(-6px); } }
@keyframes ev-burst { from { transform: rotate(var(--a)) translateY(0); opacity: 1; } to { transform: rotate(var(--a)) translateY(-130px); opacity: 0; } }
@keyframes ev-shake { 20%, 60% { transform: translateX(-12px); } 40%, 80% { transform: translateX(12px); } }
.ev-enter { animation: ev-enter 0.8s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards; }
.ev-shake { animation: ev-shake 0.45s ease; }
@media (prefers-reduced-motion: reduce) {
    .ev-page * { animation: none !important; transition: none !important; }
}
`;

// Falling digital code. Created once, so typing never re-renders it.
const background = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 16 }, (_, i) => (
            <div
                key={i}
                className="absolute top-0 bg-gradient-to-b from-transparent via-emerald-400/40 to-cyan-200 bg-clip-text font-mono text-sm leading-5 text-transparent [writing-mode:vertical-rl]"
                style={{
                    left: `${i * 6.4}%`,
                    animation: `ev-rain ${6 + (i % 5) * 2}s linear ${-((i * 1.7) % 9)}s infinite`,
                }}
            >
                {"10110100101101001".slice(i % 7)}
            </div>
        ))}
        <div className="absolute left-1/2 top-1/2 h-[45rem] w-[45rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(3,4,15,0.9)_20%,rgba(16,185,129,0.12)_45%,transparent_70%)]" />
    </div>
);

const emptyOtp = () => ["", "", "", "", "", ""];

const EmailVerify = () => {
    const [otp, setOtp] = useState(emptyOtp);
    const [status, setStatus] = useState("idle"); // idle | loading | success
    const [cooldown, setCooldown] = useState(0);
    const inputRefs = useRef([]);
    const cardRef = useRef(null);
    const navigate = useNavigate();
    const { id } = useParams();

    const filled = otp.filter(Boolean).length;
    const success = status === "success";

    // Countdown for the resend button
    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const shake = () => {
        const el = cardRef.current;
        if (!el) return;
        el.classList.remove("ev-shake");
        void el.offsetWidth; // restarts the animation
        el.classList.add("ev-shake");
    };

    const handleChange = (value, index) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        const newOtp = [...otp];
        pasted.split("").forEach((digit, index) => {
            newOtp[index] = digit;
        });
        setOtp(newOtp);
        inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status !== "idle") return;

        if (filled !== 6) {
            shake();
            return toast.error("Please enter the complete OTP");
        }

        try {
            setStatus("loading");
            const response = await axios.post(`https://auth-backend-en87.vercel.app/verify-email/${id}`, {
                otp: otp.join(""),
            });
            setStatus("success");
            toast.success(response.data.message);
            setTimeout(() => navigate("/login"), 1800);
        } catch (error) {
            setStatus("idle");
            shake();
            toast.error(error.response?.data?.message || "Verification failed");
        }
    };

    const handleResend = async () => {
        try {
            const response = await axios.post("https://auth-backend-en87.vercel.app/resend-otp", { token: id });
            toast.success(response.data.message);
            setOtp(emptyOtp());
            setCooldown(30);
            inputRefs.current[0]?.focus();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to resend OTP");
        }
    };

    return (
        <div className="ev-page relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#03040f] px-3 py-6 sm:px-4 sm:py-12">
            <style>{css}</style>
            <Toaster position="top-center" />
            {background}

            <div className="ev-enter relative z-10 w-full max-w-md">
                <div
                    ref={cardRef}
                    className={`relative overflow-hidden rounded-3xl border bg-slate-950/90 px-4 py-8 text-center transition-all duration-700 sm:p-10 ${
                        success
                            ? "border-emerald-400 shadow-[0_0_90px_rgba(52,211,153,0.6)]"
                            : "border-cyan-400/30 shadow-[0_0_60px_rgba(34,211,238,0.25)]"
                    }`}
                >
                    {/* Scanner line */}
                    <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-full [animation:ev-scan_4s_ease-in-out_infinite]"
                        style={{ "--h": "calc(100% - 2px)" }}
                    >
                        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_20px_#34d399]" />
                    </div>

                    {/* Lock with progress ring: fills as you type */}
                    <div className="relative mx-auto mb-6 h-28 w-28">
                        <div className="absolute -inset-2 rounded-full border-2 border-dashed border-cyan-400/30 [animation:ev-spin_10s_linear_infinite]" />
                        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                            <circle cx="50" cy="50" r="45" fill="none" strokeWidth="5" className="stroke-slate-800" />
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                strokeWidth="5"
                                strokeLinecap="round"
                                pathLength="100"
                                strokeDasharray="100"
                                strokeDashoffset={100 - (filled / 6) * 100}
                                className="stroke-emerald-400 transition-all duration-500"
                            />
                        </svg>
                        <div className={`absolute inset-0 flex items-center justify-center ${success ? "text-emerald-300" : "text-cyan-300"}`}>
                            {success ? <LockKeyholeOpen className="ev-enter h-12 w-12" /> : <LockKeyhole className="h-11 w-11" />}
                        </div>

                        {success &&
                            Array.from({ length: 16 }, (_, i) => (
                                <span
                                    key={i}
                                    className="absolute left-[calc(50%-4px)] top-[calc(50%-4px)] h-2 w-2 rounded-full opacity-0"
                                    style={{
                                        "--a": `${i * 22.5}deg`,
                                        background: i % 2 ? "#22d3ee" : "#34d399",
                                        animation: "ev-burst 1s ease-out forwards",
                                    }}
                                />
                            ))}
                    </div>

                    <h1 className="whitespace-nowrap text-2xl font-black tracking-wider text-white sm:text-3xl">
                        {success ? "EMAIL " : "VERIFY "}
                        <span className={success ? "text-emerald-400" : "text-cyan-400"}>
                            {success ? "VERIFIED" : "EMAIL"}
                        </span>
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                        {success ? "Access granted. Taking you to login..." : "Enter the 6-digit code we sent to your email."}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                        <div className="flex justify-center gap-1.5 sm:gap-3">
                            {otp.map((digit, index) => (
                                <div
                                    key={index}
                                    className="min-w-0 max-w-12 flex-1 [animation:ev-drop_0.6s_backwards]"
                                    style={{ animationDelay: `${0.3 + index * 0.09}s` }}
                                >
                                    <input
                                        ref={(el) => {
                                            inputRefs.current[index] = el;
                                        }}
                                        type="text"
                                        inputMode="numeric"
                                        aria-label={`Digit ${index + 1}`}
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(e.target.value, index)}
                                        onKeyDown={(e) => handleKeyDown(e, index)}
                                        onFocus={(e) => e.target.select()}
                                        onPaste={handlePaste}
                                        className={`h-12 w-full rounded-xl border text-center text-xl font-bold outline-none transition-colors focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/40 sm:h-14 ${
                                            digit
                                                ? "[animation:ev-pop_0.35s_ease] border-emerald-400 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.45)]"
                                                : "border-cyan-500/30 bg-slate-950 text-cyan-300"
                                        }`}
                                    />
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={status !== "idle"}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3.5 font-black tracking-widest text-slate-950 shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-wait disabled:opacity-70"
                        >
                            {status === "loading" && <LoaderCircle className="h-5 w-5 animate-spin" />}
                            {status === "idle" && "VERIFY EMAIL"}
                            {status === "loading" && "VERIFYING..."}
                            {success && "VERIFIED ✓"}
                        </button>
                    </form>

                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={cooldown > 0 || success}
                        className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-400 transition hover:text-cyan-200 disabled:cursor-not-allowed disabled:text-slate-600"
                    >
                        <RefreshCw className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
                        {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend Verification Code"}
                    </button>

                    <p className="mt-6 flex items-center justify-center gap-2 border-t border-slate-700/60 pt-5 text-[10px] tracking-widest text-slate-500 sm:text-xs">
                        <ShieldCheck className="h-4 w-4 text-cyan-400" />
                        SECURE EMAIL VERIFICATION
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EmailVerify;