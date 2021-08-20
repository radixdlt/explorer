# radixdlt-explorer

## Project setup
```
yarn install
```

Run `cp .env.local.sample .env.local`

Use the `.env.local` config file to change the network that the
explorer app is connected to locally.

### Compiles and hot-reloads for development

```
yarn serve
```

### Compiles and minifies for production

Set the network that the build will reference by setting it in a `.env.production` file:

```
VUE_APP_NETWORK=MAINNET
```

Then run the following to produce a build for production:

```
yarn build
```

You can also run `make dist` to run the publishing process through Docker:

```
NETWORK=$NETWORK make dist
```

### Run your unit tests
```
yarn test:unit
```

### Run your end-to-end tests
```
yarn test:e2e
```

### Lints and fixes files
```
yarn lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
