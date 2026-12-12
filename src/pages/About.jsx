export default function About() {
  return (
    <section className="card">
      <h1>About us</h1>
      <p>
        Link Shrinker is a small React app built for CPIT-405 (Internet Applications)
        Lab 8 at King Abdulaziz University.
      </p>
      <p>
        Paste a long URL and the app gives you a short link. You can type your own
        short code to make a custom short URL, or leave it empty to get a random one.
      </p>
      <p>
        The app uses the <code>useState</code> hook to manage state, event handlers
        for user actions, and React Router to move between the Home and About us pages.
      </p>
      <p>Made by Ali Judah.</p>
    </section>
  );
}
