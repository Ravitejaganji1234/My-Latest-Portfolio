# Use a lightweight Node.js base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install http-server globally
RUN npm install -g http-server

# Copy all your static files into the container
COPY . .

# Expose port 8080 (required by Cloud Run)
EXPOSE 8080

# Start the server
CMD ["http-server", "-p", "8080"]
