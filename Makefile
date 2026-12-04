.PHONY: build verify dev clean

build:
	node site/build.mjs

verify:
	node scripts/verify.mjs

dev: build
	python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist

clean:
	rm -rf site/dist
