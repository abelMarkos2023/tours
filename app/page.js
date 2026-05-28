import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="hero min-h-screen bg-base-200 ">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Hello World</h1>
          <p className="py-6">
           GPT Tours is a platform that helps you find the best tours for your trip. It uses AI to help you find the best tours for your trip. It is a free and open-source platform that is built with Next.js and Tailwind CSS. It is a platform that helps you find the best tours for your trip. 
          </p>
          <Link href="/chat" className="btn btn-primary">Get Started</Link>
        </div>
      </div>
    </div>
  );
}
