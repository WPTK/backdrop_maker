# Builds backdrop_maker.html with build.py, then serves it with Caddy.
FROM python:3-alpine AS build
WORKDIR /src
COPY build.py ./
COPY src/ src/
COPY vendor/ vendor/
RUN mkdir -p /out && python3 build.py --out /out/index.html

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /out/index.html /srv/index.html
RUN ln -s index.html /srv/backdrop_maker.html
EXPOSE 8080
HEALTHCHECK --interval=60s --timeout=5s --start-period=10s CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1
