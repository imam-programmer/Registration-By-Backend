import React, { useState } from "react";
import { Link } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { ArrowLeft, LoaderCircle, Mail, MailCheck, Send } from "lucide-react";

const css = `
@keyframes fp-star {
    0% { transform: rotate(35deg) translateX(0); opacity: 0; }
    10% { opacity: 1; }
    60%, 100% { transform: rotate(35deg) translateX(120vmax); opacity: 0; }
}
@keyframes fp-radar { from { transform: scale(0.3); opacity: 0.8; } to { transform: scale(1); opacity: 0; } }
@keyframes fp-orbit { to { transform: rotate(360deg); } }
@keyframes fp-hover { 50% { transform: translate3d(8px, -10px, 0) rotate(8deg); } }
@keyframes fp-fly {
    20% { transform: translate3d(-18px, 14px, 0) scale(0.9); }
    100% { transform: translate3d(60vw, -60vh, 0) scale(0.4); opacity: 0; }
}
@keyframes fp-flip { from { transform: perspective(900px) rotateY(-90deg); opacity: 0; } }
@keyframes fp-pop { from { transform: scale(0) rotate(-45deg); } }
@keyframes fp-beam { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
.fp-flip { animation: fp-flip 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards; }
@media (prefers-reduced-motion: reduce) {
    .fp-page * { animation: none !important; transition: none !important; }
}
`;

const background = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_65%)]" />

        {/* Radar waves */}
        {[0, 1, 2, 3].map((i) => (
            <div key={i} className="absolute inset-0 flex items-center justify-center">
                <div
                    className="h-[60rem] w-[60rem] shrink-0 rounded-full border border-cyan-400/30"
                    style={{ animation: `fp-radar 8s linear ${-i * 2}s infinite` }}
                />
            </div>
        ))}

        {/* Shooting stars */}
        {Array.from({ length: 10 }, (_, i) => (
            <span
                key={i}
                className="absolute h-px w-28 bg-gradient-to-r from-transparent to-cyan-200 opacity-0"
                style={{
                    top: `${(i * 29) % 80 - 20}%`,
                    left: `${(i * 41) % 90 - 15}%`,
                    animation: `fp-star ${5 + (i % 4)}s linear ${(i * 1.3) % 7}s infinite`,
                }}
            />
        ))}
    </div>
);

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [sentTo, setSentTo] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const res = await axios.post("https://auth-backend-en87.vercel.app/forgot-password", { email });
            toast.success(res.data.message);
            setSentTo(email);
            setEmail("");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fp-page relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#03040f] px-3 py-6 sm:px-4 sm:py-12">
            <style>{css}</style>
            <Toaster position="top-center" reverseOrder={false} />
            {background}

            {/* key makes the card flip again when the view changes */}
            <div
                key={sentTo ? "sent" : "form"}
                className="fp-flip relative z-10 w-full max-w-md rounded-3xl border border-cyan-400/20 bg-slate-950/90 px-5 py-8 text-center shadow-[0_0_60px_rgba(59,130,246,0.3)] sm:p-10"
            >
                {/* Light beam on the top edge */}
                <div className="absolute inset-x-6 top-0 h-px overflow-hidden">
                    <div className="h-full w-1/3 bg-linear-to-r from-transparent via-cyan-300 to-transparent [animation:fp-beam_2.5s_linear_infinite]" />
                </div>

                {/* Icon with orbiting dots */}
                <div className="relative mx-auto mb-6 h-28 w-28">
                    <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-[fp-orbit_4s_linear_infinite]">
                        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_15px_#22d3ee]" />
                    </div>
                    <div className="absolute inset-3 rounded-full border border-purple-400/30 animate-[fp-orbit_6s_linear_infinite_reverse]">
                        <span className="absolute -bottom-1 left-1/2 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_15px_#c084fc]" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center text-cyan-300">
                        {sentTo ? (
                            <MailCheck className="h-12 w-12 animate-[fp-pop_0.6s_0.4s_cubic-bezier(0.2,0.9,0.3,1.6)_backwards]" />
                        ) : (
                            <Send
                                className={`h-11 w-11 ${
                                    loading
                                        ? "animate-[fp-fly_1.2s_ease-in_infinite]"
                                        : "animate-[fp-hover_3s_ease-in-out_infinite]"
                                }`}
                            />
                        )}
                    </div>
                </div>

                {sentTo ? (
                    <>
                        <h1 className="text-2xl font-black tracking-wider text-white sm:text-3xl">
                            CHECK YOUR <span className="text-cyan-400">INBOX</span>
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-slate-400">
                            We sent a reset link to
                            <span className="block break-all font-semibold text-white">{sentTo}</span>
                        </p>
                        <button
                            type="button"
                            onClick={() => setSentTo("")}
                            className="mt-6 w-full rounded-xl border border-cyan-400/40 py-3.5 text-sm font-bold tracking-widest text-cyan-300 transition hover:bg-cyan-400/10"
                        >
                            SEND AGAIN
                        </button>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-black tracking-wider text-white sm:text-3xl">
                            FORGOT <span className="text-cyan-400">PASSWORD?</span>
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-slate-400">
                            Don't worry! It happens. Enter your email address and we'll send you a password reset link.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5 text-left">
                            <div>
                                <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-widest text-cyan-300">
                                    EMAIL ADDRESS
                                </label>
                                <div className="relative">
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        className="peer w-full rounded-xl border border-cyan-500/30 bg-slate-950/70 py-3.5 pl-12 pr-4 text-base text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                                        required
                                    />
                                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500 transition peer-focus:scale-110 peer-focus:text-cyan-300" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3.5 font-black tracking-widest text-white shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-wait disabled:opacity-70"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle className="h-5 w-5 animate-spin" />
                                        SENDING...
                                    </>
                                ) : (
                                    "SEND RESET LINK"
                                )}
                            </button>
                        </form>
                    </>
                )}

                <Link
                    to="/login"
                    className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-400 transition hover:text-cyan-200"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Sign In
                </Link>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;