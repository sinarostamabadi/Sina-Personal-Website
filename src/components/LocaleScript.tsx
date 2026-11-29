/** Sets html lang/dir before paint to avoid locale flash. */
export function LocaleScript() {
  const code = `(function(){try{var k=${JSON.stringify("portfolio-locale")};var l=localStorage.getItem(k)||"en";if(l!=="en"&&l!=="fa"&&l!=="tr")l="en";var meta={en:{lang:"en",dir:"ltr"},fa:{lang:"fa",dir:"rtl"},tr:{lang:"tr",dir:"ltr"}}[l];document.documentElement.lang=meta.lang;document.documentElement.dir=meta.dir;document.documentElement.dataset.locale=l;}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
