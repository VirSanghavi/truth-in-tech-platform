export function SurveyBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[hsl(214,85%,52%)] text-white text-center text-xs sm:text-sm font-medium py-2 px-4 shadow-md">
      <span>
        We want to hear your thoughts: take the{" "}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLScLmROHmb1j8eqiJP_D5oFHtDLANxx9KySV1JpCmII15jai1g/viewform?usp=header"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-bold text-white hover:text-white/90"
        >
          TruthInTech Global Survey
        </a>
        !
      </span>
    </div>
  );
}
