
import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router";
import { MailCheck, ShieldCheck, RefreshCw } from "lucide-react";

const EmailVerify = () => {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const {id}=useParams()
   


    const handleChange = (value, index) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const pasted = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        const newOtp = [...otp];

        pasted.split("").forEach((digit, index) => {
            newOtp[index] = digit;
        });

        setOtp(newOtp);

        inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpCode = otp.join("");

        if (otpCode.length !== 6) {
            return toast.error("Please enter the complete OTP");
        }

        try {
            setLoading(true);

            // Replace with your backend verification endpoint
            const response = await axios.post(
                `http://localhost:5000/verify-email/${id}`,
                { otp: otpCode }
            );

            toast.success(response.data.message);
            setOtp(["", "", "", "", "", ""]);

            // Change route according to your application
            navigate("/login");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Verification failed"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            // Replace with your actual resend OTP endpoint
            const response = await axios.post(
                "http://localhost:5000/resend-otp"
            );

            toast.success(response.data.message);
            // setTimer(60);
            setOtp(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to resend OTP"
            );
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-12">

            <Toaster position="top-center" />

            {/* Background Effects */}
            <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />

            {/* Verification Card */}
            <div className="relative z-10 w-full max-w-md rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-7 shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-xl sm:p-10">

                {/* Logo */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.25)]">

                        <MailCheck
                            size={34}
                            className="text-cyan-300"
                        />

                    </div>

                    <h1 className="text-3xl font-extrabold tracking-wider text-white">
                        VERIFY <span className="text-cyan-400">EMAIL</span>
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                        We've sent a verification code to your email address.
                        Enter the 6-digit code below to verify your account.
                    </p>

                </div>

                {/* OTP Form */}
                <form onSubmit={handleSubmit} className="space-y-7">

                    <div>

                        <label className="mb-4 block text-center text-sm font-semibold tracking-widest text-cyan-300">
                            ENTER VERIFICATION CODE
                        </label>

                        <div className="flex justify-center gap-2 sm:gap-3">

                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => {
                                        inputRefs.current[index] = el;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) =>
                                        handleChange(e.target.value, index)
                                    }
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, index)
                                    }
                                    onPaste={handlePaste}
                                    className="h-12 w-10 rounded-xl border border-cyan-500/30 bg-slate-950/70 text-center text-xl font-bold text-cyan-300 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 sm:h-14 sm:w-12"
                                />
                            ))}

                        </div>

                    </div>

                    {/* Verify Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="group w-full rounded-xl bg-cyan-500 py-4 font-bold tracking-widest text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "VERIFYING..." : "VERIFY EMAIL"}

                        {!loading && (
                            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                                →
                            </span>
                        )}
                    </button>

                </form>

                {/* Resend OTP */}
                <div className="mt-7 text-center">

                    <p className="text-sm text-slate-400">
                        Didn't receive the code?
                    </p>

                    <button
                        type="button"
                       
                        onClick={handleResend}
                        className="mt-3 cursor-pointer inline-flex items-center gap-2 font-bold text-cyan-400 transition hover:text-cyan-200 disabled:cursor-not-allowed disabled:text-slate-600"
                    >
                        <RefreshCw size={15} />

                       
                            Resend Verification Code
                        

                    </button>

                </div>

                {/* Security Info */}
                <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-700/60 pt-5">

                    <ShieldCheck size={16} className="text-cyan-400" />

                    <p className="text-xs tracking-widest text-slate-500">
                        SECURE EMAIL VERIFICATION
                    </p>

                </div>


            </div>

        </div>
    );
};

export default EmailVerify;
