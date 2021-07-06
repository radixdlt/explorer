TARGET ?= https://sandpitnet.radixdlt.com

.PHONY: dist
dist:
	DOCKER_BUILDKIT=1 docker build --build-arg TARGET=$(TARGET) --output type=local,dest=dist -f docker/Dockerfile.build  .
