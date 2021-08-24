#!/bin/bash
NETWORK="$1"
if [ $NETWORK == "mainnet" ]; then
  title="Radix Explorer";
else
  title=`echo ${NETWORK:0:1} | tr  '[a-z]' '[A-Z]'`${NETWORK:1}
fi;
network=`echo $NETWORK | tr a-z A-Z`
echo "VUE_APP_NETWORK=$network" > .env.production
echo "VUE_APP_TITLE=$title" >> .env.production