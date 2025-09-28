# 🚀 Users API - LoopBack 4 con Arquitectura Limpia y Inyección de Dependencias

Una API REST completa para gestión de usuarios construida con **LoopBack 4**, implementando **Arquitectura Limpia** (Clean Architecture) y **Inyección de Dependencias** (Dependency Injection) para crear un sistema escalable y mantenible.

## 📋 Tabla de Contenidos

- [🏗️ Arquitectura del Proyecto](#️-arquitectura-del-proyecto)
- [🔧 Inyección de Dependencias en LoopBack 4](#-inyección-de-dependencias-en-loopback-4)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [⚙️ Configuración](#️-configuración)
- [🚀 Instalación y Ejecución](#-instalación-y-ejecución)
- [📚 API Endpoints](#-api-endpoints)
- [🧪 Testing](#-testing)
- [🔍 Conceptos Clave](#-conceptos-clave)

## 🏗️ Arquitectura del Proyecto

Este proyecto implementa una **Arquitectura en Capas** (Layered Architecture) siguiendo los principios de **Clean Architecture**:

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                       │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐ │
│  │   Controllers   │  │      DTOs       │  │  Validators │ │
│  └─────────────────┘  └─────────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐ │
│  │    Services     │  │   Use Cases     │  │  Entities   │ │
│  └─────────────────┘  └─────────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                        │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐ │
│  │  Repositories   │  │   DataSources   │  │   Models    │ │
│  └─────────────────┘  └─────────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Beneficios de esta Arquitectura:

- **🔄 Separación de Responsabilidades**: Cada capa tiene una responsabilidad específica
- **🧪 Testabilidad**: Fácil testing unitario e integración
- **🔧 Mantenibilidad**: Código organizado y fácil de mantener
- **📈 Escalabilidad**: Fácil agregar nuevas funcionalidades
- **🔀 Flexibilidad**: Cambiar implementaciones sin afectar otras capas

## 🔧 Inyección de Dependencias en LoopBack 4

LoopBack 4 utiliza un **Contenedor IoC** (Inversion of Control) potente que gestiona automáticamente las dependencias.

### 🎯 Conceptos Clave de DI:

#### 1. **Bindings (Vinculaciones)**
```typescript
// En application.ts
this.bind('services.AuthService').toClass(AuthService);
this.bind('config.jwt.secret').to(process.env.JWT_SECRET);
```

#### 2. **Injection (Inyección)**
```typescript
// En cualquier clase
constructor(
  @inject('services.AuthService') private authService: AuthService,
  @inject('config.jwt.secret') private jwtSecret: string,
) {}
```

#### 3. **Decoradores de LoopBack**
- `@injectable()`: Marca una clase como inyectable
- `@inject()`: Inyecta una dependencia
- `@repository()`: Inyecta un repositorio
- `@service()`: Inyecta un servicio

### 🔄 Flujo de Inyección de Dependencias:

```mermaid
graph TD
    A[Application.ts] --> B[Registra Bindings]
    B --> C[UserController]
    C --> D[Inyecta UserService]
    D --> E[Inyecta UserRepository]
    E --> F[Inyecta DataSource]
    D --> G[Inyecta AuthService]
    G --> H[Inyecta JWT Secret]
```

## 📁 Estructura del Proyecto

```
src/
├── 📁 controllers/          # Capa de Presentación
│   └── user.controller.ts   # Maneja requests HTTP
├── 📁 services/             # Capa de Lógica de Negocio
│   ├── auth.service.ts      # Autenticación y JWT
│   └── user.service.ts      # Lógica de usuarios
├── 📁 repositories/         # Capa de Acceso a Datos
│   └── user.repository.ts   # Acceso a datos de usuarios
├── 📁 models/               # Entidades del Dominio
│   └── user.model.ts        # Modelo de Usuario
├── 📁 datasources/          # Configuración de BD
│   └── db.datasources.ts    # DataSource de memoria
├── 📁 dtos/                 # Objetos de Transferencia
│   ├── register.dto.ts      # DTO para registro
│   └── login.dto.ts         # DTO para login
├── application.ts           # Configuración de la App
├── index.ts                 # Punto de entrada
└── sequence.ts              # Secuencia de requests
```

## ⚙️ Configuración

### 🔐 Variables de Entorno (.env)

Crea un archivo `.env` en la raíz del proyecto:

```env
# Configuración del Servidor
PORT=3001
HOST=127.0.0.1

# Autenticación JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=3600

# Base de Datos
DB_TYPE=memory

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# Logging
LOG_LEVEL=info
NODE_ENV=development
```

### 🔧 Configuración de DI en Application.ts

```typescript
export class UsersApplication extends BootMixin(
  ServiceMixin(RepositoryMixin(RestApplication)),
) {
  constructor(options: ApplicationConfig = {}) {
    super(options);

    // 🔑 Configuración JWT
    this.bind('config.jwt.secret').to(process.env.JWT_SECRET ?? 'dev-secret');
    
    // 💾 DataSource
    this.dataSource(DbDataSource);
    
    // 🔧 Servicios
    this.bind('services.AuthService').toClass(AuthService);
    this.bind('services.UserService').toClass(UserService);
    
    // 📊 Repositorios
    this.bind('repositories.UserRepository').toClass(UserRepository);
  }
}
```

## 🚀 Instalación y Ejecución

### 📦 Instalación de Dependencias

```bash
# Instalar dependencias
npm install

# Instalar dependencias específicas del proyecto
npm install dotenv bcryptjs jsonwebtoken
npm install -D @types/bcryptjs @types/jsonwebtoken
```

### ▶️ Ejecutar la Aplicación

```bash
# Desarrollo
npm start

# Desarrollo con watch
npm run dev

# Producción
npm run build
npm run start:prod
```

### 🌐 Acceder a la Aplicación

- **API**: http://127.0.0.1:3001
- **Explorer**: http://127.0.0.1:3001/explorer
- **OpenAPI Spec**: http://127.0.0.1:3001/openapi.json

## 📚 API Endpoints

### 👤 Gestión de Usuarios

#### 📝 Registrar Usuario
```http
POST /users/register
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "miPassword123",
  "name": "Juan Pérez"
}
```

**Respuesta:**
```json
{
  "user": {
    "id": "1",
    "email": "usuario@ejemplo.com",
    "name": "Juan Pérez"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 🔐 Login de Usuario
```http
POST /users/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "miPassword123"
}
```

### 🧪 Ejemplos con cURL

```bash
# Registrar usuario
curl -X POST http://127.0.0.1:3001/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "password123",
    "name": "Usuario Test"
  }'

# Login
curl -X POST http://127.0.0.1:3001/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "password123"
  }'
```

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm test

# Tests con coverage
npm run test:coverage

# Tests en modo watch
npm run test:watch
```

## 🔍 Conceptos Clave

### 🏛️ Inyección de Dependencias (DI)

**¿Qué es?**
La Inyección de Dependencias es un patrón de diseño donde las dependencias de una clase se proporcionan desde el exterior en lugar de crearlas internamente.

**Beneficios:**
- ✅ **Bajo Acoplamiento**: Las clases no dependen de implementaciones concretas
- ✅ **Alta Testabilidad**: Fácil crear mocks para testing
- ✅ **Flexibilidad**: Cambiar implementaciones sin modificar código
- ✅ **Reutilización**: Componentes reutilizables

### 🔄 Contenedor IoC de LoopBack

```typescript
// ❌ Sin DI - Alto Acoplamiento
class UserController {
  private userService = new UserService(
    new UserRepository(new DbDataSource())
  );
}

// ✅ Con DI - Bajo Acoplamiento
class UserController {
  constructor(
    @service(UserService) private userService: UserService
  ) {}
}
```

### 🎯 Tipos de Binding

1. **Class Binding**: `this.bind('key').toClass(MyClass)`
2. **Value Binding**: `this.bind('key').to(value)`
3. **Factory Binding**: `this.bind('key').toFactory(factory)`
4. **Provider Binding**: `this.bind('key').toProvider(MyProvider)`

### 🔧 Scopes de Binding

- **Transient** (por defecto): Nueva instancia cada vez
- **Singleton**: Una sola instancia compartida
- **Request**: Una instancia por request HTTP

```typescript
// Singleton
this.bind('services.AuthService')
  .toClass(AuthService)
  .inSingletonScope();
```

### 🏗️ Arquitectura en Capas

**Capa de Presentación (Controllers)**
- Maneja requests HTTP
- Valida entrada
- Formatea respuestas

**Capa de Lógica de Negocio (Services)**
- Contiene reglas de negocio
- Orquesta operaciones
- Independiente de la infraestructura

**Capa de Acceso a Datos (Repositories)**
- Abstrae el acceso a datos
- Implementa patrones de persistencia
- Independiente del tipo de BD

## 🚀 Próximos Pasos

1. **🔐 Autenticación Avanzada**: Implementar refresh tokens
2. **📊 Base de Datos Real**: Migrar a PostgreSQL/MySQL
3. **🔍 Validaciones**: Agregar validaciones robustas
4. **📈 Logging**: Implementar logging estructurado
5. **🧪 Testing**: Agregar tests unitarios e integración
6. **🐳 Docker**: Containerizar la aplicación
7. **☁️ Microservicios**: Integrar con Kafka para eventos

## 📖 Recursos Adicionales

- [LoopBack 4 Documentation](https://loopback.io/doc/en/lb4/)
- [Dependency Injection Guide](https://loopback.io/doc/en/lb4/Dependency-injection.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

[![LoopBack](https://github.com/loopbackio/loopback-next/raw/master/docs/site/imgs/branding/Powered-by-LoopBack-Badge-(blue)-@2x.png)](http://loopback.io/)

**Desarrollado con ❤️ usando LoopBack 4 y Clean Architecture**
