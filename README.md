# ☁️ Serverless Notes App

Este proyecto es una aplicación web Full Stack desplegada en AWS utilizando una arquitectura 100% Serverless. Permite a los usuarios registrarse, iniciar sesión y guardar notas personales de forma segura en la nube.

![Diagrama de Arquitectura](./assets/arquitectura.png)

## 🚀 Tecnologías Usadas

- **Frontend:** React.js (Hooks, State Management).
- **Auth:** Amazon Cognito (User Pools, Identity Management).
- **API:** Amazon API Gateway (REST).
- **Compute:** AWS Lambda (Python 3.9 / Boto3).
- **Database:** Amazon DynamoDB (NoSQL).
- **Hosting:** AWS Amplify & S3.

## ⚙️ Arquitectura

El sistema utiliza un modelo basado en eventos:

1.  El usuario accede al frontend alojado en **Amplify**.
2.  Se autentica mediante **Cognito**, recibiendo un token JWT.
3.  Las peticiones se envían a **API Gateway**.
4.  **Lambda** procesa la lógica de negocio (CRUD).
5.  Los datos persisten en **DynamoDB**.

## 📂 Estructura del Proyecto

- `/src`: Código fuente del Frontend en React.
- `/backend`: Lógica de las funciones Lambda (Python).
- `/assets`: Diagramas y evidencias.

## 🔧 Instalación Local

1.  Clonar el repositorio.
2.  Instalar dependencias: `npm install`.
3.  Configurar las variables de entorno en `src/App.js`.
4.  Ejecutar: `npm start`.

---

_Proyecto realizado como parte del laboratorio de Ingeniería de Software - Diciembre 2025._
