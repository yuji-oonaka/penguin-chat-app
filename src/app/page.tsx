"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// 修正点：インポートパスを修正します
import { auth } from "@/lib/firebase";

export default function Home() {
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("ログイン成功:", result.user);
      alert(`ようこそ、${result.user.displayName}さん！`);
    } catch (error) {
      console.error("ログインエラー:", error);
      alert("ログインに失敗しました。");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">🐧 Penguin Chat</h1>
        <button
          onClick={handleGoogleLogin}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Googleでログイン
        </button>
      </div>
    </main>
  );
}
