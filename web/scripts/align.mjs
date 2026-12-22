/** Keep the existing editorial pages aligned with the public coaching story. */
export function align(route, main) {
  if (route === "/vision") {
    main.querySelector(".page-hero .lede").textContent =
      "Sales coaching should improve what reps do on their next call. Start with one behavior, practice it, and use later conversations to see if it sticks.";
    const section = main.querySelector('[aria-label="What ships today"]');
    section.querySelector("h2").textContent = "What we’re building toward";
    section.querySelector(".ba--with p").textContent = "Coaching that carries across calls";
    section.querySelector(".ba--with ul").innerHTML =
      "<li>Find a behavior that is getting in the team’s way.</li><li>Give each rep a specific way to practice it.</li><li>Check future calls and adapt the focus as reps improve.</li>";
    section.querySelector(".ba--before").remove();
  }
  if (route === "/changelog") {
    main.querySelector("h1").textContent = "What’s changing in Bylda";
    main.querySelector(".lede").textContent =
      "See how we’re helping sales teams practice and measure better habits.";
    main.querySelector(".timeline").innerHTML =
      '<div class="tl-item"><h2>Coaching across calls</h2><p>The website now walks through how a manager can spot a pattern, coach one behavior and check the next calls.</p><a href="/#showreel">See the coaching example</a></div>';
  }
  if (route === "/sitemap") {
    const platform = main.querySelector(".footer-col");
    platform.innerHTML =
      "<h2>Coaching</h2>" +
      [
        ["product", "Platform overview"],
        ["product/behavior-analysis", "Find coaching opportunities"],
        ["product/coaching-focus", "Coach one behavior"],
        ["product/behavior-change-results", "Measure coaching progress"],
        ["how-it-works", "How it works"],
      ]
        .map(([p, l]) => '<a href="/' + p + '">' + l + "</a>")
        .join("");
  }
}
