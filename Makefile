NETWORK ?= rcnet
REGISTRY ?= docker.io/radixdlt

all:
    $(eval GIT_BRANCH=$(shell git rev-parse --abbrev-ref HEAD | sed 's/\//-/g'))
    $(eval GIT_COMMIT=$(shell git log -1 --format=%h ))
    TAG ?= $(NETWORK)-$(GIT_BRANCH)-$(GIT_COMMIT)
    REPO ?= $(REGISTRY)/explorer


.PHONY: set-env
set-env:
	@./scripts/set-env.sh $(NETWORK)

.PHONY: dist
dist:set-env
	DOCKER_BUILDKIT=1 docker build --output type=local,dest=dist -f docker/Dockerfile.build --target export-stage  --build-arg NETWORK=$(NETWORK) . 

.PHONY: package
package: set-env
	DOCKER_BUILDKIT=1 docker build -t $(REPO):$(TAG) --target runner -f docker/Dockerfile.build --build-arg NETWORK=$(NETWORK) .

.PHONY: publish
publish: package
	docker push $(REPO):$(TAG)

.PHONY: local-run
local-run: package
	docker run -it  -p 8080:80 $(REPO):$(TAG)
