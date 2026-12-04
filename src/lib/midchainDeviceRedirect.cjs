const { getDevicePlatform } = require("./mobileStorePlatform.cjs");

const MIDCHAIN_STORES = {
  appStore: "https://apps.apple.com/tr/app/id6826889871",
  googlePlay: "https://play.google.com/store/apps/details?id=com.lumisoft.midchain",
};
const MIDCHAIN_DOWNLOAD_PATH = "/midchain/download";
const REDIRECT_FLAG = "__midchainStoreRedirect";

function getStoreDestination(userAgent, maxTouchPoints = 0) {
  const platform = getDevicePlatform(userAgent, maxTouchPoints);
  return platform === "ios" ? MIDCHAIN_STORES.appStore
    : platform === "android" ? MIDCHAIN_STORES.googlePlay
    : null;
}

// Direct visits can redirect before hydration. The page also has plain store links.
const REDIRECT_INLINE_SCRIPT = `(function(){try{
const platform=(${getDevicePlatform.toString()})(navigator.userAgent,navigator.maxTouchPoints);
const stores=${JSON.stringify(MIDCHAIN_STORES)};
const destination=platform==="ios"?stores.appStore:platform==="android"?stores.googlePlay:null;
if(destination&&!window[${JSON.stringify(REDIRECT_FLAG)}]){
window[${JSON.stringify(REDIRECT_FLAG)}]=true;window.location.replace(destination);
}
}catch(e){}})();`;

module.exports = {
  MIDCHAIN_STORES,
  MIDCHAIN_DOWNLOAD_PATH,
  REDIRECT_FLAG,
  getStoreDestination,
  REDIRECT_INLINE_SCRIPT,
};
