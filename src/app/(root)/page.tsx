/**
 * "/" redirects to /en/ or /pt/ from a script in the layout's <head>, before
 * anything is shown. These links only appear when JavaScript is turned off.
 */
export default function RootRedirect() {
  return (
    <noscript>
      <p style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <a href="./en/">English</a> · <a href="./pt/">Português</a>
      </p>
    </noscript>
  );
}
