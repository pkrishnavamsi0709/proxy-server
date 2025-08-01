// api/proxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');
const { createServer } = require('http');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

const proxyOptions = {
  target: 'https://publish-p92368-e968987.adobeaemcloud.com',
  changeOrigin: true,
  pathRewrite: {
    '^/api': '',
  },
  onProxyRes: function (proxyRes) {
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
    proxyRes.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS';
    proxyRes.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
  },
};

app.use('/api', createProxyMiddleware(proxyOptions));

module.exports = (req, res) => {
  return app(req, res);
};
