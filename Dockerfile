
FROM kalilinux/kali-rolling

RUN apt-get update && apt-get install -y \
    kali-linux-core \
    ttyd \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /root

EXPOSE 7681

CMD ["ttyd", "-p", "7681", "-W", "bash"]
