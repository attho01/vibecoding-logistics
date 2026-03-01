import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { TreePine, Loader2 } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSignUp, setIsSignUp] = useState(false);
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;
                alert("회원가입 성공! 이메일을 확인하여 인증해주세요.");
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                navigate("/");
            }
        } catch (err: any) {
            setError(err.message || "오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen font-display bg-background-light text-slate-900 flex flex-col justify-center items-center selection:bg-primary/10 selection:text-primary relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-slate-50">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl mix-blend-multiply"></div>
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-400/5 blur-3xl mix-blend-multiply"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md px-6 py-12"
            >
                <Link to="/" className="flex items-center gap-2 justify-center mb-10 hover:opacity-80 transition-opacity">
                    <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                        <TreePine size={24} />
                    </div>
                    <h1 className="text-3xl font-black tracking-tight text-primary">VibeCoding</h1>
                </Link>

                <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold mb-2">{isSignUp ? "계정 만들기" : "로그인 환영합니다"}</h2>
                        <p className="text-slate-500 text-sm">물류 자동화의 새로운 시작을 함께하세요</p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5" htmlFor="email">이메일</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                placeholder="hello@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5" htmlFor="password">비밀번호</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                placeholder="••••••••"
                                required
                            />
                            {isSignUp && (
                                <p className="text-xs text-slate-500 mt-2 ml-1">
                                    * 비밀번호는 최소 6자리 이상이어야 합니다.
                                </p>
                            )}
                        </div>

                        {error && (
                            <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center disabled:opacity-70"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : (isSignUp ? "가입하기" : "로그인")}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-500">
                            {isSignUp ? "이미 계정이 있으신가요?" : "아직 계정이 없으신가요?"}{" "}
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="text-primary font-bold hover:underline"
                            >
                                {isSignUp ? "로그인하기" : "회원가입하기"}
                            </button>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
