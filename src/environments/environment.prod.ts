export const environment = {
  production: true,
  /** Google OAuth 2.0 Web Client ID – must match Authorized JavaScript origins in Google Cloud Console */
  googleClientId: '505978889074-sj1une8r7955ofq2uasjq11g0eia8p6r.apps.googleusercontent.com',
  /** Facebook App ID used by FB SDK login flow */
  facebookAppId: 'add-facebookAppId-here',
  stripe_key:
    'pk_test_51Ijh3dCfbeInu3gtjPFL25XYrQhHjNNI2cofFNmChWJsx023G5RJcAkl9dc0sFdcHBzcOpV8q58s0400QuUYlFAE0077EnIoWJ',
  paypal_client_id:
    'AUj49w7FVgvize6E6WaY_lLYYw8sMgVxixolIWHzE2dAPq-nwQoncML3AUX5SD1tzAhCDvj2eFwNZfO9',
  paypal_live_client_id:
    'AVUwGcHwUCZ7l2xqpA5VNSTgF9UkQ-31Juk8QzCgv3WCQj-QeRIl8Bd946sdXreEnlUcBf3ptYvKcncI',
  versionNo: require('../../package.json').version,
  buildNo: '0',
  apiProtocol: 'https://',
  platoProtocol: 'https://',
  apiBaseAddress: 'api.platex.co.uk/api',
  platoBaseAddress: 'plato.platex.co.uk',
  platoSearchProtocol: 'https://',
  platoSearchBaseAddress:
    '81ugpzvec7.execute-api.eu-west-2.amazonaws.com/Prod/search',
  local_apiProtocol: '',
  local_platoProtocol: '',
  local_apiBaseAddress: '',
  local_platoBaseAddress: '',
  checkout_enabled: false,
  latestRelease: '75',

  // PRODUCTION LINKS
  // stripeProducts: {
  //   monthly_listing: 'https://buy.stripe.com/4gwfZXeMce6i7aEeUX',
  //   '3_month_listing': 'https://buy.stripe.com/eVa9Bz0VmfamgLe004',
  //   yearly_listing: 'https://buy.stripe.com/28o00Z6fG2nAeD63ch',
  // },

  // TEST LINKS
  stripeProducts: {
    platex_commission: '/advert-edit/',
    monthly_listing: 'https://buy.stripe.com/test_14k8At4lg9gUa8U288',
    '3_month_listing': 'https://buy.stripe.com/test_9AQ181aJE8cQ6WI7sv',
    yearly_listing: 'https://buy.stripe.com/test_6oE5ohg3Y8cQgxifZ2',
  },
};
