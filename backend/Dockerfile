FROM stirlingtools/stirling-pdf:latest

USER root
RUN mkdir -p /configs /logs /customFiles /pipeline /usr/share/tessdata && \
    chmod -R 777 /configs /logs /customFiles /pipeline /usr/share/tessdata

ENV SYSTEM_ENABLEANALYTICS=false \
    LANGS=en_US

EXPOSE 8080
