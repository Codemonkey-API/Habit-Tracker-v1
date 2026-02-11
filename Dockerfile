# Use official Node image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Expose Expo dev port
EXPOSE 8081
EXPOSE 19000
EXPOSE 19001

# Start Expo
CMD ["npx", "expo", "start", "--lan", "--non-interactive"]

