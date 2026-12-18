import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
        {/* Runs before first paint: marks in-app webviews so DownloadAppOverlay stays hidden there.
            ponytail: UA heuristic. Android WebView adds "; wv)", iOS WKWebView drops "Safari".
            Swap for a flag the native app sets (custom UA / query param) if this misfires. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var u=navigator.userAgent;var a=/Android/i.test(u)?/; wv\\)/i.test(u):/iPhone|iPad|iPod/i.test(u)&&!/Safari/i.test(u);if(a)document.documentElement.classList.add("in-app");})();`,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
