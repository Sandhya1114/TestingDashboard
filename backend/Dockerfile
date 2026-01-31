# FROM node:18-alpine

# WORKDIR /app

# COPY package*.json ./

# RUN npm install

# COPY . .

# RUN npx prisma generate

# EXPOSE 5000

# CMD ["npm", "run", "dev"]
# Use Node 18 Alpine image
FROM node:18-alpine

# Install system dependencies needed for Prisma and Node native modules
RUN apk add --no-cache bash libc6-compat openssl openssl-dev python3 make g++ git

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy the rest of the backend code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Expose backend port
EXPOSE 5000

# Start the backend
CMD ["npm", "run", "dev"]
