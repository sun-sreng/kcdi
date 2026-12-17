/**
 * Inline Google Tag Manager bootstrap (replaces @next/third-parties'
 * <GoogleTagManager>): sets up dataLayer and loads gtm.js asynchronously.
 */
export function googleTagManagerScript(gtmId: string) {
  // Escape "<" so the id can never close the surrounding <script> tag.
  const id = JSON.stringify(gtmId).replace(/</g, "\\u003c")

  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${id});`
}
