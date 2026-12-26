import React, { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { Check, CircleCheckBig, Eye, EyeClosed, KeyRound, LoaderCircle } from "lucide-react";

const css = `
@keyframes np-bubble {
    0% { transform: translate3d(0, 0, 0) rotate(0); opacity: 0; }
    15%, 80% { opacity: 1; }
    100% { transform: translate3d(40px, -115vh, 0) rotate(360deg); opacity: 0; }
}
@keyframes np-wave { to { transform: rotate(360deg); } }
@keyframes np-enter { from { opacity: 0; transform: translate3d(0, -60px, 0) rotate(-6deg) scale(0.85); } }
@keyframes np-slide { from { opacity: 0; transform: translateX(-30px); } }
@keyframes np-key { 0%, 100% { transform: rotate(-20deg); } 50% { transform: rotate(20deg); } }
@keyframes np-pop { from { transform: scale(0); } 70% { transform: scale(1.25); } }
@keyframes np-shake { 20%, 60% { transform: translateX(-12px); } 40%, 80% { transform: translateX(12px); } }
.np-enter { animation: np-enter 0.8s cubic-bezier(0.2, 0.9, 0.3, 1.3) backwards; }
.np-slide { animation: np-slide 0.6s ease-out backwards; }
.np-pop { animation: np-pop 0.5s ease-out backwards; }
.np-shake { animation: np-shake 0.45s ease; }
@media (prefers-reduced-motion: reduce) {
    .np-page * { animation: none !important; transition: none !important; }
}
`;

// Liquid waves and floating shapes, created once
const background = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-[115vmax] left-1/2 -ml-[70vmax] h-[140vmax] w-[140vmax]">
            <div className="h-full w-full rounded-[43%] bg-fuchsia-600/15 [animation:np-wave_14s_linear_infinite]" />
            <div className="absolute inset-0 rounded-[41%] bg-violet-600/20 [animation:np-wave_19s_linear_infinite]" />
            <div className="absolute inset-0 rounded-[45%] bg-cyan-500/10 [animation:np-wave_11s_linear_infinite_reverse]" />
        </div>
        {Array.from({ length: 16 }, (_, i) => (
            <span
                key={i}
                className={`absolute -bottom-10 border border-fuchsia-300/40 ${i % 2 ? "rounded-full" : "rounded-md"}`}
                style={{
                    left: `${(i * 43) % 100}%`,
                    width: 8 + (i % 4) * 8,
                    height: 8 + (i % 4) * 8,
                    animation: `np-bubble ${10 + (i % 5) * 2}s linear ${-((i * 11) % 17)}s infinite`,
                }}
            />
        ))}
    </div>
);

const strengthLevels = [
    { label: "Too weak", color: "bg-slate-700", text: "text-slate-500" },
    { label: "Weak", color: "bg-red-500", text: "text-red-400" },
    { label: "Fair", color: "bg-amber-400", text: "text-amber-300" },
    { label: "Good", color: "bg-cyan-400", text: "text-cyan-300" },
    { label: "Strong", color: "bg-emerald-400", text: "text-emerald-300" },
];

const fields = [
    { name: "password", label: "NEW PASSWORD", placeholder: "Enter new password" },
    { name: "confirmPassword", label: "CONFIRM PASSWORD", placeholder: "Confirm new password" },
];

