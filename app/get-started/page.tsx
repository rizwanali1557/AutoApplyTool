import BackgroundOrbs from "@/components/BackgroundOrbs";
import SignupForm from "@/components/SignupForm";

export const metadata = {
  title: "Get Started — CareerShield AI",
  description: "Create your free CareerShield AI account and become layoff-proof.",
};

export default function GetStartedPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden px-4 py-12">
      <BackgroundOrbs />
      <div className="relative z-10 w-full flex justify-center">
        <SignupForm />
      </div>
    </main>
  );
}
