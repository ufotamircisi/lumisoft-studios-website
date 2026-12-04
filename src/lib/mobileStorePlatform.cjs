function getDevicePlatform(userAgent, maxTouchPoints = 0) {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod|CriOS|FxiOS|EdgiOS|OPiOS/i.test(userAgent) ||
      (/Macintosh|Mac OS X/i.test(userAgent) && maxTouchPoints > 1)) return "ios";
  return null;
}

module.exports = { getDevicePlatform };
