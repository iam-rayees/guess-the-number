# Use a lightweight web server to serve static files
FROM nginx:alpine

# Copy static assets to the default Nginx public folder
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Install important troubleshooting tools
# bash: shell, curl/wget: network requests, vim: editing
# net-tools/iproute2: network info, bind-tools: dns, busybox-extras: telnet
RUN apk add --no-cache \
    bash \
    curl \
    wget \
    vim \
    net-tools \
    iproute2 \
    bind-tools \
    tcpdump \
    busybox-extras \
    iputils

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx in the foreground (default command)
CMD ["nginx", "-g", "daemon off;"]
