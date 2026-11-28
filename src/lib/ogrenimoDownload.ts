import shared from "./ogrenimoDeviceRedirect.cjs";

export const OGRENIMO_STORES: { appStore: string; googlePlay: string } = {
  appStore: shared.APP_STORE_URL,
  googlePlay: shared.GOOGLE_PLAY_URL,
};
export const REDIRECT_INLINE_SCRIPT: string = shared.REDIRECT_INLINE_SCRIPT;
export const REDIRECT_FLAG: string = shared.REDIRECT_FLAG;
export const getStoreDestination: (userAgent: string, maxTouchPoints?: number) => string | null = shared.getStoreDestination;
