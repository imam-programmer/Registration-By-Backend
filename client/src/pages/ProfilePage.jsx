import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const API_URL = "http://localhost:5000";

const ProfilePage = () => {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
    });

    const [name, setName] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Generate initials for profile avatar
    const initials = useMemo(() => {
        const value = profile.name || profile.email || "U";

        return value
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0]?.toUpperCase())
            .join("");
    }, [profile.name, profile.email]);

    // Fetch logged-in user profile
    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                toast.error("Please login first");
                navigate("/login", { replace: true });
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`${API_URL}/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const user =
                    response.data?.user ||
                    response.data?.profile ||
                    response.data?.data?.user ||
                    response.data?.data ||
                    response.data;

                const userName = user?.name || "";
                const userEmail = user?.email || "";

                setProfile({
                    name: userName,
                    email: userEmail,
                });

                setName(userName);
            } catch (error) {
                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {
                    localStorage.removeItem("token");
                    toast.error("Session expired. Please login again.");
                    navigate("/login", { replace: true });
                } else {
                    toast.error(
                        error.response?.data?.message ||
                        "Could not load your profile"
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    // Update profile name
    const handleUpdateProfile = async (e) => {
        e.preventDefault();

        const updatedName = name.trim();

        if (!updatedName) {
            return toast.error("Name is required");
        }

        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login again");
            navigate("/login", { replace: true });
            return;
        }

        setSaving(true);

        try {
            const response = await axios.put(
                `${API_URL}/profile`,
                { name: updatedName },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const user =
                response.data?.user ||
                response.data?.profile ||
                response.data?.data?.user ||
                response.data?.data;

            setProfile((prev) => ({
                ...prev,
                name: user?.name || updatedName,
            }));

            setName(user?.name || updatedName);
            setIsEditing(false);

            toast.success(
                response.data?.message || "Profile updated successfully!"
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Profile update failed"
            );
        } finally {
            setSaving(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        toast.success("Logged out successfully");

        navigate("/login", { replace: true });
    };

    const inputStyle =
        "w-full rounded-xl border border-cyan-500/30 bg-slate-950/70 px-4 py-3.5 text-white placeholder-slate-500 outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20";

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#050816] px-4 py-8 text-white sm:px-6 sm:py-12">

            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                    style: {
                        background: "#0f172a",
                        color: "#fff",
                        border: "1px solid rgba(34,211,238,0.25)",
                    },
                }}
            />

            {/* Custom Animations */}
            <style>{`
                @keyframes blobFloat {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                    }
                    50% {
                        transform: translate(35px, -35px) scale(1.15);
                    }
                }

                @keyframes cardEnter {
                    from {
                        opacity: 0;
                        transform: translateY(35px) scale(0.96);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes avatarFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-9px);
                    }
                }

                @keyframes gradientMove {
                    0% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                    100% {
                        background-position: 0% 50%;
                    }
                }

                @keyframes glowPulse {
                    0%, 100% {
                        box-shadow: 0 0 15px rgba(6,182,212,0.25);
                    }
                    50% {
                        box-shadow: 0 0 35px rgba(6,182,212,0.65);
                    }
                }

                @keyframes spinSlow {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes shimmer {
                    0% {
                        background-position: -200% 0;
                    }
                    100% {
                        background-position: 200% 0;
                    }
                }

                .profile-card {
                    animation: cardEnter 0.8s cubic-bezier(.2,.8,.2,1) both;
                }

                .profile-left {
                    animation-delay: 0.1s;
                }

                .profile-right {
                    animation-delay: 0.25s;
                }

                .animated-blob {
                    animation: blobFloat 9s ease-in-out infinite;
                }

                .avatar-float {
                    animation: avatarFloat 4s ease-in-out infinite;
                }

                .avatar-glow {
                    animation: glowPulse 3s ease-in-out infinite;
                }

                .gradient-text {
                    background: linear-gradient(
                        90deg,
                        #22d3ee,
                        #a78bfa,
                        #22d3ee
                    );
                    background-size: 200% auto;
                    color: transparent;
                    background-clip: text;
                    animation: gradientMove 5s linear infinite;
                }

                .slow-spin {
                    animation: spinSlow 18s linear infinite;
                }

                .shimmer-effect {
                    background: linear-gradient(
                        90deg,
                        rgba(255,255,255,0.03) 25%,
                        rgba(255,255,255,0.10) 50%,
                        rgba(255,255,255,0.03) 75%
                    );
                    background-size: 200% 100%;
                    animation: shimmer 2s infinite;
                }

                .glass-border {
                    position: relative;
                    isolation: isolate;
                }

                .glass-border::before {
                    content: "";
                    position: absolute;
                    inset: -1px;
                    border-radius: inherit;
                    padding: 1px;
                    background: linear-gradient(
                        135deg,
                        rgba(34,211,238,0.7),
                        transparent 40%,
                        rgba(168,85,247,0.5)
                    );
                    -webkit-mask:
                        linear-gradient(#fff 0 0) content-box,
                        linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                    z-index: -1;
                }

                @media (prefers-reduced-motion: reduce) {
                    *,
                    *::before,
                    *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        scroll-behavior: auto !important;
                    }
                }
            `}</style>

            {/* Background Effects */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animated-blob" />

            <div
                className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px] animated-blob"
                style={{ animationDelay: "2s" }}
            />

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[100px]" />

            {/* Background Grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(34,211,238,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.7) 1px, transparent 1px)",
                    backgroundSize: "45px 45px",
                }}
            />

            {/* Navbar */}
            <nav className="relative z-10 mx-auto mb-12 flex max-w-6xl items-center justify-between">
                <Link to="/" className="group text-xl font-black tracking-widest">
                    FOOD<span className="text-cyan-400">LOVER</span>
                    <span className="ml-2 inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] transition group-hover:scale-150" />
                </Link>

                <Link
                    to="/"
                    className="rounded-xl border border-cyan-400/20 bg-slate-900/60 px-4 py-2 text-sm text-slate-300 transition duration-300 hover:border-cyan-400 hover:text-cyan-300"
                >
                    ← Back Home
                </Link>
            </nav>

            {/* Page Heading */}
            <div className="relative z-10 mx-auto mb-10 max-w-6xl text-center">
                <p className="mb-3 text-xs font-bold tracking-[0.4em] text-cyan-400">
                    YOUR PERSONAL SPACE
                </p>

                <h1 className="text-4xl font-black tracking-wide text-white sm:text-5xl">
                    MY <span className="gradient-text">PROFILE</span>
                </h1>

                <p className="mt-3 text-sm text-slate-400 sm:text-base">
                    Manage your account and personal information.
                </p>
            </div>

            {/* Main Content */}
            <main className="relative z-10 mx-auto grid max-w-5xl gap-7 md:grid-cols-[0.85fr_1.15fr]">

                {loading ? (
                    <>
                        <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-8 backdrop-blur-xl">
                            <div className="mx-auto mb-6 h-32 w-32 rounded-full shimmer-effect" />
                            <div className="mx-auto mb-3 h-5 w-40 rounded shimmer-effect" />
                            <div className="mx-auto h-4 w-52 rounded shimmer-effect" />
                        </div>

                        <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-8 backdrop-blur-xl">
                            <div className="mb-8 h-7 w-48 rounded shimmer-effect" />
                            <div className="mb-5 h-14 rounded-xl shimmer-effect" />
                            <div className="mb-5 h-14 rounded-xl shimmer-effect" />
                            <div className="h-12 rounded-xl shimmer-effect" />
                        </div>
                    </>
                ) : (
                    <>
                        {/* Left Profile Card */}
                        <section className="profile-card profile-left glass-border rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-7 shadow-[0_0_50px_rgba(6,182,212,0.10)] backdrop-blur-xl sm:p-9">

                            <div className="flex flex-col items-center text-center">

                                {/* Avatar */}
                                <div className="relative mb-7 avatar-float">

                                    <div className="slow-spin absolute -inset-3 rounded-full border border-dashed border-cyan-400/40" />

                                    <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-70 blur-md avatar-glow" />

                                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-slate-900 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-4xl font-black text-white shadow-[0_0_35px_rgba(6,182,212,0.4)]">
                                        {initials || "U"}
                                    </div>

                                    {/* Online Indicator */}
                                    <div className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full border-4 border-slate-900 bg-emerald-400">
                                        <span className="h-2 w-2 animate-ping rounded-full bg-emerald-200" />
                                    </div>
                                </div>

                                <span className="mb-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                                    AUTHENTICATED USER
                                </span>

                                <h2 className="text-2xl font-extrabold text-white">
                                    {profile.name || "Foodlover User"}
                                </h2>

                                <p className="mt-2 break-all text-sm text-slate-400">
                                    {profile.email}
                                </p>

                                <div className="my-7 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                                {/* Account Status */}
                                <div className="w-full rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                                                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                                            </span>

                                            <span className="text-sm font-semibold text-slate-300">
                                                Account Status
                                            </span>
                                        </div>

                                        <span className="text-xs font-bold tracking-wider text-emerald-400">
                                            SIGNED IN
                                        </span>
                                    </div>
                                </div>

                                {/* Logout Button */}
                                <button
                                    onClick={handleLogout}
                                    className="group mt-7 w-full rounded-xl border border-red-400/30 bg-red-500/5 py-3.5 font-bold tracking-widest text-red-400 transition duration-300 hover:border-red-400 hover:bg-red-500/15 hover:text-red-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)] active:scale-95"
                                >
                                    <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                                        ↗
                                    </span>
                                    <span className="ml-2">LOG OUT</span>
                                </button>
                            </div>
                        </section>

                        {/* Right Details Card */}
                        <section className="profile-card profile-right glass-border rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-6 shadow-[0_0_50px_rgba(6,182,212,0.10)] backdrop-blur-xl sm:p-9">

                            <div className="mb-8 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
                                        ACCOUNT <span className="text-cyan-400">DETAILS</span>
                                    </h2>

                                    <p className="mt-2 text-xs text-slate-400">
                                        Your personal information
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
                                    ✦
                                </div>
                            </div>

                            <form onSubmit={handleUpdateProfile} className="space-y-6">

                                {/* Name Field */}
                                <div>
                                    <label className="mb-2 block text-xs font-bold tracking-[0.2em] text-cyan-300">
                                        FULL NAME
                                    </label>

                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your full name"
                                            className={inputStyle}
                                            minLength={2}
                                            required
                                        />
                                    ) : (
                                        <div className="rounded-xl border border-cyan-500/20 bg-slate-950/60 px-4 py-3.5 text-white">
                                            {profile.name || "Not provided"}
                                        </div>
                                    )}
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="mb-2 block text-xs font-bold tracking-[0.2em] text-cyan-300">
                                        EMAIL ADDRESS
                                    </label>

                                    <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-slate-950/60 px-4 py-3.5">
                                        <span className="text-cyan-400">✉</span>

                                        <span className="min-w-0 flex-1 break-all text-slate-300">
                                            {profile.email || "Not provided"}
                                        </span>

                                        <span className="shrink-0 text-[9px] font-bold tracking-widest text-slate-500">
                                            EMAIL
                                        </span>
                                    </div>

                                    <p className="mt-2 text-xs text-slate-500">
                                        Email address cannot be changed here.
                                    </p>
                                </div>

                                {/* Action Buttons */}
                                {isEditing ? (
                                    <div className="flex flex-col gap-3 pt-3 sm:flex-row">

                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="group flex-1 rounded-xl bg-cyan-500 py-4 font-bold tracking-widest text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.25)] transition duration-300 hover:bg-cyan-300 hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
                                        >
                                            {saving ? "SAVING..." : "SAVE CHANGES"}
                                            {!saving && (
                                                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                                                    →
                                                </span>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            disabled={saving}
                                            onClick={() => {
                                                setName(profile.name);
                                                setIsEditing(false);
                                            }}
                                            className="rounded-xl border border-slate-600 px-6 py-4 font-bold tracking-widest text-slate-400 transition hover:border-slate-400 hover:text-white disabled:opacity-50"
                                        >
                                            CANCEL
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(true)}
                                        className="group w-full rounded-xl bg-cyan-500 py-4 font-bold tracking-widest text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.25)] transition duration-300 hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] active:scale-95"
                                    >
                                        EDIT PROFILE
                                        <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                                            ✎
                                        </span>
                                    </button>
                                )}
                            </form>

                            {/* Bottom Security Message */}
                            <div className="mt-8 flex gap-3 rounded-2xl border border-purple-400/20 bg-purple-500/5 p-4">
                                <span className="text-xl text-purple-400">✧</span>

                                <div>
                                    <h3 className="text-sm font-bold text-purple-300">
                                        Your Account Security
                                    </h3>

                                    <p className="mt-1 text-xs leading-6 text-slate-400">
                                        Keep your login information private.
                                        Never share your password or authentication token.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>

            {/* Footer */}
            <footer className="relative z-10 mt-12 text-center">
                <p className="text-xs tracking-wider text-slate-600">
                    © 2026 FOODLOVER. ALL RIGHTS RESERVED.
                </p>
            </footer>
        </div>
    );
};

export default ProfilePage;