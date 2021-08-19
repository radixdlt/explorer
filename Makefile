TARGET ?= sandpitnet

.PHONY: set-env
set-env:
	echo "VUE_APP_API=$(NETWORK)" > .env.production

.PHONY: dist
dist:set-env
	DOCKER_BUILDKIT=1 docker build --output type=local,dest=dist -f docker/Dockerfile.build  .
