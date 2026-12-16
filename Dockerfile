
# Use Node.js 22 as the base image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY src/ ./src/

# Set the application port
ENV PORT=3000

# Document the container port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]

