
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/TODOENUNO/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/TODOENUNO"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5015, hash: '2627cb121b8c1f1cd940bb88c8694cbf16e73df4ce1e7c3235f35c0c99020d29', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 960, hash: '5d9374159ed52b9b97a90f1b0de7b89837e83ad847a26ab46cca2a8f6b96faeb', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 24078, hash: '09f0a4d5d573d2b8e780f98c53058c69ae01dfed7a633312c910e82292bb4d6e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-C3S3FI44.css': {size: 230956, hash: 'm18hY+wa9Cg', text: () => import('./assets-chunks/styles-C3S3FI44_css.mjs').then(m => m.default)}
  },
};
