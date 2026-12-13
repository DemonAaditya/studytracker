// Optional settings for your deployed site.
// GitHub Pages is static hosting, so the AI Study Helper needs a small
// backend of your own (e.g. a Cloudflare Worker) that keeps your API key secret.
// Leave chatEndpoint empty to keep the helper switched off.
//
// Expected request  (POST, JSON): { system, history, question }
// Expected response (JSON):       { reply: "text" }
window.STUDY_CONFIG = {
  chatEndpoint: ""
};