const NewPasswordPage = () => {
    const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
    const [visible, setVisible] = useState({ password: false, confirmPassword: false });
    const [status, setStatus] = useState("idle"); // idle | loading | success
    const shakeRef = useRef(null);
    const navigate = useNavigate();
    const { id: token } = useParams();

    const { password, confirmPassword } = formData;
    const rules = [
        { text: "8+ characters", ok: password.length >= 8 },
        { text: "Capital letter", ok: /[A-Z]/.test(password) },
        { text: "Number", ok: /\d/.test(password) },
        { text: "Symbol", ok: /[^A-Za-z0-9]/.test(password) },
    ];
    const score = rules.filter((rule) => rule.ok).length;
    const level = strengthLevels[score];
    const matches = confirmPassword.length > 0 && password === confirmPassword;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const fail = (message) => {
        const el = shakeRef.current;
        if (el) {
            el.classList.remove("np-shake");
            void el.offsetWidth; // restarts the animation
            el.classList.add("np-shake");
        }
        toast.error(message);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status !== "idle") return;
        if (password !== confirmPassword) return fail("Passwords do not match!");
        if (password.length < 8) return fail("Password must be at least 8 characters!");

        try {
            setStatus("loading");
            const res = await axios.post(`https://auth-backend-en87.vercel.app/forgot-password/${token}`, formData);
            setStatus("success");
            toast.success(res.data.message);
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            setStatus("idle");
            fail(error.response?.data?.message || "Something went wrong!");
        }
    };

    return (
        <div className="np-page relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#0a0418] px-3 py-6 sm:px-4 sm:py-12">
            <style>{css}</style>
            <Toaster position="top-center" reverseOrder={false} />
            {background}

            <div className="np-enter relative z-10 w-full max-w-md">
                <div
                    ref={shakeRef}
                    className="rounded-3xl border border-fuchsia-400/30 bg-slate-950/90 px-5 py-8 shadow-[0_0_70px_rgba(192,38,211,0.35)] sm:p-10"
                >
                    {status === "success" ? (
                        <div className="py-6 text-center">
                            <CircleCheckBig className="np-pop mx-auto h-24 w-24 text-emerald-400" />
                            <h1 className="np-slide mt-6 text-2xl font-black tracking-wider text-white">
                                PASSWORD <span className="text-emerald-400">UPDATED</span>
                            </h1>
                            <p className="mt-3 text-sm text-slate-400">Taking you to login...</p>
                        </div>
                    ) : (
                        <>
                            <div className="mb-7 text-center">
                                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-[0_0_40px_rgba(217,70,239,0.7)]">
                                    <KeyRound className="h-10 w-10 [animation:np-key_2.5s_ease-in-out_infinite]" />
                                </div>
                                <h1 className="whitespace-nowrap text-2xl font-black tracking-wider text-white sm:text-3xl">
                                    NEW <span className="text-fuchsia-400">PASSWORD</span>
                                </h1>
                                <p className="mt-2 text-sm text-slate-400">Create a strong new password.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {fields.map(({ name, label, placeholder }, i) => (
                                    <div key={name} className="np-slide" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
                                        <label htmlFor={name} className="mb-2 block text-xs font-semibold tracking-widest text-fuchsia-300">
                                            {label}
                                        </label>
                                        <div className="relative">
                                            <input
                                                id={name}
                                                name={name}
                                                type={visible[name] ? "text" : "password"}
                                                autoComplete="new-password"
                                                value={formData[name]}
                                                onChange={handleChange}
                                                placeholder={placeholder}
                                                minLength={8}
                                                required
                                                className={`w-full rounded-xl border bg-slate-950 py-3.5 pl-4 pr-20 text-base text-white placeholder-slate-500 outline-none transition focus:ring-2 focus:ring-fuchsia-400/30 ${
                                                    name === "confirmPassword" && matches
                                                        ? "border-emerald-400"
                                                        : "border-fuchsia-500/30 focus:border-fuchsia-400"
                                                }`}
                                            />
                                            {name === "confirmPassword" && matches && (
                                                <Check className="np-pop absolute right-12 top-1/2 -mt-2.5 h-5 w-5 text-emerald-400" />
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => setVisible((v) => ({ ...v, [name]: !v[name] }))}
                                                aria-label={visible[name] ? "Hide password" : "Show password"}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-fuchsia-400 transition hover:scale-110 hover:text-white"
                                            >
                                                {visible[name] ? <EyeClosed className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {/* Live strength meter */}
                                <div>
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4].map((step) => (
                                            <div key={step} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                                                <div
                                                    className={`h-full origin-left transition-transform duration-500 ${level.color} ${
                                                        score >= step ? "scale-x-100" : "scale-x-0"
                                                    }`}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <p className={`mt-2 text-right text-xs font-bold ${level.text}`}>{level.label}</p>
                                    <ul className="grid grid-cols-2 gap-2 text-xs">
                                        {rules.map(({ text, ok }) => (
                                            <li key={text} className={`flex items-center gap-2 transition-colors ${ok ? "text-emerald-300" : "text-slate-500"}`}>
                                                <Check className={`h-4 w-4 transition-transform duration-300 ${ok ? "scale-125" : "scale-75 opacity-40"}`} />
                                                {text}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status !== "idle"}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 py-3.5 font-black tracking-widest text-white shadow-[0_0_30px_rgba(192,38,211,0.5)] transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-wait disabled:opacity-70"
                                >
                                    {status === "loading" && <LoaderCircle className="h-5 w-5 animate-spin" />}
                                    {status === "loading" ? "UPDATING..." : "UPDATE PASSWORD"}
                                </button>
                            </form>

                            <p className="mt-6 text-center text-sm text-slate-400">
                                Remember your password?{" "}
                                <Link to="/login" className="font-bold text-fuchsia-400 hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewPasswordPage;