TARGET ?= https://sandpitnet.radixdlt.com

.PHONY: set-env
set-env:
	echo "export VUE_APP_API=$(TARGET)" > .envrc

.PHONY: dist
dist:set-env
	DOCKER_BUILDKIT=1 docker build --output type=local,dest=dist -f docker/Dockerfile.build  .
