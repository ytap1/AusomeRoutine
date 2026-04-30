import './styles.css';

const root = document.getElementById('app');

if (!root) {
  throw new Error('#app root element missing from index.html');
}

root.innerHTML = `
  <section class="placeholder">
    <h1>AusomeRoutine</h1>
    <p>
      Free, offline-first practice tools for parents of autistic children
      (ages 3&ndash;7).
    </p>
    <p class="status">Pre-alpha &mdash; routines coming soon.</p>
  </section>
`;
