const { createProxyMiddleware } = require("http-proxy-middleware");

const target = process.env.DRUPAL_PROXY_TARGET || "http://elias-portfolio-drupal10-app.lndo.site:8080";

module.exports = function (app) {
  app.use(
    "/session/token",
    createProxyMiddleware({
      target,
      changeOrigin: true,
      secure: false,
      cookieDomainRewrite: "",
    })
  );

  app.use(
    "/entity",
    createProxyMiddleware({
      target,
      changeOrigin: true,
      secure: false,
      cookieDomainRewrite: "",
    })
  );

  app.use(
    "/jsonapi",
    createProxyMiddleware({
      target,
      changeOrigin: true,
      secure: false,
      cookieDomainRewrite: "",
    })
  );
};
