# CRUD API

## Description

The assignment for the Node.js course at The Rolling Scopes School involves creating a basic CRUD backend application for a product catalog using an in-memory database and Fastify as the framework.

## Installations

1. Cloning of the repertoire

   ```bash
   git clone https://github.com/AmelianceSkyMusic/rsschool-node-js-2026.git
   ```

2. Moving to the catalog

   ```bash
   cd rsschool-node-js-2026
   ```

3. Switching to the task branch if needed (crud-api)

   ```bash
   git checkout crud-api
   ```

4. Installing dependencies

   ```bash
   npm install
   ```

5. Create a .env file based on .env.example

## Scripts

### Basic scripts

```bash
# development mode
npm run start:dev

# production mode
npm run start:prod

# horizontal scaling mode
npm run start:multi
```

### Other scripts

```bash
# development mode (watch mode with native Node.js type casting)
npm run dev

# build
npm run build

# run build
npm run start
```

### Run tests

#### Basic scripts

```bash
# single run
npm run test
```

#### Other scripts

```bash
# dev mode
npm run test:dev

# test coverage
npm run test:coverage
```

#### Run multi-process tests

1. Start server in multi-process mode in one terminal

   ```bash
   npm run start:multi
   ```

2. Run multi-process tests in another terminal

   ```bash
   npm run test:multi
   ```

## Environment Variables

`PORT` - port for the server (default: 4000)

## API Reference

| Method | Endpoint           | Description       | Success Codes    | Error Codes                         |
| ------ | ------------------ | ----------------- | ---------------- | ----------------------------------- |
| GET    | /api/products      | get all products  | 200 (Success)    | -                                   |
| GET    | /api/products/{id} | get product by id | 200 (Success)    | 400 (Invalid ID)<br>404 (Not Found) |
| POST   | /api/products      | create product    | 201 (Created)    | 400 (Invalid Body)                  |
| PUT    | /api/products/{id} | update product    | 200 (Success)    | 400 (Invalid ID)<br>404 (Not Found) |
| DELETE | /api/products/{id} | delete product    | 204 (No Content) | 400 (Invalid ID)<br>404 (Not Found) |

### Body Examples

#### Create product

POST `/api/products`

```json
{
	"name": "Product name",
	"description": "Product description",
	"price": 100,
	"category": "Product category",
	"inStock": true
}
```

- all fields required

#### Update product

PUT `/api/products/{id}`

```json
{
	"name": "Product name",
	"description": "Product description",
	"price": 100,
	"category": "Product category",
	"inStock": true
}
```

- all fields optional
- at least one field must be provided

## Project Structure

```bash
/
├── dist/                                          # Compiled JavaScript files (not in git)
├── node_modules/                                  # Dependencies (not in git)
├── src/
│   ├── __test__/                                  # Tests
│   │   ├── helpers/
│   │   │   └── is-valid-uuid.ts
│   │   ├── mock-data/
│   │   │   ├── create-product-request.ts
│   │   │   └── update-product-request.ts
│   │   └── scenarios/
│   │       ├── crud.test.ts
│   │       ├── db-crash.test.ts
│   │       ├── error-handling.test.ts
│   │       └── page-not-found.test.ts
│   ├── common/                                   # Common files for all modules
│   │   └── schemas/
│   │       └── id-param.schema.ts
│   ├── db/                                       # Database
│   │   ├── types/
│   │   │   ├── db.ts
│   │   │   └── product.actions.ts
│   │   ├── create-db.ts
│   │   ├── db.ts
│   │   ├── init-db-data.ts
│   │   └── products.ts
│   ├── multi/                                    # Multi-process implementation
│   │   ├── __test__/                             # Tests
│   │   │   └── crud.integration.ts
│   │   ├── app/                                  # Multi-process App
│   │   │   ├── create-routes.ts
│   │   ├── constants/                            # Multi-process Constants
│   │   │   ├── worker-command.ts
│   │   │   └── worker-message-type.ts
│   │   ├── helpers/                              # Multi-process Helpers
│   │   │   └── send-db-request.ts
│   │   ├── products/                             # Multi-process Products module
│   │   │   ├── products.controller.ts
│   │   │   ├── products.module.ts
│   │   │   └── products.service.ts
│   │   ├── types/                                # Multi-process Types
│   │   │   ├── worker-request.ts
│   │   │   ├── worker-response.ts
│   │   │   └── worker.ts
│   │   └── index.ts                              # Entry point for multi-process implementation
│   ├── products/                                 # Products module
│   │   ├── schemas/
│   │   │   ├── create-product-request.schema.ts
│   │   │   └── update-product-request.schema.ts
│   │   ├── products.controller.ts
│   │   ├── products.module.ts
│   │   └── products.service.ts
│   ├── types/                                    # Types
│   │   ├── common/
│   │   │   └── request/
│   │   │       └── id.request.ts
│   │   └── product/
│   │       ├── request/
│   │       │   ├── create-product.request.ts
│   │       │   └── update-product.request.ts
│   │       ├── response/
│   │       │   └── product.response.ts
│   │       ├── product-id.ts
│   │       ├── product.ts
│   │       └── products.ts
│   ├── utils/                                    # Utilities
│   │   └── create-store.ts
│   ├── app.ts                                    # Application entry point
│   ├── create-routes.ts                          # Routes creation
│   └── index.ts                                  # Main entry point
├── .editorconfig                                 # Editor configuration
├── .env                                          # Environment variables (not in git)
├── .env.example                                  # Environment variables example
├── .gitignore                                    # Git ignore file
├── .prettierrc.cjs                               # Prettier configuration
├── esbuild.config.js                             # esbuild configuration
├── nodemon.json                                  # nodemon configuration
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json                                 # TypeScript configuration
└── vitest.config.ts                              # Vitest configuration
```

## Technical requirements

- Task can be implemented in JavaScript or TypeScript
- [Fastify](https://fastify.dev/) as the web framework
- Only `fastify`, `@fastify/*` plugins, `nodemon`, `dotenv`, `cross-env`, `typescript`, `ts-node`, `ts-node-dev`, `tsx`, `zod` and `zod`related linter and its plugins, bundler and its plugins and loaders, formatter and its plugins, `uuid`, `@types/*` as well as libraries used for testing are allowed
- Use 24.x.x version (24.10.0 or upper) of Node.js
- Prefer asynchronous API whenever possible

## Technologies

- TypeScript
- Fastify
- esbuild
- nodemon
- vitest

## Author

[Ameliance SkyMusic](https://github.com/amelianceskymusic)

## Support ❤️

If you find this helpful, consider buying me a coffee to support future updates!

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/yellow_img.png)](https://www.buymeacoffee.com/ameliance)
