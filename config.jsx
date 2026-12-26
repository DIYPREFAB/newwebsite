const apiUrl = import.meta.env.VITE_APP_API_URL;
// Contact form and website-visit API. The default is a developer tunnel that only works while that computer is running it:
// set VITE_FORMS_API_URL to the permanent address before going live.
const formsApiUrl = (import.meta.env.VITE_FORMS_API_URL || "https://17p5cddp-8002.inc1.devtunnels.ms").replace(/\/+$/, "");
const localStorageUserDetails = import.meta.env.VITE_SECURE_LOCAL_STORAGE_USER_KEY;
const localStorageUserToken = import.meta.env.VITE_SECURE_LOCAL_STORAGE_TOKEN_KEY;
const localStorageUserPermission = import.meta.env.VITE_SECURE_LOCAL_STORAGE_PERMISSION_KEY;
const domainFrontend = import.meta.env.VITE_DOMAIN_FRONTEND;

const config = {
    apiUrl: apiUrl,
    formsApiUrl: formsApiUrl,
    localStorageUserToken: localStorageUserToken,
    localStorageUserDetails: localStorageUserDetails,
    localStorageUserPermission: localStorageUserPermission,
    domainFrontend: domainFrontend,
};
export default config;
