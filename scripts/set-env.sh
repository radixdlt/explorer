#!/bin/bash
set -e
set -u

NETWORK="$1"
if [ $NETWORK == "mainnet" ]; then
  title="Radix Explorer";
else
  title=`echo ${NETWORK:0:1} | tr  '[a-z]' '[A-Z]'`${NETWORK:1}
fi;
network=`echo $NETWORK`
echo "VUE_APP_NETWORK=$network" > .env.production
echo "VUE_APP_TITLE=$title" >> .env.production
