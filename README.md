# Doris-ZeroETL-FullLoad

## Overview

**Doris-ZeroETL-FullLoad** is a TypeScript-based application designed to facilitate seamless, zero-ETL (Extract, Transform, Load) data integration with Apache Doris. This tool enables efficient full data loading from source systems directly into Doris tables, eliminating the need for traditional ETL processes.

## Features

- **Zero-ETL Architecture**: Direct data loading into Doris without intermediate transformation layers.
- **Full Data Load**: Supports complete data migration from source to target.
- **TypeScript Implementation**: Written in TypeScript for modern JavaScript environments.

## Installation

Clone the repository:

```bash
git clone https://github.com/uniquemj/Doris-ZeroETL-FullLoad.git
cd Doris-ZeroETL-FullLoad
````

Install dependencies:

```bash
npm install
```

## Configuration

Create a `.env` file in the project root with the following variables:

```env
# PostgreSQL Source
POSTGRES_HOST=<YOUR_POSTGRES_HOST>
POSTGRES_PORT=<YOUR_POSTGRES_PORT>
POSTGRES_USER=<YOUR_POSTGRES_USER>
POSTGRES_PASSWORD=<YOUR_POSTGRES_PASSWORD>
POSTGRES_DATABASE=<YOUR_POSTGRES_DATABASE>

# Apache Doris Target
DORIS_HOST=<YOUR_DORIS_HOST>
DORIS_MYSQL_PORT=<YOUR_DORIS_MYSQL_PORT>
DORIS_FE_PORT=<YOUR_DORIS_FE_PORT>
DORIS_USER=<YOUR_DORIS_USER>
DORIS_PASS=<YOUR_DORIS_PASS>
DORIS_LOCAL_DATABASE=<YOUR_DORIS_LOCAL_DATABASE>
DORIS_JDBC_CATALOG=<YOUR_DORIS_JDBC_CATALOG>
```

Fill in the values according to your source and target database setup.

## Usage

To execute the full data load process:

```bash
npm run start
```

Ensure that all environment variables are correctly set before running the process.


