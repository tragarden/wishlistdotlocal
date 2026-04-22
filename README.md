# Wishlist

Self-hosted wishlist tracker, persistent SQLite storage, Docker support.

![License](https://img.shields.io/badge/license-MIT-green)

## Features

- Tracks items by category, priority, retailer, and status.
- Estimated total cost
- Filter and Sorting
- Stores product URLs and CamelCamelCamel links.
- Persistent SQLite database via Docker Volumes
- Dark Theme ONLY

## Requirements

- Docker
- Docker Compose

## Quick Start

```bash
git clone https://github.com/tragarden/wishlist.git
cd wishlist
docker compose up --build -d
```

Open your browser and navigate to 'http://localhost:3002'

## Configuration

The port can be changed by setting the 'PORT' environment variable in 'docker-compose.yaml':

```yaml
environment:
  - PORT=8080
```

## Data Persistence

All wishlist data is stored in an SQLite database mounted as './data/wishlist.db' on your host machine.
Your data survives container restarts and rebuilds.

## Sample Data

On the first run the app will seed two sample items as a demonstration. These will be replaced by your own items.

## Stack

- Node.js + Express
- SQLite via better-sqlite3
- Vanilla HTML/CSS/JS frontend
- Docker + Alpine Linux

## License

MIT
