const TIPS = [
  "Use a professional, approachable profile photo (face fills ~60% of frame)",
  "Add a custom banner image that reflects your industry or personal brand",
  "Claim a custom LinkedIn URL (linkedin.com/in/yourname)",
  "Pin featured content: portfolio pieces, articles, or case studies",
  "Request recommendations from managers and colleagues",
  "Engage weekly — posts and comments boost profile visibility",
  "Turn on 'Open to Work' or use the #OpenToWork frame if actively searching",
  "Complete all profile sections — LinkedIn ranks 100% complete profiles higher",
];

export default function ProfileStrengthTips() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <h3 className="mb-4 font-display text-lg font-semibold text-white">
        Profile Strength Tips
      </h3>
      <ul className="space-y-2.5">
        {TIPS.map((tip) => (
          <li key={tip} className="flex gap-2.5 text-sm text-white/50">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}
