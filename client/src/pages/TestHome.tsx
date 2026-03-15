import { FC } from "react";

const TestHome: FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          🌟 EmpowerLift Home Page Test 🌟
        </h1>
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8">
          <p className="text-white text-xl text-center">
            Home page is loading successfully! This confirms the routing is working.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestHome;