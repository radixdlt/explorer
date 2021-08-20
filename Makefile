NETWORK ?= stokenet

.PHONY: set-env
set-env:
	@./scripts/set-env.sh $(NETWORK)

.PHONY: dist
dist:set-env
	DOCKER_BUILDKIT=1 docker build --output type=local,dest=dist -f docker/Dockerfile.build  .
