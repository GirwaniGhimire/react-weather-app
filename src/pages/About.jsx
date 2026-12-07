function About() {
  return (
    <div>
      <h1>About</h1>
      <p>This is a multi-page weather app made for a course project.</p>
      <h2>Build stack</h2>
      <ul>
        <li>React (components, useState, useEffect)</li>
        <li>React Router (page navigation without reload)</li>
        <li>Vite (dev server and build tool)</li>
        <li>Open-Meteo REST API (live weather data, no API key)</li>
        <li>Local Storage (saves the temperature unit)</li>
        <li>CSS (responsive layout)</li>
      </ul>
    </div>
  );
}

export default About;