import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const emptyForm = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
};

const css = `
@keyframes aurora { 50% { transform: translate(14vw, 10vh) scale(1.3); } }
@keyframes spin-slow { to { transform: rotate(360deg); } }
@keyframes enter { from { opacity: 0; transform: translateY(40px) scale(0.92); filter: blur(10px); } }
@keyframes shimmer { to { background-position: 200% center; } }
.enter { animation: enter 0.8s ease-out both; }
.shimmer {
    background: linear-gradient(90deg, #fff, #22d3ee, #c084fc, #f472b6, #fff);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 4s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
    .register-page * { animation: none !important; transition: none !important; }
}
`;

const inputStyle =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(34,211,238,0.25)]";

const strengthLevels = [
    { text: "Very weak", bar: "bg-rose-500" },
    { text: "Weak", bar: "bg-orange-400" },
    { text: "Good", bar: "bg-yellow-300" },
    { text: "Strong", bar: "bg-emerald-400" },
];

const getStrength = (password) =>
    [
        password.length >= 8,
        /[a-z]/.test(password) && /[A-Z]/.test(password),
        /\d/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ].filter(Boolean).length;

const RegistrationPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const strength = getStrength(formData.password);
    const level = strengthLevels[Math.max(strength - 1, 0)];
    const matched = formData.password === formData.confirmPassword;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!matched) return toast.error("Passwords do not match");

        setSubmitting(true);
        try {
            const { data } = await axios.post("https://auth-backend-en87.vercel.app/registration", formData);
            toast.success(data.message);
            setFormData(emptyForm);
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
            setSubmitting(false);
        }
    };

    const fields = [
        { name: "name", label: "Full name", type: "text", placeholder: "Enter your full name", autoComplete: "name" },
        { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email" },
        { name: "password", label: "Password", type: showPassword ? "text" : "password", placeholder: "At least 8 characters", autoComplete: "new-password", minLength: 8 },
        { name: "confirmPassword", label: "Confirm password", type: showPassword ? "text" : "password", placeholder: "Type the password again", autoComplete: "new-password" },
    ];

    return (
        <div className="register-page relative flex min-h-screen items-center justify-center overflow-hidden bg-[#03040f] px-4 py-12">
            <style>{css}</style>
            <Toaster position="top-center" reverseOrder={false} />

            <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-cyan-500/30 blur-[120px] [animation:aurora_14s_ease-in-out_infinite]" />
            <div className="absolute -bottom-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-purple-600/30 blur-[120px] [animation:aurora_18s_ease-in-out_infinite_reverse]" />

            <div className="enter relative z-10 w-full max-w-md overflow-hidden rounded-3xl p-0.5 shadow-[0_0_80px_rgba(139,92,246,0.35)]">
                <div className="absolute -inset-full bg-[conic-gradient(from_0deg,#22d3ee,transparent_25%,#a855f7_50%,transparent_75%,#22d3ee)] animate-[spin-slow_6s_linear_infinite]" />

                <div className="relative rounded-[calc(1.5rem-2px)] bg-slate-950/95 p-6 sm:p-9">
                    <div className="mb-8 text-center">
                        <h1 className="shimmer text-3xl font-black tracking-wider">CREATE ACCOUNT</h1>
                        <p className="mt-2 text-sm text-slate-400">Join us and start your journey today.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {fields.map(({ label, ...field }) => (
                            <div key={field.name}>
                                <div className="mb-2 flex justify-between text-sm font-semibold text-cyan-300">
                                    <label htmlFor={field.name}>{label}</label>
                                    {field.name === "password" && (
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-xs text-cyan-400 hover:text-white">
                                            {showPassword ? "Hide" : "Show"}
                                        </button>
                                    )}
                                </div>

                                <input {...field} id={field.name} value={formData[field.name]} onChange={handleChange} className={inputStyle} required />

                                {field.name === "password" && formData.password && (
                                    <div className="mt-2">
                                        <div className="flex gap-1.5">
                                            {strengthLevels.map((_, i) => (
                                                <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < strength ? level.bar : "bg-white/10"}`} />
                                            ))}
                                        </div>
                                        <p className="mt-1 text-xs text-slate-400">{level.text}</p>
                                    </div>
                                )}

                                {field.name === "confirmPassword" && formData.confirmPassword && (
                                    <p className={`mt-1 text-xs ${matched ? "text-emerald-400" : "text-rose-400"}`}>
                                        {matched ? "Passwords match" : "Passwords do not match"}
                                    </p>
                                )}
                            </div>
                        ))}

                        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-400">
                            <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} className="mt-1 accent-cyan-400" required />
                            <span>
                                I agree to the{" "}
                                <a href="/terms" className="text-cyan-400 hover:underline">Terms & Conditions</a>
                            </span>
                        </label>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 py-4 font-black tracking-widest text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(168,85,247,0.8)] active:scale-95 disabled:opacity-60"
                        >
                            {submitting ? "CREATING..." : "CREATE ACCOUNT"}
                        </button>
                    </form>

                    <p className="mt-7 text-center text-sm text-slate-400">
                        Already have an account?{" "}
                        <Link to="/login" className="font-bold text-cyan-400 hover:text-cyan-200 hover:underline">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegistrationPage;