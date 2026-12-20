
import React, { useState } from "react";
import { Link } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await axios.post(
                "http://localhost:5000/forgot-password",
                { email }
            );

            toast.success(res.data.message);
            setEmail("");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Something went wrong!"
            );
        } finally {
            setLoading(false);
        }
    };

    const inputStyle =
        "w-full rounded-xl border border-cyan-500/30 bg-slate-950/70 px-4 py-3.5 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20";

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#050816] px-4 py-12 flex items-center justify-center">

            <Toaster
                position="top-center"
                reverseOrder={false}
            />

            {/* Background Glow */}
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

            {/* Forgot Password Card */}
            <div className="relative z-10 w-full max-w-md rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-6 shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-xl sm:p-9">

                {/* Logo */}
                <div className="mb-8 text-center">

                   

                    <h1 className="text-3xl font-extrabold tracking-wider text-white">
                        FORGOT <span className="text-cyan-400">PASSWORD?</span>
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                        Don't worry! It happens. Enter your email
                        address and we'll send you a password
                        reset link.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold tracking-wide text-cyan-300">
                            EMAIL ADDRESS
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className={inputStyle}
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full overflow-hidden rounded-xl bg-cyan-500 py-4 font-bold tracking-widest text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "SENDING..." : "SEND RESET LINK"}

                        {!loading && (
                            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                                →
                            </span>
                        )}
                    </button>

                </form>

                {/* Back to Login */}
                <p className="mt-7 text-center text-sm text-slate-400">
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="font-bold text-cyan-400 transition hover:text-cyan-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
