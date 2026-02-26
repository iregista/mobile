const isLocalhost = "null"; //__DEV__
const ip = "192.168.100.218"
const BASE_URL = isLocalhost ? ip+":5010" : "iregista-api.coryas.pro";
const PREFIX = isLocalhost ? "http://" : "https://";
const URL = `${PREFIX}${BASE_URL}`;
export const APP_API_ROUTE = "iregista/"

export const URL_API = {
    baseUrl: `${URL}/api/v1/`,
    baseUrlFiles: `${URL}/uploads/`,
    baseUrlPdfs: `${URL}/pdfs/`,
    baseUrlSocket: isLocalhost ? "http://"+ip+":3010" : URL,
};