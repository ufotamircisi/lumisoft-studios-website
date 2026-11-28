// Shared by the static landing page and its Node regression tests.
const APP_STORE_URL = "https://apps.apple.com/tr/app/id6828461134";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.lumisoft.ogrenimo&hl=tr&gl=TR";
const REDIRECT_FLAG = "__ogrenimoStoreRedirect";

function getDevicePlatform(userAgent, maxTouchPoints = 0) {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod|CriOS|FxiOS|EdgiOS|OPiOS/i.test(userAgent) ||
      (/Macintosh|Mac OS X/i.test(userAgent) && maxTouchPoints > 1)) return "ios";
  return null;
}

function getStoreDestination(userAgent, maxTouchPoints = 0) {
  const platform = getDevicePlatform(userAgent, maxTouchPoints);
  return platform === "ios" ? APP_STORE_URL : platform === "android" ? GOOGLE_PLAY_URL : null;
}

// Run before hydration, including when the React bundle is unavailable.
const REDIRECT_INLINE_SCRIPT = `(function(){try{
const APP_STORE_URL=${JSON.stringify(APP_STORE_URL)},GOOGLE_PLAY_URL=${JSON.stringify(GOOGLE_PLAY_URL)};
const platform=(${getDevicePlatform.toString()})(navigator.userAgent||navigator.vendor||"",navigator.maxTouchPoints||0);
const destination=platform==="ios"?APP_STORE_URL:platform==="android"?GOOGLE_PLAY_URL:null;
if(destination&&!window[${JSON.stringify(REDIRECT_FLAG)}]){
window[${JSON.stringify(REDIRECT_FLAG)}]=true;window.location.replace(destination);
}
}catch(e){}})();`;

module.exports = { APP_STORE_URL, GOOGLE_PLAY_URL, REDIRECT_FLAG, getStoreDestination, REDIRECT_INLINE_SCRIPT };
